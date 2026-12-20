// Maintainer-only workflow. No model or API key. All steps are read-only until the final checks pass.
import { existsSync, writeFileSync, renameSync } from "node:fs";
import vm from "node:vm";
import {
  createOmega,
  defineWorkflow,
  inputStep,
  outputStep,
  tool,
  toolStep,
  parsePlaybookSkillMarkdown,
} from "@future-agi/omega-core";
import { here, read, render, selections, validate } from "./catalogue.mjs";

const skill = (name) =>
  parsePlaybookSkillMarkdown(read("../../.agents/skills/aeroprep-" + name + "/SKILL.md"));
const breakdown = skill("script-breakdown");
const watchlist = skill("niche-watchlist");
const tracked = watchlist.fields["tracked-fields"].split(" ");
const date = new Date().toISOString().slice(0, 10);
const baseline = existsSync(here("watchlist/state.json"))
  ? JSON.parse(read("watchlist/state.json"))
  : null;
const context = { window: {} };
for (const file of ["core-notes", "aircraft-notes"])
  vm.runInNewContext(read("../../data/" + file + ".js"), context);
const topics = new Set(context.window.FOCUS_NOTES.map(([topic]) => topic));

// Extract just the public player JSON. Never execute remote code or save page contents.
function playerInfo(page) {
  const marker = /\bytInitialPlayerResponse\s*=\s*(?=\{)/.exec(page);
  if (!marker) throw Error("Missing player metadata");
  const start = marker.index + marker[0].length;
  let depth = 0,
    quoted = false;
  for (let i = start; i < page.length; i++) {
    const ch = page[i];
    if (quoted && ch === "\\") i++;
    else if (ch === '"') quoted = !quoted;
    else if (!quoted && ch === "{") depth++;
    else if (!quoted && ch === "}" && --depth === 0) {
      try {
        return JSON.parse(page.slice(start, i + 1));
      } catch {
        break;
      }
    }
  }
  throw Error("Unreadable player metadata");
}

async function lookup(id) {
  const url = new URL("https://www.youtube.com/watch");
  url.searchParams.set("v", id);
  const response = await fetch(url, {
    signal: AbortSignal.timeout(18000),
    headers: { "Accept-Language": "en" },
  });
  if (!response.ok) throw Error("HTTP " + response.status);
  const { videoDetails: video, playabilityStatus: status } = playerInfo(await response.text());
  if (video?.videoId !== id || status?.status !== "OK" || !status.playableInEmbed)
    throw Error("Could not confirm public embed availability");
  return {
    title: video.title,
    channel: video.author,
    channelId: video.channelId,
    duration: Number(video.lengthSeconds),
  };
}

function stage(name, description, args, execute) {
  const definition = tool({
    name,
    description,
    inputSchema: { type: "object" },
    annotations: { readOnly: true },
    execute,
  });
  return toolStep(name, definition, { arguments: args });
}

const workflow = defineWorkflow({
  name: "aeroprep-video-research",
  steps: [
    inputStep(),
    stage("syllabus", breakdown.description, {}, async () => {
      validate(selections, topics);
      for (const field of breakdown.fields["required-fields"].split(" "))
        if (selections.some((item) => !Object.hasOwn(item, field))) throw Error("Missing " + field);
      return { ids: selections.map((v) => v.id) };
    }),
    stage(
      "metadata",
      "Check the public YouTube entry and embed permission for each approved video.",
      { ids: "{{nodes.syllabus.content.ids}}" },
      async ({ ids }) => {
        const records = {};
        for (let i = 0; i < ids.length; i += 2) {
          await Promise.all(
            ids.slice(i, i + 2).map(async (id) => {
              try {
                records[id] = await lookup(id);
              } catch (error) {
                records[id] = { error: error.message.slice(0, 100) };
              }
            }),
          );
          if ((i + 2) % 10 === 0 || i + 2 >= ids.length)
            console.log("Checked", Object.keys(records).length, "of", ids.length);
        }
        return { records };
      },
    ),
    stage(
      "compare",
      watchlist.description,
      { records: "{{nodes.metadata.content.records}}" },
      async ({ records }) => {
        const changes = [],
          issues = [],
          videos = {};
        for (const item of selections) {
          const { id } = item,
            next = records[id],
            old = baseline?.videos[id];
          const source = "[" + id + "](https://www.youtube.com/watch?v=" + id + ")";
          if (next.error) {
            issues.push(source + " · " + next.error);
            continue;
          }
          if (baseline && !old) changes.push("Added " + source);
          if (old)
            for (const key of tracked)
              if (next[key] !== old[key]) changes.push("Changed " + key + " for " + source);
          if (
            next.title !== item.title ||
            next.channel !== item.channel ||
            (old && old.channelId !== next.channelId)
          )
            issues.push("Review the title and channel for " + source);
          videos[id] = { ...next, firstSeen: old?.firstSeen || date };
        }
        for (const id of Object.keys(baseline?.videos || {}))
          if (!Object.hasOwn(records, id)) changes.push("Removed " + id);
        return { changes, issues, videos };
      },
    ),
    outputStep("summary", { inputFrom: "nodes.compare.content" }),
  ],
});
const run = await createOmega({ providers: [] }).runWorkflow(workflow, {});
if (run.status !== "succeeded" || !run.output?.videos) {
  const error = run.steps.find((s) => s.output?.error)?.output.error || run.error;
  throw Error("Video checks failed. " + JSON.stringify(error)?.slice(0, 400));
}

const { changes, issues, videos } = run.output;
function replace(file, data) {
  const temp = here(file + "." + process.pid + ".tmp");
  writeFileSync(temp, data);
  renameSync(temp, here(file));
}
const count = Object.keys(videos).length;
const channels = new Set(Object.values(videos).map((v) => v.channelId)).size;
const report =
  "# Part-66 video review · " +
  date +
  "\n\n" +
  (baseline ? "Compared with " + baseline.lastRun : "Initial baseline") +
  " · " +
  count +
  " videos · " +
  channels +
  " channels\n\n" +
  (issues.length ? "## Needs review\n\n" + issues.map((item) => "- " + item).join("\n") + "\n\n" : "") +
  (changes.length
    ? changes.map((item) => "- " + item).join("\n")
    : baseline
      ? "No catalogue changes."
      : "Public metadata and embed availability checked across all 18 modules.") +
  "\n";
console.log(report);
if (issues.length) {
  replace("watchlist/" + date + "-review.md", report);
  throw Error("Review the flagged videos. The catalogue and baseline were preserved.");
}
const items = selections.map((item) => {
  const { channelId, duration } = videos[item.id];
  return { ...item, channelId, duration };
});
validate(items, topics, true);
replace("../../data/videos.js", render(items));
const digest = "watchlist/" + date + ".md";
replace(digest, existsSync(here(digest)) ? read(digest) + "\n" + report : report);
replace("watchlist/state.json", JSON.stringify({ lastRun: date, videos }, null, 2) + "\n");
