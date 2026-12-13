"use strict";
const $ = (s) => document.querySelector(s);
const main = $("#main"),
  dialog = $("#dialog");
const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const icon = (name) =>
  '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24">' +
  (window.ICON_PATHS[name] || "") +
  "</svg>";
function paintIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = icon(el.dataset.icon);
    el.removeAttribute("data-icon");
  });
}
const modCode = (n) => "M" + String(n).padStart(2, "0");
const lessons = { ...window.STUDY_A, ...window.STUDY_B, ...window.STUDY_C };
const bank = [...window.QUESTIONS, ...window.EXTRA_QUESTIONS];
const mocks = { 1: window.MATHS_MOCK, ...window.EXTRA_MOCKS, ...window.MAINTENANCE_MOCKS };
const sharedKeys = {
  track: "B1.1",
  name: "Student",
  bookmarks: [],
  done: [],
  history: [],
  session: null,
};
const storageKey = "aeroprep.workspace.v1";
let state = { ...sharedKeys };
try {
  state = { ...sharedKeys, ...JSON.parse(localStorage.getItem(storageKey) || "{}") };
} catch {}
if (!tracks[state.track]) state.track = "B1.1";
let storageFailed = false;
function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    if (!storageFailed) {
      storageFailed = true;
      toast("Browser storage is unavailable. Progress will last for this session.");
    }
  }
}
let toastTimer;
function toast(message) {
  const t = $("#toast");
  t.className = "flash";
  t.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.className = "";
    t.textContent = "";
  }, 2700);
}
const trackModules = () =>
  catalog.filter((m) => m.id <= 10 || tracks[state.track].modules.includes(m.id));
const moduleBy = (id) => catalog.find((m) => m.id === Number(id));
const libraryFor = (id, track = state.track) =>
  bank.filter(
    (q) =>
      (!id || q.module === id) &&
      (q.module <= 10 || tracks[track].modules.includes(q.module)) &&
      (!q.tracks || q.tracks.includes(track)),
  );
const codeKey = (m, i) => m + "-" + i;
const doneCount = (id) =>
  (lessons[id] || []).filter((_, i) => state.done.includes(codeKey(id, i))).length;
const moduleTotal = () => trackModules().reduce((sum, m) => sum + lessons[m.id].length, 0);
const trackDone = () => trackModules().reduce((sum, m) => sum + doneCount(m.id), 0);
const pages = {
  overview: ["Overview", "layout-dashboard"],
  modules: ["Module library", "library-big"],
  progress: ["My progress", "chart-no-axes-column-increasing"],
  practice: ["Question bank", "layers-3"],
  exam: ["Exam simulator", "timer"],
  bookmarks: ["Bookmarks", "bookmark"],
  references: ["Reference library", "book-marked"],
  plan: ["Exam requirements", "clipboard-list"],
};
const navGroups = [
  ["Workspace", ["overview", "modules", "progress"]],
  ["Exam preparation", ["practice", "exam", "plan"]],
  ["Resources", ["bookmarks", "references"]],
];
const route = () => (location.hash.slice(1) || "overview").split("/");
const header = (title, desc, action = "") =>
  '<div class="page-heading"><div><h1>' +
  esc(title) +
  "</h1><p>" +
  esc(desc) +
  "</p></div>" +
  action +
  "</div>";
function answerSources(q) {
  return q.sources?.length
    ? '<div class="sources">' +
        q.sources
          .map(
            (r) =>
              '<a href="' +
              esc(r.url) +
              '" target="_blank" rel="noopener">' +
              esc(r.title) +
              " " +
              icon("external-link") +
              "</a>",
          )
          .join("") +
        "</div>"
    : "";
}
const link = (path, title, style = "secondary", symbol = "arrow-right") =>
  '<a class="' +
  style +
  '" href="#' +
  esc(path) +
  '">' +
  esc(title) +
  (symbol ? icon(symbol) : "") +
  "</a>";
const box = (symbol, color = "purple") =>
  '<span class="box-icon ' + color + '">' + icon(symbol) + "</span>";
const dateFormat = (d, opts = { day: "numeric", month: "short", year: "numeric" }) =>
  new Date(d).toLocaleDateString("en-GB", opts);
const empty = (title, info, path, action, symbol = "bookmark") =>
  '<div class="panel empty">' +
  box(symbol) +
  "<h2>" +
  esc(title) +
  '</h2><p class="muted">' +
  esc(info) +
  "</p>" +
  link(path, action, "primary") +
  "</div>";
const quizLabel = (s) =>
  s.mode === "practice" ? "Question practice" : s.mode === "full" ? "Full-length mock" : "Timed drill";
