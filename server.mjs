// Optional local, same-origin server. The static build works without an account.
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { mkdirSync, realpathSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { homedir } from "node:os";
import { dirname, extname, join, resolve, sep } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const root = dirname(fileURLToPath(import.meta.url));
const host = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT ?? 6688);
const file = resolve(process.env.AEROPREP_DB || join(homedir(), ".aeroprep", "study.sqlite"));
if (file.startsWith(root + sep)) throw new Error("Keep AEROPREP_DB outside the public site.");
process.umask(0o077);
mkdirSync(dirname(file), { recursive: true });
const db = new DatabaseSync(file);
db.exec(`
  PRAGMA journal_mode=WAL;
  PRAGMA foreign_keys=ON;
  PRAGMA busy_timeout=3000;
  CREATE TABLE IF NOT EXISTS members(
    id INTEGER PRIMARY KEY, username TEXT UNIQUE COLLATE NOCASE NOT NULL,
    salt TEXT NOT NULL, digest TEXT NOT NULL,
    workspace TEXT NOT NULL, revision INTEGER NOT NULL DEFAULT 0,
    ranked INTEGER NOT NULL DEFAULT 0, attempts INTEGER NOT NULL, correct INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessions(
    token TEXT PRIMARY KEY, member INTEGER NOT NULL REFERENCES members(id),
    expires INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS questions(
    id INTEGER PRIMARY KEY, member INTEGER NOT NULL REFERENCES members(id),
    module INTEGER NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL,
    created INTEGER NOT NULL, updated INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS replies(
    id INTEGER PRIMARY KEY, question INTEGER NOT NULL REFERENCES questions(id),
    member INTEGER NOT NULL REFERENCES members(id), body TEXT NOT NULL, created INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS by_topic ON replies(question);
  CREATE INDEX IF NOT EXISTS by_recent ON questions(updated DESC);
`);

