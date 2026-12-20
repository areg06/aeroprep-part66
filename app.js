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
const lessons = buildCourseLessons();
const bank = [...window.QUESTIONS, ...window.EXTRA_QUESTIONS];
const mocks = { 1: window.MATHS_MOCK, ...window.EXTRA_MOCKS, ...window.MAINTENANCE_MOCKS };
const sharedKeys = {
  track: "B1.1",
  name: "Student",
  reading: {},
  notes: {},
  bookmarks: [],
  done: [],
  history: [],
  session: null,
  dates: {},
  cards: {},
  log: [],
  saved: [],
  savedVideos: [],
  watchedVideos: [],
  goal: 20,
};
let storageKey = "aeroprep.workspace.v1";
let state = { ...structuredClone(sharedKeys) };
try {
  state = { ...structuredClone(sharedKeys), ...JSON.parse(localStorage.getItem(storageKey) || "{}") };
} catch {}
if (!tracks[state.track]) state.track = "B1.1";
let storageFailed = false;
function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    window.syncProgress?.(state);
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
const trackModules = () => catalog.filter((m) => inTrack(m.id, state.track));
const moduleBy = (id) => catalog.find((m) => m.id === Number(id));
const codeKey = (m, i) => m + "-" + i;
const doneCount = (id) =>
  (lessons[id] || []).filter((_, i) => state.done.includes(codeKey(id, i))).length;
const moduleTotal = () => trackModules().reduce((sum, m) => sum + lessons[m.id].length, 0);
const trackDone = () => trackModules().reduce((sum, m) => sum + doneCount(m.id), 0);
const pages = {
  dashboard: ["Dashboard", "layout-dashboard"],
  progress: ["My progress", "chart-no-axes-column-increasing"],
  reading: ["Reading progress", "book-open"],
  learn: ["Lesson reader", "book-open"],
  overview: ["Learning path", "list-checks"],
  glossary: ["Glossary", "book-marked"],
  workshop: ["Weekly workshop", "pencil-ruler"],
  notes: ["My notebook", "notebook-pen"],
  modules: ["Modules", "library-big"],
  practice: ["Question bank", "layers-3"],
  exam: ["Mock exams", "timer"],
  essay: ["Essay practice", "notebook-pen"],
  cards: ["Flashcards", "cards"],
  study: ["Study notes", "book-open"],
  videos: ["Video lessons", "video"],
  weak: ["Weak areas", "target"],
  bookmarks: ["Bookmarks", "bookmark"],
  references: ["Sources", "book-marked"],
  plan: ["Exam requirements", "clipboard-list"],
  handbook: ["Handbook", "library"],
  log: ["Logbook", "notebook-text"],
  fleet: ["Aircraft types", "plane"],
  resources: ["Resources", "folder-open"],
  uk: ["UK Part-66", "book-marked"],
  refreshers: ["Maintenance refreshers", "wrench"],
  forum: ["Q&A forum", "forum"],
  rankings: ["Rankings", "trophy"],
  results: ["Session history", "history"],
};
const groups = () => [
  ["", ["dashboard", "progress", "bookmarks"]],
  ["Study", ["modules", "study", "videos", "cards", "fleet"]],
  ["Practice", ["practice", "exam", "essay", "weak"]],
  ["Tools", ["log", "resources"]],
  ...(window.accountsAvailable ? [["Community", ["forum", "rankings"]]] : []),
];
const route = () => (location.hash.slice(1) || "dashboard").split("/");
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
  ({
    practice: "Question practice",
    full: "Full-length mock",
    drill: "Timed drill",
    daily: "Daily challenge",
    diagnostic: "Readiness check",
  })[s.mode];