const sessName = (s) => (s.module ? moduleBy(s.module).title : "Mixed modules");
function nav(active) {
  $("#nav").innerHTML = navGroups
    .map(
      ([name, items]) =>
        '<div class="nav-group"><h2>' +
        name.toUpperCase() +
        "</h2>" +
        items
          .map(
            (id) =>
              '<a href="#' +
              id +
              '" class="nav-item ' +
              (active === id ? "active" : "") +
              '" ' +
              (active === id ? 'aria-current="page"' : "") +
              ">" +
              icon(pages[id][1]) +
              pages[id][0] +
              "</a>",
          )
          .join("") +
        "</div>",
    )
    .join("");
  $("#track-id").textContent = "EASA " + state.track;
  $("#track-name").textContent = tracks[state.track].name;
  $("#avatar").textContent =
    state.name
      .trim()
      .split(/\s+/)
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "S";
}
function stat(symbol, number, label) {
  return (
    '<div class="stat">' +
    box(symbol) +
    "<div><strong>" +
    number +
    "</strong><small>" +
    label +
    "</small></div></div>"
  );
}
function section(title, tag = "", action = "") {
  return (
    '<div class="section-title"><div><h2>' +
    esc(title) +
    "</h2>" +
    (tag ? '<span class="count">' + esc(tag) + "</span>" : "") +
    "</div>" +
    action +
    "</div>"
  );
}
function card(m) {
  const saved = state.bookmarks.includes(m.id),
    i = (m.id - 1) % 4;
  return (
    '<article class="module-card"><a href="#module/' +
    m.id +
    '"><div class="module-art art-' +
    i +
    '"><span class="module-code">MODULE ' +
    String(m.id).padStart(2, "0") +
    "</span>" +
    '<img src="assets/module-' +
    m.id +
    '.webp" alt="">' +
    '</div><div class="module-body"><h3>' +
    esc(m.title) +
    "</h3><p>" +
    esc(m.description) +
    '</p><span class="meta">' +
    icon("book-open") +
    lessons[m.id].length +
    " lessons<i>·</i>" +
    libraryFor(m.id).length +
    ' questions<span class="last-arrow">' +
    icon("arrow-up-right") +
    '</span></span></div></a><button class="bookmark ' +
    (saved ? "saved" : "") +
    '" data-act="bookmark" data-id="' +
    m.id +
    '" aria-pressed="' +
    saved +
    '" aria-label="' +
    (saved ? "Remove bookmark for " : "Bookmark ") +
    esc(m.title) +
    '">' +
    icon("bookmark") +
    "</button></article>"
  );
}
function toolRow(id, sub, color) {
  return (
    '<a class="tool-row" href="#' +
    id +
    '">' +
    box(pages[id][1], color) +
    "<span><strong>" +
    pages[id][0] +
    "</strong><small>" +
    esc(sub) +
    "</small></span>" +
    icon("chevron-right") +
    "</a>"
  );
}
function overview() {
  const count = trackModules().length,
    chosen = tracks[state.track].modules.includes(15) ? 15 : 8;
  const featured = moduleBy(chosen);
  const heroCopy = {
    8: "Study the forces, airflow and stability that shape an aircraft’s flight.",
    15: "Explore engine construction, operation and the flow of energy through a turbine.",
  };
  const date =
    '<span class="date-pill">' +
    icon("calendar-days") +
    dateFormat(new Date(), { weekday: "short", day: "numeric", month: "short", year: "numeric" }) +
    "</span>";
  return (
    header(
      "Study dashboard",
      "Your learning workspace for EASA Part-66 " + state.track + " exam preparation.",
      date,
    ) +
    '<div class="features"><section class="hero ' +
    (chosen === 8 ? "aero-hero" : "") +
    '"><div class="hero-content"><span class="hero-tag">' +
    icon("sparkles") +
    'Module spotlight</span><div class="hero-kicker">Module ' +
    String(chosen).padStart(2, "0") +
    " &nbsp;/&nbsp; " +
    (chosen === 15 ? "Powerplant" : "Flight principles") +
    "</div><h2>" +
    featured.title +
    '</h2><p class="hero-desc">' +
    heroCopy[chosen] +
    "</p>" +
    link("module/" + chosen, "Explore module", "hero-btn") +
    '</div></section><section class="toolkit"><h2>Study toolkit</h2>' +
    toolRow("practice", "Practice with explanations", "purple") +
    toolRow("exam", "Train under exam conditions", "mint") +
    toolRow("bookmarks", "Revisit your saved modules", "orange") +
    "</section></div>" +
    '<div class="stat-strip">' +
    stat("library-big", count, "Syllabus modules") +
    stat("layers-3", libraryFor(0).length, "Practice questions") +
    stat("target", "75%", "Exam pass mark") +
    stat("clock-3", "75 sec", "Time per MCQ") +
    "</div>" +
    section("Module library", count + " modules", link("modules", "View all modules", "text-link")) +
    '<div class="cards">' +
    trackModules().slice(0, 3).map(card).join("") +
    "</div>" +
    '<section class="below">' +
    section("Your study progress") +
    '<div class="progress-card">' +
    box("chart-no-axes-column-increasing", "purple") +
    '<div class="grow"><h3>' +
    trackDone() +
    " of " +
    moduleTotal() +
    ' lessons completed</h3><div class="bar"><span style="width:' +
    Math.round((trackDone() * 100) / moduleTotal()) +
    '%"></span></div></div>' +
    link("progress", "View progress", "secondary") +
    "</div></section>"
  );
}
let libraryQuery = "",
  libraryGroup = "All subjects";