const expiresIn = 30 * 24 * 60 * 60;
const cookieName = "aeroprep_" + port;
const hash = (value) => createHash("sha256").update(value).digest("hex");
const derive = promisify(scrypt);
function check(condition, message = "Invalid request.", code = 400) {
  if (!condition) throw Object.assign(new Error(message), { status: code });
}
const object = (o) => o && typeof o === "object" && !Array.isArray(o);
const number = (n, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(n) && n >= 0 && n <= max;
const text = (s, max) => typeof s === "string" && s.length <= max;
const simpleKey = (k) => text(k, 80) && /^[A-Za-z0-9][A-Za-z0-9_.-]*$/.test(k);
const videoId = (id) => typeof id === "string" && /^[A-Za-z0-9_-]{11}$/.test(id);
const moduleId = (n) => number(n, 18) && n > 0;
const list = (v, fn) => Array.isArray(v) && v.every((item) => fn(item));
const dict = (o, fn) => object(o) && Object.entries(o).every(([k, v]) => simpleKey(k) && fn(v));
const track = (id) => text(id, 24) && /^(?:B1\.[1-4E]|A[1-4]|B3|B2(?:L(?:[. -][A-Za-z]+)?)?)$/.test(id);
const date = (d) => text(d, 10) && /^\d{4}-\d\d-\d\d$/.test(d);

function validQuiz(s) {
  if (
    !object(s) ||
    !simpleKey(s.id) ||
    !track(s.track) ||
    !number(s.module, 18) ||
    !["full", "drill", "practice", "diagnostic", "daily"].includes(s.mode)
  )
    return false;
  return (
    list(s.items, simpleKey) &&
    s.items.length > 0 &&
    list(s.answers, (a) => a === null || number(a, 2)) &&
    s.answers.length === s.items.length &&
    list(s.checked, (b) => typeof b === "boolean") &&
    s.checked.length === s.items.length &&
    number(s.index, s.items.length - 1) &&
    list(s.flags, (i) => number(i, s.items.length - 1)) &&
    number(s.start) &&
    (s.deadline === null || number(s.deadline))
  );
}

// Store only the study workspace. Essays stay local per account. The community
// board aggregates completed, client-scored practice, never official exam results.
function studyData(w) {
  const invalid = "The saved study profile has an unsupported format.";
  check(object(w) && text(w.name, 40) && track(w.track), invalid);
  check(
    dict(w.notes, (v) => text(v, 100000)) && list(w.bookmarks, moduleId) && list(w.done, simpleKey),
    invalid,
  );
  check(
    dict(w.reading, (p) => object(p) && moduleId(p.id) && number(p.index)),
    invalid,
  );
  check(w.session === null || validQuiz(w.session), invalid);
  check(
    dict(w.dates ?? {}, date) &&
      list(w.saved ?? [], simpleKey) &&
      (w.savedVideos === undefined || list(w.savedVideos, videoId)) &&
      (w.watchedVideos === undefined || list(w.watchedVideos, videoId)) &&
      dict(w.cards ?? {}, (c) => object(c) && number(c.due) && number(c.stage)) &&
      number(w.goal ?? 0, 100000),
    invalid,
  );
  check(
    list(
      w.log ?? [],
      (l) =>
        object(l) &&
        simpleKey(l.id) &&
        date(l.date) &&
        text(l.type, 200) &&
        text(l.ref, 500) &&
        text(l.task, 10000) &&
        Number.isFinite(l.hours) &&
        l.hours >= 0,
    ),
    invalid,
  );
  let attempts = 0,
    correct = 0;
  const ids = new Set();
  check(
    list(w.history, (h) => {
      if (
        !validQuiz(h) ||
        ids.has(h.id) ||
        !number(h.date) ||
        !number(h.score, h.answers.filter((a) => a !== null).length)
      )
        return false;
      ids.add(h.id);
      attempts += h.items.length;
      correct += h.score;
      return true;
    }),
    invalid,
  );
  const data = JSON.stringify(w, (k, v) => {
    check(!["__proto__", "constructor", "prototype"].includes(k), invalid);
    return v;
  });
  return [data, attempts, correct];
}

const buckets = new Map();
function limit(key, max) {
  const now = Date.now();
  if (!buckets.has(key)) buckets.set(key, { until: now + 60000, n: 0 });
  const b = buckets.get(key);
  if (now >= b.until) {
    b.until = now + 60000;
    b.n = 0;
  }
  check(++b.n <= max, "Too many attempts. Please wait a minute.", 429);
}
setInterval(() => {
  for (const [key, b] of buckets) if (b.until <= Date.now()) buckets.delete(key);
  db.prepare("DELETE FROM sessions WHERE expires<=?").run(Date.now());
}, 60000).unref();

async function requestBody(req, limit) {
  check(req.headers["content-type"]?.split(";")[0] === "application/json", "Expected JSON.", 415);
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    check(size <= limit, "The request is too large.", 413);
    chunks.push(chunk);
  }
  let data;
  try {
    data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    check(false);
  }
  check(object(data));
  return data;
}
function clean(value, length, min = 1) {
  check(text(value, length) && value.trim().length >= min, "Please check the length of your text.");
  return value.trim();
}
function account(id) {
  const member = db
    .prepare("SELECT id,username,ranked,workspace,revision FROM members WHERE id=?")
    .get(id);
  if (!member) return { user: null };
  const { username, ranked, workspace, revision } = member;
  return {
    user: { id, username, ranked: Boolean(ranked) },
    workspace: JSON.parse(workspace),
    revision,
  };
}

