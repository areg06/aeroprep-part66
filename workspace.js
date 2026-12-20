"use strict";
function dashboardPage() {
  const { days, today } = activity(),
    goal = state.goal,
    mods = trackModules();
  const stats = questionStats(poolFor(0));
  const played = state.history.find(
    (s) => s.mode === "daily" && s.track === state.track && localDay(s.date) === localDay(),
  );
  const resume = resumeLesson();
  const quick = [
    [
      "practice",
      "layers-3",
      "blue",
      "Question bank",
      poolFor(0).length.toLocaleString("en") + " incl. variants",
    ],
    ["study", "book-open", "mint", "Study notes", notesFor(0).length + " topics"],
    ["cards", "cards", "purple", "Flashcards", notesFor(0).length + " cards"],
    ["essay", "notebook-pen", "orange", "Essay practice", essaySets.length + " exercises"],
  ];
  const first = -(new Date().getDay() + 6) % 7;
  return `<section class="sky">
    <button class="licence" data-act="tracks">${icon("plane")} EASA ${esc(state.track)}<i></i>${esc(tracks[state.track].name)} ${icon("chevron-down")}</button>
    <h1>Part-66 exam prep</h1>
    <p>${mods.length} modules · ${moduleTotal()} lessons · ${stats.authored.toLocaleString("en")} original questions</p>
    <div class="actions">${state.session ? link("session", "Resume session", "primary", "play") : link("practice", "Start practice", "primary", "play")}${link("exam", "Mock exam", "secondary", "timer")}</div>
  </section>
  <div class="quick-links">${quick.map(([page, symbol, color, title, sub]) => `<a href="#${page}">${box(symbol, color)}<div><strong>${title}</strong><small>${sub}</small></div>${icon("chevron-right")}</a>`).join("")}</div>
  <div class="home-body"><section>${section("Your modules", "", link("modules", "View all " + mods.length, "text-link"))}
    <div class="cards home-cards">${mods.slice(0, 6).map(card).join("")}</div>
    <div class="actions">${link("overview", "Learning path", "secondary", "list-checks")}${link("videos", "Video lessons", "secondary", "video")}${link("plan", "Exam requirements", "secondary", "clipboard-list")}</div>
  </section><aside class="dash-side">
    <section class="panel daily-panel"><div class="section-title"><h2>Daily goal</h2><button class="icon-button" data-act="profile" aria-label="Edit daily goal">${icon("settings-2")}</button></div>
    <div class="goal-summary"><div class="goal-circle" style="--amount:${Math.min(100, (100 * today) / goal)}%">${icon("target")}</div>
    <div><strong>${today} <span>/ ${goal}</span></strong><p>Questions answered</p></div></div>
    <div class="week-days">${["M", "T", "W", "T", "F", "S", "S"]
      .map((d, i) => {
        const day = dayAt(first + i);
        return `<span class="${day === localDay() ? "now" : ""}" title="${day} · ${days[day] || 0} answered">${d}<b class="${days[day] ? "played" : ""}">${days[day] ? icon("check") : ""}</b></span>`;
      })
      .join("")}</div>
    <div class="goal-more">${link("progress", "View progress", "text-link")}</div></section>
    <section class="challenge"><h3>${icon("trophy")} Daily challenge</h3><p>${played ? "Today’s score · " + played.score + " / " + played.items.length : "10 mixed questions against the clock."}</p>
    ${played ? link("result/" + played.id, "Review answers", "text-link") : state.session?.mode === "daily" ? link("session", "Resume challenge", "text-link") : `<button class="text-link" data-action="daily">Start challenge ${icon("arrow-right")}</button>`}</section>
    ${dashboardReview()}
    <a class="panel continue" href="#${lessonHref(resume)}"><small>${state.reading[state.track] ? "Continue reading" : "First lesson"} · ${modCode(resume.id)}</small><h3>${esc(lessons[resume.id][resume.index].title)}</h3><span class="text-link">Open lesson ${icon("arrow-right")}</span></a>
  </aside></div>`;
}

