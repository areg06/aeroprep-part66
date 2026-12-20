"use strict";

function buildCourseLessons() {
  const original = { ...window.STUDY_A, ...window.STUDY_B, ...window.STUDY_C };
  const guides = { ...window.TEACH_FOUNDATIONS, ...window.TEACH_AIRCRAFT };
  const additions = { ...window.MORE_FOUNDATIONS, ...window.MORE_AIRCRAFT };
  return Object.fromEntries(
    Object.entries(original).map(([id, list]) => {
      const chapters = list.map((lesson, index) => {
        const guide = guides[id][index];
        return { ...lesson, ...guide, sources: [...lesson.sources, ...(guide.sources || [])] };
      });
      return [id, [...chapters, ...additions[id]]];
    }),
  );
}

const courseStages = [
  {
    name: "Foundations",
    title: "Engineering foundations",
    summary: "Build from measurements and physical laws to airflow, circuits and instruments.",
    modules: [1, 2, 8, 3, 4, 5],
    icon: "compass",
  },
  {
    name: "Maintenance",
    title: "Maintenance principles",
    summary:
      "Connect materials and hardware with technical records, human performance and airworthiness.",
    modules: [6, 7, 9, 10],
    icon: "wrench",
  },
  {
    name: "Aircraft systems",
    title: "Airframes and powerplants",
    summary:
      "Follow the systems that carry loads, transmit power and produce thrust in your aircraft category.",
    modules: [11, 12, 13, 14, 15, 16, 17, 18],
    icon: "plane",
  },
];
const stageModules = (stage) =>
  stage.modules.map((id) => trackModules().find((m) => m.id === id)).filter(Boolean);