async function api(req, res, url) {
  const path = url.pathname;
  const method = req.method;
  const write = method === "POST";
  check(write || method === "GET", "Unsupported method.", 405);
  check(
    !req.headers["sec-fetch-site"] || req.headers["sec-fetch-site"] === "same-origin",
    "Use the app to access your account.",
    403,
  );
  if (req.headers.origin || write)
    check(req.headers.origin === url.origin, "Invalid request origin.", 403);
  const from = req.socket.remoteAddress;
  limit(from, 300);
  const token = (req.headers.cookie || "")
    .split(/;\s*/)
    .find((c) => c.startsWith(cookieName + "="))
    ?.slice(cookieName.length + 1);
  const key = hash(token || "");
  const id = db
    .prepare("SELECT member FROM sessions WHERE token=? AND expires>?")
    .get(key, Date.now())?.member;
  function setSession(value) {
    res.setHeader(
      "Set-Cookie",
      cookieName +
        "=" +
        value +
        "; HttpOnly; SameSite=Strict; Path=/; Max-Age=" +
        (value ? expiresIn : 0) +
        (url.protocol === "https:" ? "; Secure" : ""),
    );
  }
  if (!write) {
    if (path === "/api/account") return id ? account(id) : { user: null };
    if (path === "/api/rankings") {
      return db
        .prepare(
          `SELECT username, attempts, correct FROM members WHERE ranked=1 AND attempts>=10
        ORDER BY (correct * 1.0 / attempts) DESC, attempts DESC, username LIMIT 50`,
        )
        .all();
    }
    if (path === "/api/forum") return threads(url.searchParams);
    check(false, "Unknown page.", 404);
  }
  const isAuth = path === "/api/login" || path === "/api/register";
  const bulk = path === "/api/progress" || path === "/api/register";
  if (isAuth) limit("sign-in-" + from, 12);
  const b = await requestBody(req, bulk ? 5 * 1024 * 1024 : 16384);
  if (isAuth) {
    check(!id, "Sign out before switching accounts.", 409);
    check(
      text(b.username, 24) && /^[a-zA-Z0-9_]{3,24}$/.test(b.username),
      "Use 3–24 letters, numbers or underscores for your username.",
    );
    check(text(b.password, 128) && b.password.length >= 10, "Use a password with 10–128 characters.");
    const existing = db.prepare("SELECT id,salt,digest FROM members WHERE username=?").get(b.username);
    const salt = existing?.salt || randomBytes(16).toString("hex");
    const digest = await derive(b.password, salt, 64, {
      N: 131072,
      r: 8,
      p: 1,
      maxmem: 160 * 1024 * 1024,
    });
    let member;
    if (path === "/api/login") {
      check(
        existing && timingSafeEqual(digest, Buffer.from(existing.digest, "hex")),
        "Check your username and password.",
        401,
      );
      member = existing.id;
    } else {
      const data = studyData(b.workspace);
      const inserted = db
        .prepare(
          `INSERT OR IGNORE INTO members(username,salt,digest,workspace,attempts,correct)
                             VALUES(?,?,?,?,?,?)`,
        )
        .run(b.username, salt, digest.toString("hex"), ...data);
      check(inserted.changes, "That username is already in use.", 409);
      member = inserted.lastInsertRowid;
    }
    const next = randomBytes(32).toString("hex");
    db.prepare("INSERT INTO sessions VALUES(?,?,?)").run(
      hash(next),
      member,
      Date.now() + expiresIn * 1000,
    );
    setSession(next);
    return account(member);
  }
  check(id && b.user === id, "Your session changed. Sign in again.", 401);
  if (path === "/api/logout") {
    db.prepare("DELETE FROM sessions WHERE token=?").run(key);
    setSession("");
    return { user: null };
  }
  if (path === "/api/progress") {
    check(number(b.revision));
    const saved = db
      .prepare(
        `UPDATE members SET workspace=?,attempts=?,correct=?,revision=revision+1
                          WHERE id=? AND revision=?`,
      )
      .run(...studyData(b.workspace), id, b.revision);
    check(
      saved.changes,
      "Newer progress is available. Choose which copy to keep in your profile.",
      409,
    );
    return { revision: b.revision + 1 };
  }
  if (path === "/api/visibility") {
    check(typeof b.ranked === "boolean");
    db.prepare("UPDATE members SET ranked=? WHERE id=?").run(Number(b.ranked), id);
    return { ranked: b.ranked };
  }
  limit("post-" + id, 12);
  const now = Date.now();
  if (path === "/api/questions") {
    check(moduleId(b.module));
    const posted = db
      .prepare("INSERT INTO questions(member,module,title,body,created,updated) VALUES(?,?,?,?,?,?)")
      .run(id, b.module, clean(b.title, 150, 5), clean(b.body, 3000, 5), now, now);
    return { question: posted.lastInsertRowid };
  }
  if (path === "/api/replies") {
    check(
      number(b.question) && db.prepare("SELECT 1 FROM questions WHERE id=?").get(b.question),
      "Question unavailable.",
      404,
    );
    db.prepare("INSERT INTO replies(question,member,body,created) VALUES(?,?,?,?)").run(
      b.question,
      id,
      clean(b.body, 3000),
      now,
    );
    db.prepare("UPDATE questions SET updated=? WHERE id=?").run(now, b.question);
    return { question: b.question };
  }
  if (path === "/api/remove") {
    check(number(b.question));
    if (b.reply !== undefined) {
      check(number(b.reply));
      const removed = db
        .prepare("DELETE FROM replies WHERE id=? AND member=? AND question=?")
        .run(b.reply, id, b.question);
      check(removed.changes, "Your answer is unavailable.", 404);
      db.prepare(
        `UPDATE questions SET updated=COALESCE(
              (SELECT max(created) FROM replies WHERE question=?),created) WHERE id=?`,
      ).run(b.question, b.question);
    } else {
      const removed = db
        .prepare(
          `DELETE FROM questions WHERE id=? AND member=? AND
        NOT EXISTS (SELECT 1 FROM replies WHERE question=?)`,
        )
        .run(b.question, id, b.question);
      check(removed.changes, "Only your own unanswered questions can be removed.", 409);
    }
    return { removed: true };
  }
  check(false, "Unknown action.", 404);
}