function notesFor(id) {
  return focusNotes.filter((n) => inTrack(n.module, state.track) && (!id || n.module === id));
}
const selectedModule = (id) => trackModules().find((m) => m.id === Number(id));
function moduleSelect(id, all = true) {
  return `<select aria-label="Choose module" id="module-select">${moduleOptions(id, all)}</select>`;
}
function lessonTools(id, index) {
  return `<div class="actions lesson-tools">${link("study/" + id, "Study notes", "secondary", "book-open")}${link("videos/" + id, "Video lessons", "secondary", "video")}${link("practice/" + id, "Practise module", "secondary", "layers-3")}${listenButton()}${printButton()}</div>`;
}
function relatedNotes(id, index) {
  const topic = topicOf(lessons[id][index]);
  const list = notesFor(id).filter((n) => topicOf(n) === topic);
  return list.length
    ? `<section class="terms-in-reading"><h3>Review this topic</h3>${list.map((n) => `<div class="data-row">${link("study/" + id + "/" + n.key, n.title, "text-link")}</div>`).join("")}</section>`
    : "";
}
function listenButton() {
  return "speechSynthesis" in window
    ? `<button class="secondary" data-action="listen">${icon("volume")} Listen</button>`
    : "";
}
function printButton() {
  return `<button class="secondary" data-action="print">${icon("print")} Print / PDF</button>`;
}
function cancelNarration() {
  if (window.speechSynthesis?.speaking || window.speechSynthesis?.pending)
    window.speechSynthesis.cancel();
}
function noteContent(n) {
  return `<div class="note-copy"><p>${esc(n.clue)}</p><p>${esc(n.explanation)}</p></div>
  <div class="row-links">${link("study/" + n.module + "/" + n.key, "Open note", "text-link", "")}<button data-action="topic" data-id="${n.module}" data-topic="${esc(topicOf(n))}" class="text-link">Practise ${esc(topicOf(n))} ${icon("arrow-right")}</button></div>`;
}
function studyPage(id, key) {
  const m = selectedModule(id);
  if (id && !m) return missing();
  if (m && key) {
    const n = noteIndex.get(key),
      q = allItems.get(n?.key || key.slice(2));
    if (!q || q.module !== id || !poolFor(id).includes(q)) return missing();
    const list = notesFor(id),
      i = list.indexOf(n);
    return (
      header(
        n ? n.title : "Question review",
        modCode(id) + " · " + m.title,
        link("study/" + id, "Module overview", "secondary", "book-open"),
      ) +
      `<section class="panel single-note"><div class="note-copy">${n ? `<div class="eyebrow">Part-66 ${esc(n.topic)}</div><p>${esc(n.clue)}</p><p>${esc(n.explanation)}</p>` : ""}
      <h2>${esc(q.prompt)}</h2><ol type="A">${q.options.map((o) => "<li>" + esc(o) + "</li>").join("")}</ol></div>
      <details class="answer-detail"><summary>Show answer</summary><b>${esc(q.options[q.answer])}</b><p>${esc(q.explanation)}</p></details>
      ${answerSources(q)}
      <div class="actions"><button class="primary" data-action="topic" data-id="${id}" data-topic="${esc(topicOf(q))}">Practise topic ${icon("play")}</button>${saveQuestionButton(itemKeys.get(q))}${n ? `<button class="secondary" data-slide="start" data-id="${id}" data-key="${n.key}">Study slides</button>` : ""}${listenButton()}${printButton()}</div></section>
      <div class="actions between">${i > 0 ? link("study/" + id + "/" + list[i - 1].key, "Previous note", "secondary", "chevron-left") : ""}${i >= 0 && i < list.length - 1 ? link("study/" + id + "/" + list[i + 1].key, "Next note") : ""}</div>`
    );
  }
  const list = notesFor(id);
  const intro = header(
    m ? m.title : "Study notes",
    (m ? modCode(id) : state.track) +
      " · " +
      list.length +
      " topic notes · " +
      (m ? lessons[id].length : moduleTotal()) +
      " guided lessons",
    moduleSelect(id),
  );
  return (
    intro +
    (m
      ? `<div class="actions module-actions">${link("practice/" + id, "Practise module", "primary", "play")}${paperLength(id, state.track) ? link("examfull/" + id, "Mock exam", "secondary", "timer") : link("examdrill/" + id, "Timed drill", "secondary", "timer")}${link("cards/" + id, "Flashcards", "secondary", "cards")}${link("videos/" + id, "Video lessons", "secondary", "video")}<button class="secondary" data-slide="start" data-id="${id}">${icon("play")} Study slides</button><button class="secondary" data-slide="print" data-id="${id}">${icon("print")} Question PDF</button>${printButton()}</div>
    <section class="panel"><h2>Guided lessons</h2>${lessons[id].map((l, i) => `<a class="data-row" href="#module/${id}/${i}"><div><small>Lesson ${i + 1} · ${esc(l.topic)}</small><b>${esc(l.title)}</b></div>${icon(state.done.includes(codeKey(id, i)) ? "circle-check" : "chevron-right")}</a>`).join("")}</section>`
      : `<div class="actions module-actions">${link("learn", "Open lesson reader", "primary", "book-open")}${link("videos", "Video lessons", "secondary", "video")}${link("overview", "Learning path")}${link("notes", "My notebook")}${printButton()}</div>`) +
    `<div class="toolbar"><input type="search" class="field" id="note-query" aria-label="Search study notes" placeholder="Search study notes…"></div>
    <div class="panel note-list">${list.map((n) => `<details><summary><span>${esc(n.topic)}</span>${esc(n.title)}</summary>${noteContent(n)}</details>`).join("")}<p class="no-notes muted" hidden>No notes match this search.</p></div>`
  );
}
function saveQuestionButton(key) {
  const saved = state.saved.includes(key);
  return `<button class="text-link" data-action="save" data-key="${esc(key)}" aria-pressed="${saved}">${icon("bookmark")}${saved ? "Saved" : "Save"}</button>`;
}
function savedQuestions() {
  const keys = state.saved.filter(
    (k) => allItems.has(k) && inTrack(allItems.get(k).module, state.track),
  );
  return !keys.length
    ? ""
    : `<section class="panel saved-list"><div class="section-title"><h2>Saved questions</h2><button data-action="practise-saved" class="primary">Practise saved</button></div>${keys
        .map((k) => {
          const q = allItems.get(k);
          return `<div class="data-row"><a href="#study/${q.module}/q-${esc(k)}">${esc(q.prompt)}</a>${saveQuestionButton(k)}</div>`;
        })
        .join("")}</section>`;
}

