import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = fileURLToPath(new URL("../", import.meta.url));
const html = readFileSync(path.join(root, "index.html"), "utf8");
const browser = vm.createContext({});
browser.window = browser;

function array(value, where) {
  assert(Array.isArray(value) && value.length > 0, where + " must be a nonempty array");
}

function words(value, where) {
  assert(typeof value === "string" && value.trim().length > 0, where + " must contain text");
}

function checkSources(sources, where) {
  array(sources, where + " sources");
  for (const source of sources) {
    words(source.title, where + " source title");
    words(source.url, where + " source URL");
    assert(URL.canParse(source.url), where + " has an invalid source URL: " + source.url);
    const url = new URL(source.url);
    assert(
      ["https:", "http:"].includes(url.protocol) &&
        url.hostname.includes(".") &&
        !url.username &&
        !url.password,
      where + " needs an absolute public reading URL: " + source.url,
    );
  }
}

function checkTeaching(lesson, where) {
  for (const field of ["goal", "exampleTitle", "takeaway"]) words(lesson[field], where + " " + field);
  array(lesson.steps, where + " worked steps");
  for (const step of lesson.steps) {
    words(step.label, where + " step label");
    words(step.text, where + " step explanation");
  }
}

function checkLesson(lesson, where) {
  words(lesson.title, where + " title");
  words(lesson.topic, where + " syllabus topic");
  array(lesson.body, where + " body");
  lesson.body.forEach((paragraph) => words(paragraph, where + " paragraph"));
  checkSources(lesson.sources, where);
}