function filteredModules() {
  return trackModules().filter(
    (m) =>
      (libraryGroup === "All subjects" || m.group === libraryGroup) &&
      (modCode(m.id) + " " + m.title + " " + m.description)
        .toLowerCase()
        .includes(libraryQuery.toLowerCase()),
  );
}
function libraryCards() {
  const list = filteredModules();
  return list.length ? list.map(card).join("") : '<p class="muted">No modules match your search.</p>';
}
function modulesPage() {
  return (
    header(
      "Module library",
      "Explore the knowledge modules for " + state.track + " · " + tracks[state.track].name + ".",
    ) +
    '<div class="toolbar"><input id="module-search" aria-label="Search modules" type="search" class="field" placeholder="Search modules..." value="' +
    esc(libraryQuery) +
    '"><select id="library-group" aria-label="Filter subject">' +
    ["All subjects", "Foundations", "Maintenance", "Aircraft systems"]
      .map((g) => "<option " + (g === libraryGroup ? "selected" : "") + ">" + g + "</option>")
      .join("") +
    '</select></div><div class="cards" id="module-cards">' +
    libraryCards() +
    "</div>"
  );
}
function modulePage(id, idx) {
  const m = trackModules().find((m) => m.id === id);
  if (!m) return missing();
  const all = lessons[id],
    i = Number.isInteger(idx) && idx >= 0 && idx < all.length ? idx : 0,
    l = all[i],
    done = state.done.includes(codeKey(id, i)),
    saved = state.bookmarks.includes(id);
  return (
    header(
      m.title,
      "Module " +
        String(id).padStart(2, "0") +
        " · " +
        state.track +
        " · " +
        all.length +
        " study lessons",
      '<button class="secondary" data-act="bookmark" data-id="' +
        id +
        '">' +
        icon("bookmark") +
        (saved ? "Bookmarked" : "Bookmark module") +
        "</button>",
    ) +
    '<div class="lesson-layout"><aside class="lesson-nav"><h2>Module lessons</h2>' +
    all
      .map(
        (v, j) =>
          '<a href="#module/' +
          id +
          "/" +
          j +
          '" class="' +
          (i === j ? "selected" : "") +
          '"><span class="lesson-num">' +
          (state.done.includes(codeKey(id, j)) ? icon("check") : String(j + 1).padStart(2, "0")) +
          "</span>" +
          esc(v.title) +
          "</a>",
      )
      .join("") +
    '<a href="#practice/' +
    id +
    '">' +
    icon("layers-3") +
    'Practice this module</a></aside><article class="reading"><div class="eyebrow">LESSON ' +
    (i + 1) +
    " OF " +
    all.length +
    " &nbsp;·&nbsp; " +
    esc(l.topic) +
    "</div><h2>" +
    esc(l.title) +
    "</h2>" +
    l.body.map((p) => "<p>" + esc(p) + "</p>").join("") +
    '<div class="recall"><h3>' +
    icon("lightbulb") +
    "Recall check</h3><p>" +
    esc(l.check) +
    "</p><details><summary>Show model answer</summary><p>" +
    esc(l.answer) +
    '</p></details></div><div class="sources"><span class="eyebrow">SOURCE READING</span>' +
    l.sources
      .map(
        (s) =>
          '<a href="' +
          esc(s.url) +
          '" target="_blank" rel="noopener">' +
          esc(s.title) +
          " " +
          icon("arrow-up-right") +
          "</a>",
      )
      .join("") +
    '</div><div class="actions"><button class="' +
    (done ? "secondary" : "primary") +
    '" data-act="complete" data-id="' +
    id +
    '" data-index="' +
    i +
    '">' +
    icon(done ? "check-check" : "check") +
    (done ? "Completed" : "Mark complete") +
    "</button>" +
    link(
      i + 1 < all.length ? "module/" + id + "/" + (i + 1) : "practice/" + id,
      i + 1 < all.length ? "Next lesson" : "Practice questions",
    ) +
    "</div></article></div>"
  );
}
function bookmarksPage() {
  const list = trackModules().filter((m) => state.bookmarks.includes(m.id));
  return (
    header("Bookmarks", "Your saved modules for the " + state.track + " track.") +
    (list.length
      ? '<div class="cards">' + list.map(card).join("") + "</div>"
      : empty(
          "Your saved modules appear here",
          "Use the bookmark on a module card to save it for your next study session.",
          "modules",
          "Browse modules",
        ))
  );
}
function refPage() {
  return (
    header(
      "Reference library",
      "Official requirements, technical reading and the research behind your study tools.",
    ) +
    '<div class="ref-list">' +
    references
      .map(
        (r) =>
          '<a class="reference-card" href="' +
          esc(r.url) +
          '" target="_blank" rel="noopener"><span class="eyebrow">' +
          esc(r.org.toUpperCase()) +
          "</span><h2>" +
          esc(r.title) +
          "</h2><p>" +
          esc(r.detail) +
          '</p><span class="text-link">Open reference ' +
          icon("external-link") +
          "</span></a>",
      )
      .join("") +
    '</div><div class="notice">AeroPrep is an independent revision resource. Use the current Part-66 syllabus and your examining organisation’s guidance for the complete requirements. Approved examinations, applicable experience and licensing decisions are handled by the relevant organisations.</div>'
  );
}
function reviewSchedule() {
  const day = 86400000,
    intervals = [1, 3, 7],
    queue = new Map();
  for (const session of state.history.filter((h) => h.track === state.track)) {
    session.items.forEach((key, i) => {
      const item = allItems.get(key);
      if (!item) return;
      if (session.answers[i] !== item.answer) {
        queue.set(key, { stage: 0, due: session.date + day });
        return;
      }
      const review = queue.get(key);
      if (!review || session.date < review.due) return;
      const stage = review.stage + 1;
      if (stage === intervals.length) queue.delete(key);
      else queue.set(key, { stage, due: session.date + intervals[stage] * day });
    });
  }
  return [...queue].map(([key, value]) => ({ key, ...value })).sort((a, b) => a.due - b.due);
}
function reviewPanel() {
  const queue = reviewSchedule(),
    due = queue.filter((x) => x.due <= Date.now());
  return (
    '<section class="panel"><div class="eyebrow">RETRIEVAL PRACTICE</div><h2 style="margin:8px 0">Spaced review</h2><p class="muted">' +
    (due.length
      ? due.length + " questions are due for another attempt."
      : queue.length
        ? "Your next review is due " + dateFormat(queue[0].due) + "."
        : "Missed questions from completed sessions appear here for another attempt.") +
    '</p><p class="muted" style="font-size:12px;margin:8px 0">Revisit missed items after one day. Successful scheduled recalls extend the interval to three days and then seven days.</p>' +
    (due.length
      ? '<button class="primary" data-act="spaced">Review due questions ' +
        icon("arrow-right") +
        "</button>"
      : "") +
    "</section>"
  );
}
function progressPage() {
  const hist = state.history.filter((h) => h.track === state.track),
    answered = hist.reduce((a, h) => a + h.answers.filter((x) => x !== null).length, 0),
    correct = hist.reduce((a, h) => a + h.score, 0);
  return (
    header("My progress", "Lesson completion and practice results saved in this browser.") +
    '<div class="stat-strip">' +
    stat("check-check", trackDone(), "Lessons completed") +
    stat("history", hist.length, "Sessions finished") +
    stat("layers-3", answered, "Questions answered") +
    stat("target", answered ? Math.round((correct / answered) * 100) + "%" : "—", "Answer accuracy") +
    '</div><div class="two-col"><section class="panel"><h2>Module progress</h2>' +
    trackModules()
      .map(
        (m) =>
          '<a href="#module/' +
          m.id +
          '" class="module-progress"><span>' +
          esc(m.title) +
          '</span><div class="bar"><span style="width:' +
          (doneCount(m.id) / lessons[m.id].length) * 100 +
          '%"></span></div><span class="meta">' +
          doneCount(m.id) +
          " / " +
          lessons[m.id].length +
          "</span></a>",
      )
      .join("") +
    '</section><div class="stack">' +
    reviewPanel() +
    '<section class="panel"><h2>Session history</h2>' +
    (hist.length
      ? hist
          .slice()
          .reverse()
          .map(
            (h) =>
              '<a class="history-row" href="#result/' +
              h.id +
              '"><span><b>' +
              quizLabel(h) +
              "</b><small>" +
              esc(sessName(h)) +
              " · " +
              dateFormat(h.date) +
              "</small></span><span>" +
              h.score +
              "/" +
              h.items.length +
              " " +
              icon("chevron-right") +
              "</span></a>",
          )
          .join("")
      : '<p class="muted section-gap">Finish a practice session to see your score and review your answers here.</p>') +
    "</section></div></div>"
  );
}
function missing() {
  return (
    header("Page unavailable", "This page is outside the selected learning track.") +
    link("overview", "Back to overview", "primary")
  );
}
const allItems = new Map();
bank.forEach((q, i) => allItems.set("q" + i, q));
for (const [m, items] of Object.entries(mocks))
  items.forEach((q, i) => allItems.set("m" + m + "q" + i, q));
