// Run with node scripts/test-server.mjs. Uses its own temporary database and port.
import { strict as assert } from "node:assert";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const tmp = await mkdtemp(join(tmpdir(), "aeroprep-"));
const server = spawn(process.execPath, [fileURLToPath(new URL("../server.mjs", import.meta.url))], {
  env: {
    ...process.env,
    HOST: "127.0.0.1",
    PORT: "0",
    AEROPREP_ORIGIN: "",
    AEROPREP_DB: join(tmp, "db.sqlite"),
  },
  stdio: ["ignore", "pipe", "inherit"],
});
try {
  const [line] = await Promise.race([
    once(server.stdout, "data"),
    once(server, "exit").then(() => {
      throw new Error("Server failed to start");
    }),
  ]);
  const origin = line.toString().trim().split(" ").at(-1);
  const call = async (path, body, cookie = "", status = 200) => {
    const response = await fetch(origin + "/api/" + path, {
      method: body ? "POST" : "GET",
      headers: { Origin: origin, Cookie: cookie, "content-type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await response.json();
    assert.equal(response.status, status, path + " " + (data.error || ""));
    assert.equal(response.headers.get("cache-control"), "no-store");
    if (response.headers.has("set-cookie")) {
      const header = response.headers.get("set-cookie");
      assert.match(header, /HttpOnly; SameSite=Strict/);
      data.cookie = header.split(";")[0];
    }
    return data;
  };
  for (const path of [
    "/",
    "/latest.html",
    "/videos.js",
    "/data/videos.js",
    "/assets/mark.svg",
    "/app.js",
    "/community.js",
    "/community.css",
    "/data/catalog.js",
  ])
    assert.equal((await fetch(origin + path)).status, 200);
  for (const path of [
    "/.git/config",
    "/server.mjs",
    "/scripts/test-server.mjs",
    "/scripts/video-research/watchlist/state.json",
    "/.agents/skills/aeroprep-script-breakdown/SKILL.md",
    "/package.json",
    "/README.md",
  ])
    assert.equal((await fetch(origin + path)).status, 404);
  const cross = await fetch(origin + "/api/register", {
    method: "POST",
    headers: { Origin: "https://other.example" },
  });
  assert.equal(cross.status, 403);
  assert.deepEqual(await call("account"), { user: null });
  await call("questions", {}, "", 401);

  const workspace = {
    name: "Alice",
    track: "B1.1",
    reading: { "B1.1": { id: 1, index: 0 } },
    notes: { "1-0": "Private note" },
    bookmarks: [3],
    done: ["1-0"],
    session: null,
    history: [],
    dates: { "B1.1-1": "2027-03-02" },
    cards: { q1: { stage: 0, due: Date.now() } },
    saved: ["q1"],
    log: [
      { id: randomUUID(), date: "2026-12-15", type: "A320", ref: "ATA 21", task: "Study", hours: 0.5 },
    ],
    goal: 20,
  };
  const login = { username: "Alpha_1", password: randomUUID() };
  const first = await call("register", { ...login, workspace });
  const user = first.user.id;
  assert.equal(first.revision, 0);
  assert.deepEqual(first.workspace, workspace);
  await call("register", { ...login, workspace }, "", 409);
  await call("login", { ...login, password: randomUUID() }, "", 401);
  await call(
    "progress",
    { user, revision: 0, workspace: { ...workspace, history: [{}] } },
    first.cookie,
    400,
  );
  const history = [
    {
      id: randomUUID(),
      track: "B1.1",
      mode: "practice",
      module: 1,
      start: Date.now() - 120000,
      date: Date.now(),
      deadline: null,
      items: Array.from({ length: 10 }, (_, i) => "q" + i),
      answers: Array(10).fill(0),
      checked: Array(10).fill(true),
      flags: [1],
      index: 9,
      score: 8,
    },
  ];
  const payload = { user, revision: 0, workspace: { ...workspace, history } };
  // Existing profiles can save their progress without either video list.
  assert.equal((await call("progress", payload, first.cookie)).revision, 1);
  await call("progress", payload, first.cookie, 409);
  const invalidVideoLists = [
    null,
    "abcdefghijk",
    [12345678901],
    ["short"],
    ["abcdefghijkl"],
    ["abcdefghijk", "ab.cdefghij"],
  ];
  for (const field of ["savedVideos", "watchedVideos"]) {
    for (const invalid of invalidVideoLists) {
      await call(
        "progress",
        { user, revision: 1, workspace: { ...payload.workspace, [field]: invalid } },
        first.cookie,
        400,
      );
    }
  }
  const withVideos = {
    ...payload.workspace,
    savedVideos: ["-Ab01234567", "_aB76543210"],
    watchedVideos: ["_aB76543210", "12345-a_Bxy"],
  };
  const synced = await call("progress", { user, revision: 1, workspace: withVideos }, first.cookie);
  assert.equal(synced.revision, 2);
  assert.deepEqual((await call("account", null, first.cookie)).workspace, withVideos);
  assert.deepEqual(await call("rankings"), []);
  await call("visibility", { user, ranked: true }, first.cookie);
  assert.deepEqual(await call("rankings"), [{ username: "Alpha_1", attempts: 10, correct: 8 }]);
  const question = await call(
    "questions",
    { user, module: 3, title: "Voltage drop?", body: "What happens at a larger load?" },
    first.cookie,
  );
  const second = await call("register", {
    username: "Beta_2",
    password: randomUUID(),
    workspace: { ...workspace, name: "Bob", notes: {} },
  });
  assert.deepEqual((await call("account", null, second.cookie)).workspace.notes, {});
  await call("progress", payload, second.cookie, 401);
  await call(
    "replies",
    { question: question.question, user: second.user.id, body: "I = V / R" },
    second.cookie,
  );
  const filtered = await call("forum?module=3&q=voltage");
  assert.equal(filtered.rows.length, 1);
  assert.equal(filtered.rows[0].answers, 1);
  assert(!JSON.stringify(filtered).includes("Private note"));
  assert.equal((await call("forum?module=6")).rows.length, 0);
  const thread = await call("forum?id=" + question.question);
  assert.equal(thread.replies[0].username, "Beta_2");
  const removal = { question: question.question, reply: thread.replies[0].id };
  await call("remove", { ...removal, user }, first.cookie, 404);
  await call("remove", { question: question.question, user }, first.cookie, 409);
  await call("remove", { ...removal, user: second.user.id }, second.cookie);
  await call("remove", { question: question.question, user: second.user.id }, second.cookie, 409);
  await call("remove", { question: question.question, user }, first.cookie);
  assert.equal((await call("forum")).rows.length, 0);
  await call("logout", { user }, first.cookie);
  assert.deepEqual(await call("account", null, first.cookie), { user: null });
  const restored = await call("login", login);
  assert.deepEqual(restored.workspace, withVideos);
  await call("visibility", { user, ranked: false }, restored.cookie);
  assert.deepEqual(await call("rankings"), []);
  console.log("AeroPrep server tests passed.");
} finally {
  if (server.exitCode === null && !server.signalCode) {
    const exited = once(server, "exit");
    server.kill();
    await exited;
  }
  await rm(tmp, { recursive: true, force: true });
}