const lessonHref = ({ id, index }) => "module/" + id + "/" + index;
function readingOrder() {
  return courseStages.flatMap((stage) =>
    stageModules(stage).flatMap((m) => lessons[m.id].map((_, index) => ({ id: m.id, index }))),
  );
}
function resumeLesson() {
  const order = readingOrder(),
    saved = state.reading[state.track];
  return (
    order.find((p) => saved && p.id === saved.id && p.index === saved.index) ||
    order.find((p) => !state.done.includes(codeKey(p.id, p.index))) ||
    order[0]
  );
}
function neighbourLesson(id, index, direction) {
  const order = readingOrder();
  const position = order.findIndex((p) => p.id === id && p.index === index);
  return order[position + direction];
}
function rememberLesson(id, index) {
  const saved = state.reading[state.track];
  if (saved?.id === id && saved.index === index) return;
  state.reading[state.track] = { id, index };
  persist();
}
function applyTheme(theme) {
  const dark = theme !== "light";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  const button = $("#theme-button"),
    label = dark ? "Use light reading theme" : "Use dark reading theme";
  button.setAttribute("aria-label", label);
  button.title = label;
  button.innerHTML = dark
    ? '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>'
    : '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/></svg>';
  document.querySelector('meta[name="theme-color"]').content = dark ? "#10171f" : "#f7f8fb";
}
function progressBar(complete, total) {
  return (
    '<div class="bar" aria-hidden="true"><span style="width:' +
    Math.round((complete * 100) / total) +
    '%"></span></div>'
  );
}
function moduleOutline(m, index) {
  const chapters = lessons[m.id],
    complete = doneCount(m.id),
    saved = state.bookmarks.includes(m.id);
  return (
    '<aside class="course-outline"><details class="outline-list" open><summary><span class="eyebrow">MODULE OUTLINE</span><strong>' +
    esc(m.title) +
    "</strong></summary>" +
    '<div class="outline-progress"><span>' +
    complete +
    " of " +
    chapters.length +
    " lessons read</span>" +
    progressBar(complete, chapters.length) +
    "</div>" +
    chapters
      .map(
        (l, i) =>
          '<a href="#' +
          lessonHref({ id: m.id, index: i }) +
          '" class="chapter-link ' +
          (index === i ? "selected" : "") +
          '" ' +
          (index === i ? 'aria-current="page"' : "") +
          '><span class="chapter-number">' +
          (state.done.includes(codeKey(m.id, i)) ? icon("check") : String(i + 1).padStart(2, "0")) +
          "</span><span>" +
          esc(l.title) +
          "</span></a>",
      )
      .join("") +
    '</details><button class="save-module" data-act="bookmark" data-id="' +
    m.id +
    '" aria-pressed="' +
    saved +
    '">' +
    icon("bookmark") +
    (saved ? "Saved to bookmarks" : "Save this module") +
    "</button></aside>"
  );
}
function workedExample(l) {
  return (
    '<section class="worked-example"><div class="eyebrow">WORKED EXAMPLE</div><h3>' +
    esc(l.exampleTitle) +
    "</h3><ol>" +
    l.steps
      .map((s) => "<li><strong>" + esc(s.label) + "</strong><p>" + esc(s.text) + "</p></li>")
      .join("") +
    "</ol></section>"
  );
}
function lessonTerms(id, i) {
  const terms = window.GLOSSARY.filter((t) => t.module === id && t.lesson === i);
  return terms.length
    ? '<section class="terms-in-reading"><h3>Terms in this lesson</h3>' +
        terms
          .map(
            (t) =>
              "<details><summary>" +
              esc(t.term) +
              "</summary><p>" +
              esc(t.definition) +
              "</p></details>",
          )
          .join("") +
        "</section>"
    : "";
}
function modulePage(id, idx, remember = true) {
  const m = trackModules().find((m) => m.id === id);
  if (!m) return missing();
  const all = lessons[id],
    index = Number.isInteger(idx) && idx >= 0 && idx < all.length ? idx : 0;
  const l = all[index],
    key = codeKey(id, index),
    done = state.done.includes(key);
  if (remember) rememberLesson(id, index);
  const previous = neighbourLesson(id, index, -1),
    next = neighbourLesson(id, index, 1);
  const refs = [...new Map(l.sources.map((s) => [s.url, s])).values()];
  const figure = window.conceptFigure(id, index);
  document.title = l.title + " · AeroPrep";
  return (
    '<div class="reader-heading"><div class="reader-intro"><div class="reader-meta"><a href="#overview">' +
    esc(state.track) +
    ' learning path</a><span>/</span><a href="#modules">' +
    modCode(id) +
    " · " +
    esc(m.title) +
    "</a></div><h1>" +
    esc(l.title) +
    "</h1><p>" +
    esc(l.goal) +
    '</p><div class="reader-index">' +
    icon("book-open") +
    "Lesson " +
    (index + 1) +
    " of " +
    all.length +
    "<span>·</span>Part-66 " +
    esc(l.topic) +
    '</div></div><div class="chapter-art" aria-hidden="true" style="background-image:url(assets/module-' +
    (m.art || id) +
    '.webp)"></div></div>' +
    '<div class="course-layout"><article class="course-article"><div class="lesson-prose"><h2>The principle</h2>' +
    l.body.map((p) => "<p>" + esc(p) + "</p>").join("") +
    "</div>" +
    lessonTools(id, index) +
    figure +
    workedExample(l) +
    '<aside class="takeaway">' +
    icon("lightbulb") +
    "<div><h3>Remember this</h3><p>" +
    esc(l.takeaway) +
    "</p></div></aside>" +
    lessonTerms(id, index) +
    relatedNotes(id, index) +
    '<details class="lesson-sources"><summary>' +
    icon("book-marked") +
    "Source reading</summary>" +
    refs
      .map(
        (s) =>
          '<a href="' +
          esc(s.url) +
          '" target="_blank" rel="noopener">' +
          esc(s.title) +
          " " +
          icon("external-link") +
          "</a>",
      )
      .join("") +
    "</details>" +
    '<details class="lesson-sources"><summary>' +
    icon("notebook-pen") +
    "Personal notes" +
    (state.notes[key] ? " · saved" : "") +
    '</summary><label for="lesson-note">Notes on this lesson</label><textarea id="lesson-note" data-key="' +
    key +
    '" rows="4" placeholder="Write a useful connection or detail…">' +
    esc(state.notes[key] || "") +
    '</textarea><small id="note-status" role="status">Saved in this browser</small></details>' +
    '<div class="reader-next"><div class="eyebrow">' +
    (next ? "NEXT IN YOUR PATH" : "END OF YOUR PATH") +
    "</div><h3>" +
    esc(next ? lessons[next.id][next.index].title : "Return to your learning path") +
    '</h3><div class="actions"><button class="primary" data-act="read-next" data-id="' +
    id +
    '" data-index="' +
    index +
    '">' +
    (done
      ? next
        ? "Continue reading"
        : "View learning path"
      : next
        ? "Mark read & continue"
        : "Mark read & finish") +
    " " +
    icon("arrow-right") +
    "</button>" +
    (previous ? link(lessonHref(previous), "Previous lesson", "text-link", "") : "") +
    "</div></div></article>" +
    '<div class="reader-aside">' +
    moduleOutline(m, index) +
    '<div class="reading-status"><button class="text-link" data-act="complete" data-id="' +
    id +
    '" data-index="' +
    index +
    '">' +
    icon(done ? "check-check" : "check") +
    (done ? "Mark as unread" : "Mark this lesson as read") +
    "</button></div></div></div>"
  );
}
function learningPathPage() {
  const resume = resumeLesson(),
    l = lessons[resume.id][resume.index];
  return (
    header(
      "Your learning path",
      state.track + " · " + tracks[state.track].name + " · " + moduleTotal() + " guided lessons",
    ) +
    '<section class="hero path-hero"><div class="hero-content"><div class="hero-tag">' +
    icon("book-open") +
    (state.reading[state.track] ? "Continue reading" : "Start here") +
    '</div><div class="hero-kicker">' +
    modCode(resume.id) +
    " · " +
    esc(moduleBy(resume.id).title) +
    "</div><h2>" +
    esc(l.title) +
    '</h2><p class="hero-desc">' +
    esc(l.goal) +
    "</p>" +
    link(lessonHref(resume), "Open lesson", "hero-btn") +
    "</div></section>" +
    courseStages
      .map(
        (stage, i) =>
          '<section class="path-stage"><div class="stage-heading">' +
          box(stage.icon, ["purple", "mint", "orange"][i]) +
          "<div><h2>" +
          esc(stage.title) +
          "</h2><p>" +
          esc(stage.summary) +
          '</p></div></div><div class="cards">' +
          stageModules(stage).map(card).join("") +
          "</div></section>",
      )
      .join("")
  );
}
function progressPage() {
  const list = trackModules(),
    resume = resumeLesson();
  return (
    header(
      "Reading progress",
      "Your completed lessons and current place in the " + state.track + " course.",
    ) +
    '<div class="stat-strip">' +
    stat("check-check", trackDone(), "Lessons read") +
    stat("book-open", moduleTotal() - trackDone(), "Lessons remaining") +
    stat(
      "library-big",
      list.filter((m) => doneCount(m.id) === lessons[m.id].length).length,
      "Modules finished",
    ) +
    stat("notebook-pen", courseNotes().length, "Lesson notes") +
    "</div>" +
    '<section class="panel"><div class="section-title"><h2>Your modules</h2>' +
    link(lessonHref(resume), "Continue reading", "text-link") +
    "</div>" +
    courseStages
      .flatMap((stage) => stageModules(stage))
      .map((m) => {
        const index = Math.max(
          0,
          lessons[m.id].findIndex((_, i) => !state.done.includes(codeKey(m.id, i))),
        );
        return (
          '<a href="#' +
          lessonHref({ id: m.id, index }) +
          '" class="module-progress"><span>' +
          esc(m.title) +
          "</span>" +
          progressBar(doneCount(m.id), lessons[m.id].length) +
          '<span class="meta">' +
          doneCount(m.id) +
          " / " +
          lessons[m.id].length +
          " read</span></a>"
        );
      })
      .join("") +
    "</section>"
  );
}
function courseNotes() {
  return readingOrder().filter((p) => state.notes[codeKey(p.id, p.index)]?.trim());
}
function notebookPage() {
  const notes = courseNotes();
  return (
    header("My notebook", "Your own notes, linked to the lessons where you wrote them.") +
    (notes.length
      ? '<div class="ref-list">' +
        notes
          .map(
            (p) =>
              '<a class="reference-card note-card" href="#' +
              lessonHref(p) +
              '"><span class="eyebrow">' +
              modCode(p.id) +
              " · " +
              esc(moduleBy(p.id).title) +
              "</span><h2>" +
              esc(lessons[p.id][p.index].title) +
              "</h2><p>" +
              esc(state.notes[codeKey(p.id, p.index)]) +
              '</p><span class="text-link">Open lesson ' +
              icon("arrow-right") +
              "</span></a>",
          )
          .join("") +
        "</div>"
      : empty(
          "Your notebook starts inside a lesson",
          "Open Personal notes in the reader to save a connection, a definition or a useful example.",
          "learn",
          "Open lesson reader",
          "notebook-pen",
        ))
  );
}
function glossaryEntries(query = "", module = "") {
  const available = new Set(trackModules().map((m) => m.id)),
    search = query.trim().toLowerCase();
  const matched = window.GLOSSARY.filter(
    (t) =>
      available.has(t.module) &&
      (!module || t.module === Number(module)) &&
      [t.term, t.definition, t.example].join(" ").toLowerCase().includes(search),
  ).sort((a, b) => a.term.localeCompare(b.term));
  return matched.length
    ? matched
        .map(
          (t) =>
            '<article class="reference-card glossary-entry"><div class="eyebrow">' +
            modCode(t.module) +
            " · " +
            esc(moduleBy(t.module).title) +
            "</div><h2>" +
            esc(t.term) +
            "</h2><p>" +
            esc(t.definition) +
            '</p><div class="glossary-example"><strong>In context</strong><p>' +
            esc(t.example) +
            "</p></div>" +
            link(lessonHref({ id: t.module, index: t.lesson }), "Read related lesson", "text-link") +
            "</article>",
        )
        .join("")
    : '<p class="muted">No terms match this search.</p>';
}
function updateGlossary() {
  $("#glossary-list").innerHTML = glossaryEntries(
    $("#glossary-query").value,
    $("#glossary-module").value,
  );
}
function glossaryPage() {
  return (
    header(
      "Concept glossary",
      "Explore technical terms in plain language, then read how each one works in context.",
    ) +
    '<div class="toolbar"><input class="field" aria-label="Find a term" id="glossary-query" type="search" placeholder="Find a term…"><select id="glossary-module" aria-label="Filter glossary by module"><option value="">All modules</option>' +
    trackModules()
      .map((m) => '<option value="' + m.id + '">' + modCode(m.id) + " · " + esc(m.title) + "</option>")
      .join("") +
    '</select></div><div class="ref-list" id="glossary-list">' +
    glossaryEntries() +
    "</div>"
  );
}