function threads(params) {
  const page = Number(params.get("page") || 1);
  check(number(page, 100000) && page > 0);
  const offset = (page - 1) * 20;
  const fields = "q.id,q.module,q.title,q.body,q.created,q.updated,m.username";
  if (params.has("id")) {
    const id = Number(params.get("id"));
    check(number(id));
    const question = db
      .prepare(`SELECT ${fields} FROM questions q JOIN members m ON m.id=q.member WHERE q.id=?`)
      .get(id);
    check(question, "Question unavailable.", 404);
    const replies = db
      .prepare(
        `SELECT r.id,r.body,r.created,m.username FROM replies r JOIN members m ON m.id=r.member
        WHERE r.question=? ORDER BY r.id DESC LIMIT 21 OFFSET ?`,
      )
      .all(id, offset);
    return { question, replies: replies.slice(0, 20), more: replies.length > 20 };
  }
  const module = Number(params.get("module") || 0);
  const term = params.get("q") || "";
  check(number(module, 18) && text(term, 120));
  const rows = db
    .prepare(
      `SELECT ${fields},(SELECT COUNT(*) FROM replies r WHERE r.question=q.id) AS answers
      FROM questions q JOIN members m ON m.id=q.member
      WHERE (?=0 OR q.module=?) AND instr(lower(q.title||' '||q.body),lower(?))>0
      ORDER BY q.updated DESC,q.id DESC LIMIT 21 OFFSET ?`,
    )
    .all(module, module, term, offset);
  return { rows: rows.slice(0, 20), more: rows.length > 20 };
}

const types = {
  ".js": "text/javascript",
  ".css": "text/css",
  ".html": "text/html",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
};
async function serve(req, res, path) {
  const name = path === "/" ? "index.html" : path.slice(1);
  const type = types[extname(name)];
  check(req.method === "GET" || req.method === "HEAD", "Invalid method.", 405);
  check(
    type &&
      /^(?:(?:index|latest)\.html|[\w.-]+\.(?:css|js|webmanifest)|(?:data|assets)\/[\w.-]+)$/.test(name) &&
      !name.startsWith(".") &&
      !name.includes("/."),
    "File not found.",
    404,
  );
  const filename = join(root, name);
  check(realpathSync(filename) === filename, "File not found.", 404);
  const data = await readFile(filename);
  res.writeHead(200, {
    "Content-Type": type,
    "Content-Length": data.length,
    "Cache-Control": "no-cache",
  });
  res.end(req.method === "HEAD" ? undefined : data);
}

const server = createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  try {
    const localHosts = ["localhost", "127.0.0.1", "[::1]"].map((h) => h + ":" + server.address().port);
    const origin = process.env.AEROPREP_ORIGIN || "http://" + req.headers.host;
    check(
      process.env.AEROPREP_ORIGIN
        ? req.headers.host === new URL(origin).host
        : localHosts.includes(req.headers.host),
      "Unrecognized host.",
      403,
    );
    const url = new URL(req.url, origin);
    check(url.origin === origin, "Invalid origin.", 403);
    if (url.pathname.startsWith("/api/")) {
      const result = await api(req, res, url);
      res.end(JSON.stringify(result));
    } else await serve(req, res, url.pathname);
  } catch (e) {
    const code = e.status || (e.code === "ENOENT" ? 404 : 500);
    if (code === 500) console.error(e.message);
    res.statusCode = code;
    res.end(
      JSON.stringify({
        error: e.status ? e.message : code === 404 ? "File not found." : "Server error.",
      }),
    );
  }
});
server.listen(port, host, () =>
  console.log("AeroPrep listening on http://" + host + ":" + server.address().port),
);