const itemKeys = new Map([...allItems].map(([k, v]) => [v, k]));
const opt = (val, label, sel = false) =>
  '<option value="' + esc(val) + '" ' + (sel ? "selected" : "") + ">" + esc(label) + "</option>";
let form = { module: 0, kind: "drill", count: 8 };
function examCount(id) {
  if (id === 11 && state.track !== "B1.1") return 100;
  if (id === 17 && state.track === "B1.E") return null;
  return moduleBy(id)?.exam;
}
function studySetup(type, id) {
  const isExam = type === "exam";
  if (id && trackModules().some((m) => m.id === id)) form.module = id;
  if (!trackModules().some((m) => m.id === form.module)) form.module = 0;
  const isFull = isExam && form.kind === "full",
    mods = trackModules().filter((m) => !isFull || mocks[m.id]);
  if (isFull && !mocks[form.module]) form.module = 1;
  const qty = isFull ? mocks[form.module].length : libraryFor(form.module).length;
  const sizes = [...new Set([4, 8, 16, 24, 32].filter((x) => x <= qty).concat(qty))].sort(
    (a, b) => a - b,
  );
  let count = isFull ? qty : sizes.includes(form.count) ? form.count : qty;
  return (
    header(
      isExam ? "Exam simulator" : "Question bank",
      isExam
        ? "Build exam technique with timed module practice and full-length mock papers."
        : "Practice retrieval with original questions and worked explanations.",
    ) +
    (state.session
      ? '<div class="panel session-top"><div><b>Session in progress</b><div class="muted">' +
        esc(quizLabel(state.session) + " · " + sessName(state.session) + " · " + state.session.track) +
        "</div></div>" +
        link("session", "Resume", "secondary") +
        "</div>"
      : "") +
    '<div class="two-col"><section class="panel setup"><h2>' +
    (isExam ? "Configure an exam" : "Build a practice session") +
    "</h2>" +
    (isExam
      ? '<label for="setup-kind">Exam format</label><select id="setup-kind">' +
        opt("drill", "Timed drill", !isFull) +
        opt("full", "Full-length module mock", isFull) +
        "</select>"
      : "") +
    '<label for="setup-module">Study module</label><select id="setup-module">' +
    (!isFull ? opt(0, "All modules · " + state.track, form.module === 0) : "") +
    mods.map((m) => opt(m.id, modCode(m.id) + " · " + m.title, form.module === m.id)).join("") +
    "</select>" +
    '<label for="setup-count">Questions per session</label><select id="setup-count" ' +
    (isFull ? "disabled" : "") +
    ">" +
    (isFull
      ? opt(qty, qty + " questions", true)
      : sizes.map((n) => opt(n, n + " questions", n === count)).join("")) +
    "</select>" +
    '<div class="notice">' +
    (isExam
      ? isFull
        ? "This original mock matches the published module length and topic distribution."
        : "This drill uses a revision sample. " +
          (form.module
            ? examCount(form.module)
              ? "The official module paper has " + examCount(form.module) + " multiple-choice questions."
              : "Confirm the official Module 17 format with your examining organisation."
            : "Official basic exams assess individual modules.")
      : "Check each answer to see the reasoning, then revisit missed questions after the session.") +
    "</div>" +
    '<div class="meta">' +
    icon(isExam ? "timer" : "lightbulb") +
    (isExam ? (count * 75) / 60 + " minutes · 75% practice target" : "Untimed · Immediate feedback") +
    '</div><div class="actions"><button class="primary" data-act="start" data-mode="' +
    (isExam ? (isFull ? "full" : "drill") : "practice") +
    '">' +
    (isExam ? "Start timed session" : "Start practice") +
    icon("arrow-right") +
    "</button></div></section>" +
    '<div class="stack"><section class="panel"><div class="eyebrow">' +
    (isExam ? "PART-66 EXAM STANDARD" : "STUDY METHOD") +
    '</div><h2 style="margin:8px 0">' +
    (isExam ? "How the exam works" : "Make recall part of revision") +
    '</h2><p class="muted">' +
    (isExam
      ? "Each multiple-choice item has three options and one correct answer. The nominal allowance is 75 seconds per question. The pass mark is 75% with no penalty for incorrect answers."
      : "Try answering from memory before checking the explanation. Review the relevant lesson after an error, then return to the topic on a later day.") +
    '</p><div class="sources"><a href="' +
    esc(references[isExam ? 1 : 5].url) +
    '" target="_blank" rel="noopener">' +
    (isExam ? "EASA · Appendix II" : "IES · Learning and memory practice guide") +
    " " +
    icon("external-link") +
    "</a></div></section>" +
    (isExam
      ? '<section class="panel"><div class="eyebrow">MODULE 07</div><h2 style="margin:8px 0">Essay practice</h2><p class="muted">Practice two written responses with a 20-minute allowance per essay and a key-point self-review.</p><div class="section-gap">' +
        link("essay", "Open essay practice", "text-link") +
        "</div></section>"
      : "") +
    "</div></div>"
  );
}
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function createSession(mode, module, keys) {
  const items = shuffle(keys);
  state.session = {
    id: crypto.randomUUID(),
    track: state.track,
    mode,
    module,
    items,
    answers: items.map(() => null),
    checked: items.map(() => false),
    flags: [],
    index: 0,
    start: Date.now(),
    deadline: mode === "practice" ? null : Date.now() + items.length * 75000,
  };
  persist();
  go("session");
}
let pendingSession = null;
function startRequest(mode, module, keys) {
  if (state.session) {
    pendingSession = { mode, module, keys };
    modal(
      "Replace active session?",
      "<p>Your active " +
        esc(quizLabel(state.session).toLowerCase()) +
        ' will close and its current answers will be scored. Your completed sessions stay in My progress.</p><div class="actions"><button class="secondary" data-act="close">Keep studying</button><button class="primary" data-act="replace">Score and replace</button></div>',
    );
    return;
  }
  createSession(mode, module, keys);
}
function finishSession(navigate = true) {
  const s = state.session;
  if (!s) return;
  const score = s.items.reduce(
    (sum, key, i) => sum + (allItems.get(key).answer === s.answers[i] ? 1 : 0),
    0,
  );
  state.history.push({ ...s, score, date: s.deadline ? Math.min(Date.now(), s.deadline) : Date.now() });
  state.session = null;
  persist();
  if (navigate) go("result/" + s.id);
}
function go(hash) {
  if (location.hash === "#" + hash) renderPage();
  else location.hash = hash;
}
function sessionPage() {
  const s = state.session;
  if (!s)
    return empty(
      "No active session",
      "Choose a module and session length to begin.",
      "practice",
      "Set up practice",
      "layers-3",
    );
  const i = s.index,
    n = s.items.length,
    q = allItems.get(s.items[i]),
    practice = s.mode === "practice",
    locked = practice && s.checked[i];
  const navDots = s.items
    .map(
      (_, j) =>
        '<button aria-label="Go to question ' +
        (j + 1) +
        '" class="qdot ' +
        (s.answers[j] !== null ? "answered " : "") +
        (j === i ? "current " : "") +
        (s.flags.includes(j) ? "flagged" : "") +
        '" data-act="jump" data-index="' +
        j +
        '">' +
        (j + 1) +
        "</button>",
    )
    .join("");
  return (
    header(quizLabel(s), s.track + " · " + sessName(s)) +
    '<section class="panel session"><div class="session-top"><span class="eyebrow">QUESTION ' +
    (i + 1) +
    " OF " +
    n +
    '</span><span class="pill timer">' +
    icon(s.deadline ? "timer" : "book-open") +
    (s.deadline ? '<span id="clock">' + remaining(s.deadline) + "</span>" : "Untimed practice") +
    '</span></div><div class="bar"><span style="width:' +
    ((i + 1) / n) * 100 +
    '%"></span></div><div class="session-top" style="margin:18px 0 0"><span class="meta">' +
    modCode(q.module) +
    " · " +
    esc(moduleBy(q.module).title) +
    '</span><button class="text-link" data-act="flag">' +
    icon("flag") +
    (s.flags.includes(i) ? "Flagged" : "Flag for review") +
    "</button></div><h2>" +
    esc(q.prompt) +
    "</h2>" +
    q.options
      .map(
        (o, j) =>
          '<button class="answer ' +
          (s.answers[i] === j ? "selected " : "") +
          (locked && j === q.answer ? "good" : locked && s.answers[i] === j ? "bad" : "") +
          '" data-act="answer" data-index="' +
          j +
          '" ' +
          (locked ? "disabled" : "") +
          ' aria-pressed="' +
          (s.answers[i] === j) +
          '"><b>' +
          String.fromCharCode(65 + j) +
          "</b>" +
          esc(o) +
          "</button>",
      )
      .join("") +
    (locked
      ? '<div class="notice"><b>' +
        (q.answer === s.answers[i] ? "Correct." : "Review the reasoning.") +
        "</b> " +
        esc(q.explanation) +
        answerSources(q) +
        "</div>"
      : "") +
    '<div class="actions between"><button class="secondary" data-act="prev" ' +
    (i === 0 ? "disabled" : "") +
    ">" +
    icon("chevron-left") +
    'Previous</button><div class="actions" style="margin:0">' +
    (practice && !locked
      ? '<button class="primary" data-act="check" ' +
        (s.answers[i] === null ? "disabled" : "") +
        ">Check answer</button>"
      : i < n - 1
        ? '<button class="primary" data-act="next">Next question ' + icon("arrow-right") + "</button>"
        : '<button class="primary" data-act="finish">Finish session ' + icon("check") + "</button>") +
    '</div></div><details class="question-map"><summary>Question navigator · ' +
    s.answers.filter((x) => x !== null).length +
    ' answered</summary><div class="dots">' +
    navDots +
    '</div></details><button class="text-link" data-act="finish">End and review session ' +
    icon("arrow-right") +
    "</button></section>"
  );
}
function resultPage(id) {
  const s = state.history.find((h) => h.id === id);
  if (!s) return missing();
  const pct = Math.round((s.score / s.items.length) * 100),
    missed = s.items.filter((k, i) => allItems.get(k).answer !== s.answers[i]);
  return (
    header("Session review", quizLabel(s) + " · " + s.track + " · " + sessName(s)) +
    '<div class="stat-strip">' +
    stat("target", pct + "%", "Session score") +
    stat("circle-check", s.score + " / " + s.items.length, "Correct answers") +
    stat(
      "clock-3",
      s.date - s.start < 60000
        ? Math.max(0, Math.round((s.date - s.start) / 1000)) + " sec"
        : Math.round((s.date - s.start) / 60000) + " min",
      "Elapsed time",
    ) +
    stat("flag", s.flags.length, "Flagged items") +
    '</div><div class="panel"><h2>' +
    (!s.deadline
      ? "Practice complete"
      : s.score / s.items.length >= 0.75
        ? "Practice target reached"
        : "Keep working toward 75%") +
    '</h2><p class="muted" style="margin:8px 0 15px">' +
    (s.mode === "full"
      ? "This score is for the original mock paper."
      : "Use this session to choose topics for further review.") +
    '</p><div class="actions">' +
    (missed.length
      ? '<button class="primary" data-act="retry" data-id="' +
        s.id +
        '">Practice missed questions</button>'
      : "") +
    link("progress", "My progress") +
    '</div></div><div class="panel"><h2>Answer review</h2>' +
    s.items
      .map((key, i) => {
        const q = allItems.get(key),
          correct = q.answer === s.answers[i];
        return (
          '<div class="review-item"><span class="eyebrow ' +
          (correct ? "right" : "wrong") +
          '">QUESTION ' +
          (i + 1) +
          " · " +
          (correct ? "CORRECT" : s.answers[i] === null ? "UNANSWERED" : "INCORRECT") +
          (s.flags.includes(i) ? " · FLAGGED" : "") +
          "</span><h3>" +
          esc(q.prompt) +
          "</h3>" +
          (!correct ? "<p>Your answer · " + esc(q.options[s.answers[i]] ?? "Unanswered") + "</p>" : "") +
          "<p><b>Correct answer</b> · " +
          esc(q.options[q.answer]) +
          '</p><p class="muted">' +
          esc(q.explanation) +
          "</p>" +
          answerSources(q) +
          link("module/" + q.module, "Review module", "text-link") +
          "</div>"
        );
      })
      .join("") +
    "</div>"
  );
}
function remaining(deadline) {
  const t = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
}
function tick() {
  const s = state.session;
  if (!s?.deadline) return;
  if (Date.now() >= s.deadline) {
    const onSession = route()[0] === "session";
    if (onSession && dialog.open) dialog.close();
    finishSession(onSession);
    if (!onSession) renderPage();
    toast("Time is up. Your answers have been scored.");
    return;
  }
  if ($("#clock")) $("#clock").textContent = remaining(s.deadline);
}
const footer = () =>
  "<footer><span>AeroPrep · Independent Part-66 study platform</span>" +
  link("references", "Sources & exam standards", "text-link", "external-link") +
  "</footer>";