function asset(reference, relativeTo = root) {
  const url = new URL(reference, "https://course.invalid/");
  if (url.origin !== "https://course.invalid" || reference.startsWith("#")) return;
  const rawPath = decodeURIComponent(reference.split(/[?#]/, 1)[0]);
  const file = path.resolve(relativeTo, rawPath);
  assert(!path.relative(root, file).startsWith(".."), "Local asset escapes the project: " + reference);
  assert(statSync(file, { throwIfNoEntry: false })?.isFile(), "Missing local asset: " + reference);
  return file;
}

const localScripts = [];
for (const match of html.matchAll(/<(script|link|img)\b[^>]*>/gi)) {
  const tag = match[1].toLowerCase();
  const attr = tag === "link" ? "href" : "src";
  const source = match[0].match(new RegExp("\\b" + attr + "=[\"']([^\"']+)[\"']", "i"))?.[1];
  if (!source) continue;
  const file = asset(source);
  if (!file) continue;
  if (tag === "script") {
    localScripts.push(path.relative(root, file));
    new vm.Script(readFileSync(file, "utf8"), { filename: file });
  }
  if (path.extname(file) === ".css") {
    const css = readFileSync(file, "utf8");
    for (const ref of css.matchAll(/url\(\s*["']?([^)'"]+)["']?\s*\)/gi)) {
      asset(ref[1].trim(), path.dirname(file));
    }
  }
}

for (const filename of localScripts) {
  if (filename.startsWith("data/") || filename === "course.js") {
    vm.runInContext(readFileSync(path.join(root, filename), "utf8"), browser, { filename });
  }
}

function combine(groups, name) {
  const modules = {};
  for (const group of groups) {
    assert(group && typeof group === "object", "Missing " + name + " data");
    for (const [id, lessons] of Object.entries(group)) {
      assert(!Object.hasOwn(modules, id), name + " defines module " + id + " twice");
      modules[id] = lessons;
    }
  }
  return modules;
}

const originals = combine([browser.STUDY_A, browser.STUDY_B, browser.STUDY_C], "original lessons");
const guides = combine([browser.TEACH_FOUNDATIONS, browser.TEACH_AIRCRAFT], "teaching guides");
const additions = combine([browser.MORE_FOUNDATIONS, browser.MORE_AIRCRAFT], "additional lessons");
array(browser.catalog, "Module catalogue");
const byId = new Map(browser.catalog.map((module) => [module.id, module]));
assert.equal(byId.size, browser.catalog.length, "Duplicate catalogue module");
const moduleIds = new Set(byId.keys());
for (const [name, records] of Object.entries({ originals, guides, additions })) {
  assert.deepEqual(
    new Set(Object.keys(records).map(Number)),
    moduleIds,
    name + " module map differs from the catalogue",
  );
}

for (const [id, module] of byId) {
  assert(Number.isInteger(id) && id > 0, "Invalid module number");
  words(module.title, "M" + id + " title");
  assert(Number.isInteger(module.exam) && module.exam > 0, "Invalid M" + id + " syllabus exam length");
  asset("assets/module-" + id + ".webp");
  array(originals[id], "M" + id + " original lessons");
  assert.equal(
    guides[id].length,
    originals[id].length,
    "M" + id + " teaching guides must match original lesson order and count",
  );
  originals[id].forEach((lesson, index) => {
    const where = "M" + id + " original lesson " + (index + 1);
    checkLesson(lesson, where);
    checkTeaching(guides[id][index], where);
    if (guides[id][index].sources?.length) checkSources(guides[id][index].sources, where);
  });
  assert(Array.isArray(additions[id]), "M" + id + " additional lessons must be an array");
  additions[id].forEach((lesson, index) => {
    const where = "M" + id + " additional lesson " + (index + 1);
    checkLesson(lesson, where);
    checkTeaching(lesson, where);
  });
}

const assembled = vm.runInContext("buildCourseLessons()", browser);
for (const id of moduleIds) {
  const expected = [...originals[id], ...additions[id]];
  const actual = assembled[id];
  assert.deepEqual(
    Array.from(actual, (l) => l.title),
    expected.map((l) => l.title),
    "M" + id + " reader order or count mismatch",
  );
  const titles = actual.map((lesson) => lesson.title.trim().toLowerCase());
  assert.equal(new Set(titles).size, actual.length, "Duplicate title in M" + id);
}

const stageIds = Array.from(vm.runInContext("courseStages.flatMap(stage => stage.modules)", browser));
assert.deepEqual(new Set(stageIds), moduleIds, "Learning path must include every catalogue module");
assert.equal(stageIds.length, moduleIds.size, "A module occurs more than once on the learning path");

// Appendix I assigns M01–10 to every B1 category and the following specialist modules.
const common = Array.from({ length: 10 }, (_, index) => index + 1);
common.forEach((id) => assert(byId.has(id), "Missing common syllabus module M" + id));
const required = {
  "B1.1": [11, 15, 17],
  "B1.2": [11, 16, 17],
  "B1.3": [12, 15],
  "B1.4": [12, 16],
  "B1.E": [11, 17, 18],
};
for (const key of Object.keys(required)) assert(browser.tracks[key], "Missing B1 track " + key);
const coveredModules = new Set(common);
for (const [track, info] of Object.entries(browser.tracks)) {
  words(info.name, track + " name");
  array(info.modules, track + " specialist modules");
  assert.equal(new Set(info.modules).size, info.modules.length, "Duplicate module in " + track);
  if (required[track])
    assert.deepEqual(
      new Set(info.modules),
      new Set(required[track]),
      track + " syllabus module mismatch",
    );
  for (const id of info.modules) {
    assert(byId.has(id) && !common.includes(id), track + " has invalid specialist module M" + id);
    coveredModules.add(id);
  }
}
assert.deepEqual(coveredModules, moduleIds, "A catalogue module is unreachable from the licence tracks");

array(browser.GLOSSARY, "Concept glossary");
for (const entry of browser.GLOSSARY) {
  for (const field of ["term", "definition", "example"]) words(entry[field], "Glossary " + field);
  assert(
    byId.has(entry.module) &&
      Number.isInteger(entry.lesson) &&
      entry.lesson >= 0 &&
      entry.lesson < assembled[entry.module].length,
    "Glossary entry points outside the course: " + entry.term,
  );
}

const fullPapers = { 1: browser.MATHS_MOCK, ...browser.EXTRA_MOCKS, ...browser.MAINTENANCE_MOCKS };
for (const [id, paper] of Object.entries(fullPapers)) {
  const module = byId.get(Number(id));
  assert(module, "Unknown mock paper module " + id);
  assert.equal(
    paper.length,
    module.exam,
    "Full paper for M" + id + " differs from its syllabus question count",
  );
  assert(
    paper.every((item) => item.module === Number(id)),
    "Full paper contains items from another module: " + id,
  );
}
const count = Object.values(assembled).reduce((sum, lessons) => sum + lessons.length, 0);
console.log(
  "Course validation passed for " +
    count +
    " lessons in " +
    byId.size +
    " modules, " +
    Object.keys(browser.tracks).length +
    " tracks and " +
    browser.GLOSSARY.length +
    " glossary entries.",
);