let deck = null;
function deckPage(id = 0) {
  if (id && !selectedModule(id)) return missing();
  const list = notesFor(id),
    due = list.filter((n) => !state.cards[n.key] || state.cards[n.key].due <= Date.now());
  const title = header(
    "Flashcards",
    "Recall a concept, flip the card, then schedule your next review.",
    moduleSelect(id),
  );
  if (!deck || deck.id !== id)
    return (
      title +
      `<div class="panel flash-hub">${box("cards", "purple")}<h2>${id ? esc(moduleBy(id).title) : "All " + esc(state.track) + " modules"}</h2>
  <p class="muted">${due.length} new or due · ${list.length} cards in this deck</p><div class="actions"><button data-action="deck" class="primary" ${due.length ? "" : "disabled"}>Review up to 20</button><button data-action="deck-all" class="secondary">Shuffle all</button></div></div>`
    );
  const n = deck.items[deck.index];
  if (!n)
    return (
      title +
      `<section class="panel flash-hub">${box("check-check", "mint")}<h2>Deck complete</h2><p>${deck.index} cards reviewed. Your next reviews are scheduled.</p><button class="primary" data-action="end-deck">Back to decks</button></section>`
    );
  return (
    title +
    `<div class="deck-wrap"><div class="section-title"><span>${modCode(n.module)} · ${esc(n.topic)} · Card ${deck.index + 1} / ${deck.items.length}</span><button class="text-link" data-action="end-deck">End review</button></div>
    <button class="panel flash-face" data-action="flip"><small>${deck.flipped ? "Answer" : "What term does this describe?"}</small>
      <strong>${esc(deck.flipped ? n.title : n.clue)}</strong>${deck.flipped ? `<p>${esc(n.explanation)}</p>` : ""}<span class="text-link">${icon("rotate-ccw")} Flip card</span></button>
    ${deck.flipped ? `<div class="actions"><button class="secondary" data-action="again">Again in 10 min</button><button class="primary" data-action="known">Got it · ${cardInterval(n.key)} day${cardInterval(n.key) > 1 ? "s" : ""}</button></div>` : ""}</div>`
  );
}
const cardInterval = (k) => [1, 3, 7, 14, 30][Math.min(4, state.cards[k]?.stage || 0)];