function renderPage() {
  const [p, a, b] = route();
  const routedSession =
    p === "session" ? state.session : p === "result" ? state.history.find((h) => h.id === a) : null;
  if (routedSession && state.track !== routedSession.track) {
    state.track = routedSession.track;
    persist();
  }
  const active = pages[p]
    ? p
    : p === "module"
      ? "modules"
      : ["essay", "examfull", "examdrill"].includes(p)
        ? "exam"
        : p === "session" && state.session?.mode === "practice"
          ? "practice"
          : p === "result"
            ? "progress"
            : p === "session"
              ? "exam"
              : "overview";
  nav(active);
  document.body.classList.remove("nav-open");
  syncDrawer();
  $("#crumb").textContent = pages[active][0];
  document.title = (p === "overview" ? "Study dashboard" : pages[active][0]) + " · AeroPrep";
  let html;
  switch (p) {
    case "overview":
      html = overview();
      break;
    case "modules":
      html = modulesPage();
      break;
    case "module":
      html = modulePage(Number(a), Number(b) || 0);
      break;
    case "bookmarks":
      html = bookmarksPage();
      break;
    case "references":
      html = refPage();
      break;
    case "practice":
    case "exam":
      html = studySetup(p, Number(a));
      break;
    case "progress":
      html = progressPage();
      break;
    case "session":
      html = sessionPage();
      break;
    case "result":
      html = resultPage(a);
      break;
    case "essay":
      html = window.essayPage();
      break;
    case "plan":
      html = window.examPlanPage(state.track);
      break;
    case "examfull":
    case "examdrill": {
      form.kind = p === "examfull" ? "full" : "drill";
      form.module = Number(a);
      history.replaceState(null, "", "#exam");
      html = studySetup("exam", Number(a));
      break;
    }
    default:
      html = missing();
  }
  main.innerHTML = html + footer();
  paintIcons(main);
}
window.renderPage = renderPage;
function modal(title, body) {
  dialog.innerHTML =
    '<div class="dialog-head"><h2 id="dialog-title">' +
    esc(title) +
    '</h2><button class="icon-button" aria-label="Close dialog" data-act="close">' +
    icon("x") +
    '</button></div><div class="dialog-body">' +
    body +
    "</div>";
  if (!dialog.open) dialog.showModal();
}
function searchResults(query) {
  const entries = [
    ...Object.entries(pages).map(([href, [title, symbol]]) => ({
      href,
      title,
      symbol,
      sub: "Workspace",
    })),
    ...trackModules().flatMap((m) => [
      { href: "module/" + m.id, title: m.title, symbol: m.icon, sub: modCode(m.id) + " · Module" },
      ...lessons[m.id].map((l, i) => ({
        href: "module/" + m.id + "/" + i,
        title: l.title,
        symbol: "book-open",
        sub: modCode(m.id) + " · " + m.title,
      })),
    ]),
  ];
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = entries
    .filter((e) => terms.every((t) => (e.title + " " + e.sub).toLowerCase().includes(t)))
    .slice(0, 18);
  return (
    matches
      .map(
        (e) =>
          '<a class="search-row" data-search-result href="#' +
          e.href +
          '">' +
          icon(e.symbol) +
          "<span>" +
          esc(e.title) +
          "<small>" +
          esc(e.sub) +
          "</small></span>" +
          icon("chevron-right") +
          "</a>",
      )
      .join("") || "<p>No matching modules or lessons.</p>"
  );
}
function openSearch() {
  modal(
    "Search workspace",
    '<input id="search-input" class="field" type="search" placeholder="Search modules, lessons and tools..." aria-label="Search workspace"><div class="search-results" id="search-results">' +
      searchResults("") +
      "</div>",
  );
  $("#search-input").focus();
}
function viewTracks() {
  modal(
    "Choose your licence track",
    "<p>Choose the aircraft and powerplant category you are studying.</p>" +
      Object.entries(tracks)
        .map(
          ([id, t]) =>
            '<button class="track-option ' +
            (state.track === id ? "chosen" : "") +
            '" data-act="track" data-track="' +
            id +
            '"><b>' +
            id +
            "</b>" +
            esc(t.name) +
            (state.track === id ? icon("check") : "") +
            "</button>",
        )
        .join("") +
      '<p style="font-size:12px">' +
      esc(
        window.TRACK_NOTES[state.track] ||
          "B1.1 covers turbine aeroplanes, including aeroplane systems, gas turbine engines and propellers.",
      ) +
      "</p>",
  );
}
function confirmFinish() {
  const s = state.session,
    unanswered = s.answers.filter((x) => x === null).length;
  modal(
    "Finish this session?",
    "<p>" +
      unanswered +
      " unanswered " +
      (unanswered === 1 ? "question will" : "questions will") +
      ' receive zero marks. You can review every explanation after scoring.</p><div class="actions"><button class="secondary" data-act="close">Continue session</button><button class="primary" data-act="submit">Finish and score</button></div>',
  );
}
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-search-result]")) {
    dialog.close();
    return;
  }
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const act = el.dataset.act,
    id = Number(el.dataset.id),
    i = Number(el.dataset.index),
    s = state.session;
  if (s?.deadline && Date.now() >= s.deadline) {
    tick();
    if (["answer", "check", "submit", "finish", "jump", "prev", "next"].includes(act)) return;
  }
  switch (act) {
    case "skip":
      e.preventDefault();
      main.focus();
      return;
    case "menu":
      document.body.classList.toggle("nav-open");
      syncDrawer();
      if (document.body.classList.contains("nav-open")) $("#sidebar .nav-item.active")?.focus();
      else $(".menu").focus();
      return;
    case "search":
      openSearch();
      return;
    case "close":
      dialog.close();
      return;
    case "profile":
      modal(
        "Study profile",
        '<form id="profile-form"><label class="form-label" for="profile-name">Display name</label><input class="field" id="profile-name" required maxlength="40" value="' +
          esc(state.name) +
          '"><p>Lessons, bookmarks and study history are saved in this browser.</p><button class="primary">Save profile</button></form>',
      );
      return;
    case "tracks":
      viewTracks();
      return;
    case "track":
      state.track = el.dataset.track;
      form = { module: 0, count: 8, kind: "drill" };
      libraryQuery = "";
      libraryGroup = "All subjects";
      persist();
      dialog.close();
      go("overview");
      return;
    case "bookmark": {
      const had = state.bookmarks.includes(id);
      state.bookmarks = had ? state.bookmarks.filter((x) => x !== id) : [...state.bookmarks, id];
      persist();
      renderPage();
      toast(had ? "Bookmark removed" : "Module saved to bookmarks");
      return;
    }
    case "complete": {
      const key = codeKey(id, i);
      state.done = state.done.includes(key) ? state.done.filter((k) => k !== key) : [...state.done, key];
      persist();
      renderPage();
      return;
    }
    case "start": {
      const mode = el.dataset.mode,
        mod = Number($("#setup-module").value),
        pool = mode === "full" ? mocks[mod] : libraryFor(mod),
        size = Number($("#setup-count").value);
      startRequest(mode, mod, shuffle(pool.map((q) => itemKeys.get(q))).slice(0, size));
      return;
    }
    case "spaced": {
      const due = reviewSchedule()
        .filter((x) => x.due <= Date.now())
        .slice(0, 32);
      if (due.length)
        startRequest(
          "practice",
          0,
          due.map((x) => x.key),
        );
      return;
    }
    case "replace":
      if (pendingSession) {
        finishSession(false);
        dialog.close();
        createSession(pendingSession.mode, pendingSession.module, pendingSession.keys);
        pendingSession = null;
      }
      return;
    case "retry": {
      const h = state.history.find((h) => h.id === el.dataset.id);
      if (!h) return;
      state.track = h.track;
      startRequest(
        "practice",
        h.module,
        h.items.filter((k, j) => allItems.get(k).answer !== h.answers[j]),
      );
      return;
    }
    case "submit":
      dialog.close();
      finishSession();
      return;
    case "finish":
      if (s) confirmFinish();
      return;
  }
  if (!s || route()[0] !== "session") return;
  switch (act) {
    case "answer":
      if ((s.mode !== "practice" || !s.checked[s.index]) && [0, 1, 2].includes(i))
        s.answers[s.index] = i;
      break;
    case "check":
      if (s.answers[s.index] !== null) s.checked[s.index] = true;
      break;
    case "next":
      s.index = Math.min(s.items.length - 1, s.index + 1);
      break;
    case "prev":
      s.index = Math.max(0, s.index - 1);
      break;
    case "jump":
      s.index = i;
      break;
    case "flag":
      s.flags = s.flags.includes(s.index) ? s.flags.filter((n) => n !== s.index) : [...s.flags, s.index];
      break;
    default:
      return;
  }
  persist();
  renderPage();
});
document.addEventListener("input", (e) => {
  if (e.target.id === "module-search") {
    libraryQuery = e.target.value;
    $("#module-cards").innerHTML = libraryCards();
  }
  if (e.target.id === "search-input") $("#search-results").innerHTML = searchResults(e.target.value);
});
document.addEventListener("change", (e) => {
  switch (e.target.id) {
    case "library-group":
      libraryGroup = e.target.value;
      $("#module-cards").innerHTML = libraryCards();
      break;
    case "setup-kind":
      form.kind = e.target.value;
      renderPage();
      break;
    case "setup-module":
      form.module = Number(e.target.value);
      if (route()[1]) history.replaceState(null, "", "#" + route()[0]);
      renderPage();
      break;
    case "setup-count":
      form.count = Number(e.target.value);
      renderPage();
      break;
  }
});
document.addEventListener("submit", (e) => {
  if (e.target.id === "profile-form") {
    e.preventDefault();
    const name = $("#profile-name").value.trim();
    if (!name) return;
    state.name = name;
    persist();
    dialog.close();
    renderPage();
  }
});
document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (!dialog.open) openSearch();
  }
  if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
    document.body.classList.remove("nav-open");
    syncDrawer();
    $(".menu").focus();
  }
  if (e.target.id === "search-input" && ["ArrowDown", "Enter"].includes(e.key)) {
    const result = $("[data-search-result]");
    if (result) {
      e.preventDefault();
      if (e.key === "Enter") result.click();
      else result.focus();
    }
  }
});
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dialog.close();
  }
});
window.addEventListener("hashchange", () => {
  if (dialog.open) dialog.close();
  renderPage();
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
  tick();
});
window.addEventListener("storage", (e) => {
  if (e.key === storageKey && e.newValue) {
    try {
      state = { ...sharedKeys, ...JSON.parse(e.newValue) };
      renderPage();
    } catch {}
  }
});
const mobile = matchMedia("(max-width:720px)");
function syncDrawer() {
  const open = document.body.classList.contains("nav-open");
  $("#sidebar").inert = mobile.matches && !open;
  $(".menu").setAttribute("aria-expanded", String(open));
}
mobile.addEventListener("change", () => {
  document.body.classList.remove("nav-open");
  syncDrawer();
});
paintIcons();
renderPage();
tick();
setInterval(tick, 500);