const sessName = (s) => (s.module ? moduleBy(s.module).title : "Mixed modules");
function nav(active) {
  $("#nav").innerHTML = groups()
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
  $("#profile-label").textContent =
    window.currentAccount && state.name === "Student" ? window.currentAccount.username : state.name;
  $("#streak-text").textContent = activity().streak + " day streak";
  $("#track-id").textContent = "EASA " + state.track;
  $("#track-name").textContent = tracks[state.track].name;
  $("#avatar").textContent =
    $("#profile-label")
      .textContent.trim()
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
    total = lessons[m.id].length,
    done = doneCount(m.id);
  const count = questionStats(poolFor(m.id)).authored;
  return `<article class="module-card mod-${m.id}"><a href="#study/${m.id}">
    <div class="module-art art-${(m.id - 1) % 4}"><span class="module-code">M${String(m.id).padStart(2, "0")}</span><img src="assets/module-${m.art || m.id}.webp" alt=""></div>
    <div class="module-body"><h3>${esc(m.title)}</h3><div class="meta">${total} lessons <i>·</i> ${count} questions</div>
    <div class="module-meter">${progressBar(done, total)}<span>${Math.round((done / total) * 100)}%</span></div></div></a>
    <button class="bookmark ${saved ? "saved" : ""}" data-act="bookmark" data-id="${m.id}" aria-pressed="${saved}" aria-label="${saved ? "Remove bookmark for" : "Bookmark"} ${esc(m.title)}">${icon("bookmark")}</button></article>`;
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
      "Browse the guided lessons for " + state.track + " · " + tracks[state.track].name + ".",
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
function bookmarksPage() {
  const list = trackModules().filter((m) => state.bookmarks.includes(m.id));
  return (
    header("Bookmarks", "Saved questions, videos and modules for " + state.track + ".") +
    savedVideoList() +
    savedQuestions() +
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
      "Go deeper with the handbooks, regulations and educational sources used in the course.",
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
    '</div><div class="notice">AeroPrep teaches selected Part-66 knowledge topics. The current regulatory syllabus defines the full scope of each licence track. Use approved maintenance data for work on an actual aircraft.</div>'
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
extendBank(allItems);
const itemKeys = new Map([...allItems].map(([k, v]) => [v, k]));
const opt = (val, label, sel = false) =>
  '<option value="' + esc(val) + '" ' + (sel ? "selected" : "") + ">" + esc(label) + "</option>";
const freshForm = () => ({ module: 0, kind: "full", rating: 0, count: 10, topics: [], filter: "" });
let form = freshForm();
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
    deadline: ["practice", "diagnostic"].includes(mode) ? null : Date.now() + items.length * 75000,
  };
  persist();
  go("session");
}
let pendingSession = null;
function startRequest(mode, module, keys) {
  if (!keys.length) return toast("Choose a different question set.");
  if (state.session) {
    pendingSession = { mode, module, keys };
    modal(
      "Replace active session?",
      "<p>Your active " +
        esc(quizLabel(state.session).toLowerCase()) +
        ' will close and its current answers will be scored. You can revisit the result in Session history.</p><div class="actions"><button class="secondary" data-act="close">Keep studying</button><button class="primary" data-act="replace">Score and replace</button></div>',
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
    original = allItems.get(s.items[i]),
    q = displayed(original),
    practice = ["practice", "diagnostic"].includes(s.mode),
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
    header(quizLabel(s), s.track + " · " + sessName(s), languageSelect()) +
    (translation
      ? '<p class="muted space">' +
        (q === original
          ? "Translating…"
          : "Machine translation · Switch to English to check technical wording.") +
        "</p>"
      : "") +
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
    '</span><div class="row-links">' +
    saveQuestionButton(s.items[i]) +
    '<button class="text-link" data-act="flag">' +
    icon("flag") +
    (s.flags.includes(i) ? "Flagged" : "Flag for review") +
    "</button></div></div><h2>" +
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
        answerSources(original) +
        (window.discussQuestion?.(original) || "") +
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
    (s.deadline && s.score / s.items.length < 0.75
      ? Math.ceil(s.items.length * 0.75) - s.score + " more correct answers needed for 75%."
      : "Use this session to choose topics for further review.") +
    '</p><div class="actions">' +
    (missed.length
      ? '<button class="primary" data-act="retry" data-id="' +
        s.id +
        '">Practice missed questions</button>'
      : "") +
    link("results", "Session history") +
    "</div></div>" +
    missedTopics(assessment([s])) +
    '<div class="panel"><h2>Answer review</h2>' +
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
          (window.discussQuestion?.(q) || "") +
          saveQuestionButton(key) +
          link("study/" + q.module + (q.note ? "/" + q.note : ""), "Review topic", "text-link") +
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
    if (!onSession && ["dashboard", "exam", "practice", "progress", "results"].includes(route()[0]))
      renderPage(false);
    toast("Time is up. Your answers have been scored.");
    return;
  }
  if ($("#clock")) $("#clock").textContent = remaining(s.deadline);
}
const footer = () =>
  "<footer><span>AeroPrep · Independent Part-66 study platform</span>" +
  link("references", "Course sources", "text-link", "external-link") +
  "</footer>";
function renderPage(remember = true) {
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
      ? "learn"
      : ["essay", "examfull", "examdrill"].includes(p)
        ? "exam"
        : p === "session" && state.session?.mode === "practice"
          ? "practice"
          : ["result", "results"].includes(p)
            ? "exam"
            : p === "session"
              ? "exam"
              : "overview";
  nav(
    active === "learn"
      ? "modules"
      : [
            "uk",
            "refreshers",
            "handbook",
            "glossary",
            "notes",
            "workshop",
            "references",
            "plan",
            "overview",
          ].includes(active)
        ? "resources"
        : active,
  );
  document.body.classList.remove("nav-open");
  syncDrawer();
  $("#crumb").textContent = pages[active][0];
  document.title = pages[active][0] + " · AeroPrep";
  let html;
  switch (p) {
    case "dashboard":
      html = dashboardPage();
      break;
    case "study":
      html = studyPage(Number(a), b);
      break;
    case "videos":
      html = videosPage(Number(a || 0), b);
      break;
    case "cards":
      html = deckPage(Number(a));
      break;
    case "weak":
      html = weakPage();
      break;
    case "uk":
      html = ukPage();
      break;
    case "refreshers":
      html = refresherPage();
      break;
    case "resources":
      html = resourcesPage();
      break;
    case "handbook":
      html = handbookPage();
      break;
    case "log":
      html = logPage();
      break;
    case "fleet":
      html = fleetPage(a);
      break;
    case "forum":
    case "rankings":
      html = window.communityPage?.(p) || header("Community", "Connecting to AeroPrep…");
      break;
    case "reading":
      html = progressPage();
      break;
    case "learn": {
      const { id, index } = resumeLesson();
      history.replaceState(null, "", "#" + lessonHref({ id, index }));
      html = modulePage(id, index, remember);
      break;
    }
    case "glossary":
      html = glossaryPage();
      break;
    case "workshop":
      html = window.weeklyWorkshopPage(a);
      break;
    case "notes":
      html = notebookPage();
      break;
    case "overview":
      html = learningPathPage();
      break;
    case "modules":
      html = modulesPage();
      break;
    case "module":
      html = modulePage(Number(a), Number(b) || 0, remember);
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
    case "results":
      html =
        header("Session history", state.track + " · Saved assessment sessions") +
        ('<section class="panel">' +
          (state.history
            .filter((h) => h.track === state.track)
            .reverse()
            .map(
              (h) =>
                '<a class="history-row" href="#result/' +
                h.id +
                '"><span>' +
                esc(quizLabel(h)) +
                " · " +
                esc(sessName(h)) +
                "<small>" +
                dateFormat(h.date) +
                "</small></span><b>" +
                h.score +
                " / " +
                h.items.length +
                "</b></a>",
            )
            .join("") || "<p>No sessions saved on this track.</p>") +
          "</section>");
      break;
    case "progress":
      html = insightsPage();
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
      history.replaceState(null, "", "#exam/" + (form.module || 0));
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
    ...groups()
      .flatMap(([, items]) => items)
      .map((href) => ({
        href,
        title: pages[href][0],
        symbol: pages[href][1],
        sub: "Workspace",
      })),
    ...[
      "uk",
      "refreshers",
      "plan",
      "handbook",
      "glossary",
      "overview",
      "notes",
      "results",
      "workshop",
      "references",
      "learn",
    ].map((href) => ({ href, title: pages[href][0], symbol: pages[href][1], sub: "Resources" })),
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
  if (query.trim()) {
    for (const video of videosFor(0))
      entries.push({
        href: videoRoute(video),
        title: video.title,
        symbol: "video",
        sub: "Video · " + video.topic + " · " + video.channel,
      });
    for (const n of focusNotes.filter((n) => inTrack(n.module, state.track)))
      entries.push({
        href: "study/" + n.module + "/" + n.key,
        title: n.title,
        symbol: "book-open",
        sub: n.topic + " · " + n.clue,
      });
    for (const q of poolFor(0))
      if (!q.kind || q.kind === "authored")
        entries.push({
          href: "study/" + q.module + "/q-" + itemKeys.get(q),
          title: q.prompt,
          symbol: "circle-help",
          sub: modCode(q.module) + " · Question",
        });
  }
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
    '<input id="search-input" class="field" type="search" placeholder="Search lessons, modules and resources..." aria-label="Search workspace"><div class="search-results" id="search-results">' +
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
          "The module list and mock exam lengths follow the selected track. General review content can include material above your required level.",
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
      s.flags.length +
      " flagged · " +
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
        `<form id="profile-form"><label class="form-label" for="profile-name">Display name</label>
        <input class="field" id="profile-name" required maxlength="40" value="${esc(state.name)}">
        <label class="form-label" for="profile-goal">Daily question goal</label><input class="field" type="number" required min="1" max="500" id="profile-goal" value="${state.goal}">
        <div class="actions"><button class="primary">Save profile</button></div></form>` +
          (window.accountPanel?.() || "<p>Progress is saved in this browser.</p>"),
      );
      return;
    case "tracks":
      viewTracks();
      return;
    case "track":
      state.track = el.dataset.track;
      form = freshForm();
      deck = null;
      libraryQuery = "";
      libraryGroup = "All subjects";
      persist();
      dialog.close();
      go("dashboard");
      return;
    case "bookmark": {
      const had = state.bookmarks.includes(id);
      state.bookmarks = had ? state.bookmarks.filter((x) => x !== id) : [...state.bookmarks, id];
      persist();
      renderPage();
      toast(had ? "Bookmark removed" : "Module saved to bookmarks");
      return;
    }
    case "read-next": {
      const key = codeKey(id, i);
      if (!state.done.includes(key)) state.done.push(key);
      const next = neighbourLesson(id, i, 1);
      persist();
      if (next) go(lessonHref(next));
      else go("overview");
      return;
    }
    case "theme": {
      const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(theme);
      try {
        localStorage.setItem("aeroprep.theme", theme);
      } catch {}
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
        pool = mode === "full" ? mockPool(mod) : studyPool(),
        size = Number($("#setup-count").value);
      startRequest(mode, mod, drawQuestions(pool, size));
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
      if ((!["practice", "diagnostic"].includes(s.mode) || !s.checked[s.index]) && [0, 1, 2].includes(i))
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
  if (["next", "prev", "jump"].includes(act)) window.scrollTo(0, 0);
});
document.addEventListener("input", (e) => {
  if (e.target.id === "module-search") {
    libraryQuery = e.target.value;
    $("#module-cards").innerHTML = libraryCards();
  }
  if (e.target.id === "search-input") $("#search-results").innerHTML = searchResults(e.target.value);
  if (e.target.id === "glossary-query") updateGlossary();
  if (e.target.id === "lesson-note") {
    const key = e.target.dataset.key;
    if (e.target.value.trim()) state.notes[key] = e.target.value;
    else delete state.notes[key];
    persist();
    $("#note-status").textContent = storageFailed ? "Held in this tab" : "Saved in this browser";
  }
});
document.addEventListener("change", (e) => {
  switch (e.target.id) {
    case "glossary-module":
      updateGlossary();
      break;
    case "library-group":
      libraryGroup = e.target.value;
      $("#module-cards").innerHTML = libraryCards();
      break;
    case "setup-filter":
      form.filter = e.target.value;
      renderPage();
      break;
    case "setup-rating":
      form.rating = Number(e.target.value);
      renderPage();
      break;
    case "setup-kind":
      form.kind = e.target.value;
      renderPage();
      break;
    case "setup-module":
      form.module = Number(e.target.value);
      form.topics = [];
      form.filter = "";
      form.rating = 0;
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
    state.goal = Number($("#profile-goal").value);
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
  cancelNarration();
  deck = null;
  form = freshForm();
  renderPage();
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
  tick();
});
window.addEventListener("storage", (e) => {
  if (e.key === "aeroprep.theme" && e.newValue) applyTheme(e.newValue);
  if (e.key === storageKey && e.newValue) {
    try {
      state = { ...structuredClone(sharedKeys), ...JSON.parse(e.newValue) };
      if (document.activeElement?.id !== "lesson-note") renderPage(false);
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
window.addEventListener("accountchange", () => {
  deck = null;
  renderPage(false);
});
applyTheme(document.documentElement.dataset.theme);
paintIcons();
renderPage();
tick();
setInterval(tick, 500);