function resourcesPage() {
  const entries = [
    ["refreshers", "Human factors, wiring, fuel tank safety and information security."],
    ["uk", "UK CAA guidance and a separate Module 10 knowledge check."],
    ["overview", "Follow a guided course for your licence."],
    ["learn", "Return to your last lesson."],
    ["videos", "Watch video lessons and practise the matching syllabus topics."],
    ["handbook", "Find an FAA handbook chapter or review licence types."],
    ["plan", "Check each module’s exam length and timing."],
    ["glossary", "Look up definitions and worked examples."],
    ["workshop", "Try this week’s engineering problem."],
    ["notes", "Find your annotations from the lesson reader."],
    ["results", "Review submitted sessions and explanations."],
    ["references", "Read the sources behind AeroPrep."],
  ];
  return (
    header("Resources", "Study guides, personal notes and further reading.") +
    `<div class="ref-list">${entries.map(([p, d]) => `<a href="#${p}" class="reference-card">${box(pages[p][1], "blue")}<h2>${pages[p][0]}</h2><p>${d}</p></a>`).join("")}</div>`
  );
}
function handbookPage() {
  return (
    header(
      "Handbook",
      "Compare study tracks and open a technical handbook at the relevant chapter.",
      printButton(),
    ) +
    `<div class="panel"><h2>Part-66 study tracks</h2><p class="muted space">Select your licence to see the modules and exam lengths for your route. Confirm the detailed knowledge levels, experience requirements and privileges with your licensing authority.</p>
    ${Object.entries(tracks)
      .map(
        ([id, t]) =>
          `<button class="track-option ${id === state.track ? "chosen" : ""}" data-act="track" data-track="${id}"><b>${id}</b>${esc(t.name)} · ${catalog.filter((m) => inTrack(m.id, id)).length} modules</button>`,
      )
      .join("")}
    <div class="actions">${link("plan", "Exam requirements")}${link("references", "Licensing sources")}</div></div>
    <h2 class="space">FAA maintenance handbooks</h2><p class="muted space">These US technical references open as large PDFs in a new tab. Use EASA sources for European licensing.</p>
    <div class="book-grid">${HANDBOOKS.map((book) => `<section class="panel"><h2>${book.title}</h2>${book.chapters.map((c) => `<a class="data-row" href="${esc(c.url)}" target="_blank" rel="noopener"><span>${c.number}. ${esc(c.title)}</span>${icon("external-link")}</a>`).join("")}</section>`).join("")}</div>`
  );
}

function logPage() {
  return (
    header(
      "Logbook",
      "Keep a personal record of practical experience. Official evidence requires your organisation’s approval.",
      '<button class="primary" data-action="log-entry">' + icon("plus") + " Add entry</button>",
    ) +
    `<div class="panel"><div class="section-title"><h2>${state.log.length} entries · ${Number(state.log.reduce((a, b) => a + b.hours, 0).toFixed(2))} h</h2>
    ${state.log.length ? '<button class="text-link" data-action="export-log">' + icon("download") + " Export CSV</button>" : ""}</div>
    ${
      state.log.length
        ? state.log
            .slice()
            .sort((a, b) => b.date.localeCompare(a.date))
            .map(
              (l) =>
                `<div class="data-row log-entry"><div><small>${esc(l.date)} · ${l.hours} h · ${esc(l.ref)}</small><b>${esc(l.type)}</b><p>${esc(l.task)}</p></div><div class="row-links"><button aria-label="Edit log entry" data-action="log-entry" data-key="${esc(l.id)}">${icon("edit")}</button><button aria-label="Delete log entry" data-action="delete-log" data-key="${esc(l.id)}">${icon("trash")}</button></div></div>`,
            )
            .join("")
        : '<p class="muted">Record an aircraft type, task reference, work summary and hours to get started.</p>'
    }</div>`
  );
}
function logEditor(key) {
  const l = state.log.find((l) => l.id === key);
  modal(
    l ? "Edit log entry" : "Add log entry",
    `<form id="entry-form" class="setup" data-key="${esc(l?.id || "")}"><label>Date<input class="field" type="date" required name="date" max="${localDay()}" value="${l?.date || localDay()}"></label>
    <label>Aircraft type<input class="field" name="type" required maxlength="100" value="${esc(l?.type)}"></label>
    <label>Task reference<input class="field" name="ref" maxlength="100" value="${esc(l?.ref)}"></label>
    <label>Work summary<textarea class="field" name="task" required maxlength="2500">${esc(l?.task)}</textarea></label>
    <label>Hours<input class="field" name="hours" type="number" min="0.01" step="0.01" max="24" required value="${l?.hours ?? 1}"></label>
    <div class="actions"><button class="primary">Save entry</button></div></form>`,
  );
}
function exportLog() {
  const data = [
    ["Date", "Aircraft type", "Task reference", "Work summary", "Hours"],
    ...state.log.map((l) => [l.date, l.type, l.ref, l.task, l.hours]),
  ];
  const safe = (x) => '"' + (/^[\s]*[=+@\-]/.test(x) ? "'" : "") + String(x).replaceAll('"', '""') + '"';
  const a = document.createElement("a");
  a.download = "aeroprep-logbook.csv";
  a.href = URL.createObjectURL(
    new Blob(["\ufeff" + data.map((row) => row.map(safe).join(",")).join("\r\n")], { type: "text/csv" }),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const { action, key, topic } = el.dataset,
    id = Number(el.dataset.id);
  const module = Number(route()[1]) || 0;
  switch (action) {
    case "save":
      state.saved = state.saved.includes(key)
        ? state.saved.filter((k) => k !== key)
        : [...state.saved, key];
      persist();
      if (route()[0] === "bookmarks") renderPage();
      else el.outerHTML = saveQuestionButton(key);
      return;
    case "practise-saved":
      return startRequest(
        "practice",
        0,
        state.saved.filter((k) => allItems.has(k) && inTrack(allItems.get(k).module, state.track)),
      );
    case "topic":
      return startRequest(
        "practice",
        id,
        drawQuestions(
          poolFor(id).filter((q) => topicOf(q) === topic),
          10,
        ),
      );
    case "mistakes":
      return startRequest("practice", 0, shuffle(assessment().misses).slice(0, 30));
    case "diagnostic":
      return startRequest(
        "diagnostic",
        0,
        trackModules().flatMap((m) => drawQuestions(poolFor(m.id), 1)),
      );
    case "daily":
      return startRequest("daily", 0, drawQuestions(poolFor(0), 10));
    case "deck":
    case "deck-all": {
      let list = shuffle(notesFor(module));
      if (action === "deck")
        list = list
          .filter((n) => !state.cards[n.key] || state.cards[n.key].due <= Date.now())
          .slice(0, 20);
      deck = { id: module, index: 0, flipped: false, items: list };
      break;
    }
    case "end-deck":
      deck = null;
      break;
    case "flip":
      deck.flipped = !deck.flipped;
      break;
    case "known":
    case "again": {
      const k = deck.items[deck.index].key,
        good = action === "known";
      state.cards[k] = {
        stage: good ? Math.min(5, 1 + (state.cards[k]?.stage || 0)) : 0,
        due: Date.now() + (good ? 86400000 * cardInterval(k) : 600000),
      };
      deck.index++;
      deck.flipped = false;
      persist();
      break;
    }
    case "listen": {
      const playing = window.speechSynthesis.speaking || window.speechSynthesis.pending;
      cancelNarration();
      if (playing) {
        el.innerHTML = icon("volume") + " Listen";
        return;
      }
      const text = [
        ...document.querySelectorAll(".lesson-prose,.worked-example,.takeaway,.single-note .note-copy"),
      ]
        .map((p) => p.innerText)
        .join("\n");
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-GB";
      el.innerHTML = icon("volume") + " Stop";
      utterance.onend = () => (el.innerHTML = icon("volume") + " Listen");
      utterance.onerror = (ev) => {
        utterance.onend();
        if (!["canceled", "interrupted"].includes(ev.error))
          toast("No speech voice available on this device.");
      };
      window.speechSynthesis.speak(utterance);
      return;
    }
    case "print": {
      const closed = [...main.querySelectorAll("details:not([open]):not([hidden])")];
      closed.forEach((d) => (d.open = true));
      window.addEventListener("afterprint", () => closed.forEach((d) => (d.open = false)), {
        once: true,
      });
      window.print();
      return;
    }
    case "log-entry":
      return logEditor(key);
    case "export-log":
      return exportLog();
    case "delete-log":
      return modal(
        "Delete entry?",
        `<p>This removes the entry from your personal logbook.</p><div class="actions"><button data-act="close" class="secondary">Cancel</button><button class="primary" data-action="confirm-delete" data-key="${esc(key)}">Delete</button></div>`,
      );
    case "confirm-delete":
      state.log = state.log.filter((l) => l.id !== key);
      persist();
      dialog.close();
      break;
    default:
      return;
  }
  renderPage(false);
});
document.addEventListener("submit", (e) => {
  const f = e.target;
  if (f.id !== "entry-form") return;
  e.preventDefault();
  const data = Object.fromEntries(new FormData(f)),
    id = f.dataset.key || crypto.randomUUID();
  if (!data.task.trim() || !data.type.trim()) return toast("Enter both aircraft type and work summary.");
  state.log = [{ ...data, id, hours: Number(data.hours) }, ...state.log.filter((l) => l.id !== id)];
  persist();
  dialog.close();
  renderPage();
});
document.addEventListener("input", (e) => {
  if (e.target.id !== "note-query") return;
  const query = e.target.value.trim().toLowerCase();
  document.querySelectorAll(".note-list details").forEach((d) => {
    d.hidden = !d.textContent.toLowerCase().includes(query);
  });
  $(".no-notes").hidden = Boolean($(".note-list details:not([hidden])"));
});
document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.id === "module-select") go(route()[0] + (t.value === "0" ? "" : "/" + t.value));
  if (t.name === "topic") {
    const pos = $(".topic-picker div").scrollTop;
    form.topics = [...document.querySelectorAll("[name=topic]:checked")].map((c) => c.value);
    renderPage();
    $(".topic-picker").open = true;
    $(".topic-picker div").scrollTop = pos;
  }
  if (t.dataset.date) {
    const key = state.track + "-" + t.dataset.date;
    if (t.value) state.dates[key] = t.value;
    else delete state.dates[key];
    persist();
    renderPage();
  }
});
function dashboardReview() {
  const weak = assessment().ranked[0];
  if (!weak) return "";
  const { id, t, n, correct } = weak;
  return `<section class="panel continue"><small>Recommended review</small><h3>${esc(moduleBy(id).title)}</h3>
    <p class="muted">${esc(t)} · ${correct} / ${n} correct</p><div class="actions"><button class="text-link" data-action="topic" data-id="${id}" data-topic="${esc(t)}">Practise now ${icon("arrow-right")}</button></div></section>`;
}
