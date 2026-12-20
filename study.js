"use strict";

// Stable keys let a saved exam reopen with the same inputs and answer order.
function hashText(text) {
  let n = 2166136261;
  for (const c of text) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
  return (n >>> 0).toString(36);
}
function topicOf(q) {
  return q.topic?.match(/^\d+\.\d+(?:\.\d+)?/)?.[0] || "General";
}
function noteSource(id, topic) {
  if (id === 10) {
    const extra = {
      10.5: ["Air operations", "https://eur-lex.europa.eu/eli/reg/2012/965/oj/eng"],
      10.6: ["Initial airworthiness", "https://eur-lex.europa.eu/eli/reg/2012/748/oj/eng"],
      10.9: [
        "EASA bilateral agreements",
        "https://www.easa.europa.eu/en/domains/international-cooperation/bilateral-agreements",
      ],
      "10.10": ["Part-IS", "https://eur-lex.europa.eu/eli/reg_impl/2023/203/oj/eng"],
    }[topic];
    return extra ? { title: extra[0], url: extra[1] } : references[3];
  }
  if (id === 12) return lessons[12][0].sources[0];
  if (id === 18)
    return {
      title: "NASA · Electrified aircraft propulsion",
      url: "https://www.nasa.gov/eap-technology/",
    };
  return { title: "FAA · Aviation handbooks", url: references[4].url };
}
const focusNotes = (window.FOCUS_NOTES || []).map(
  ([topic, title, clue, explanation, prompt, ...choices]) => ({
    key: "n" + hashText(topic + "|" + title),
    module: parseInt(topic),
    topic,
    title,
    clue,
    explanation,
    prompt,
    choices,
  }),
);
const noteIndex = new Map(focusNotes.map((n) => [n.key, n]));
function extendBank(items) {
  const add = (note, suffix, prompt, options, kind) => {
    const { module, topic, explanation, key } = note;
    const answer = parseInt(hashText(key + suffix), 36) % 3;
    const choices = options.slice();
    choices.splice(answer, 0, choices.shift());
    items.set(key + suffix, {
      module,
      topic,
      prompt,
      options: choices,
      answer,
      explanation,
      kind,
      note: key,
      sources: [noteSource(module, topic)],
    });
  };
  for (const n of focusNotes) {
    const siblings = focusNotes.filter(
      (o) => o.module === n.module && o !== n && o.title !== n.title && o.clue !== n.clue,
    );
    const offset = parseInt(hashText(n.title), 36) % siblings.length;
    const group = [n, siblings[offset], siblings[(offset + 1) % siblings.length]];
    add(n, "", n.prompt, n.choices, "authored");
    add(
      n,
      "-term",
      "Which term fits this description? " + n.clue,
      group.map((d) => d.title),
      "recall",
    );
    add(
      n,
      "-meaning",
      "Which description best matches “" + n.title + "”?",
      group.map((d) => d.clue),
      "recall",
    );
  }
  for (const q of calculationBank()) items.set(q.key, q);
}
const itemGroups = new Map();
function poolFor(module, track = state.track) {
  const k = track + ":" + module;
  if (!itemGroups.has(k)) {
    const data = [...allItems.values()].filter(
      (q) =>
        (!module || q.module === module) &&
        inTrack(q.module, track) &&
        (!q.tracks || q.tracks.includes(track)),
    );
    itemGroups.set(k, data);
  }
  return itemGroups.get(k);
}
function topicCompare(a, b) {
  return a.localeCompare(b, "en", { numeric: true });
}
function questionStats(pool) {
  let authored = 0,
    recall = 0,
    variations = 0;
  for (const q of pool) {
    if (q.kind === "calculation") variations++;
    else if (q.kind === "recall") recall++;
    else authored++;
  }
  return { authored, recall, variations };
}
function byModule(pool) {
  const groups = new Map();
  for (const q of pool) {
    if (!groups.has(q.module)) groups.set(q.module, []);
    groups.get(q.module).push(q);
  }
  return groups;
}
// Sample without replacement, alternating modules and limiting repeated patterns.
// First encounter: one calculation per family and the authored version of each item.
// Extra recall drills / new values only enter after the first pass.
function drawQuestions(pool, limit) {
  const queues = [...byModule(pool).values()].map((group) => {
    const families = new Map(),
      main = [],
      recall = [],
      variants = [];
    for (const q of group) {
      if (q.family) {
        if (!families.has(q.family)) families.set(q.family, []);
        families.get(q.family).push(q);
      } else if (q.kind === "recall") recall.push(q);
      else main.push(q);
    }
    for (const family of families.values()) {
      main.push(family.splice(Math.floor(Math.random() * family.length), 1)[0]);
      if (limit > 1) variants.push(...family);
    }
    const terms = shuffle(recall.filter((q) => itemKeys.get(q).endsWith("-term")));
    const meanings = shuffle(recall.filter((q) => itemKeys.get(q).endsWith("-meaning")));
    return [
      ...shuffle(main),
      ...terms,
      ...meanings,
      ...(limit > main.length + recall.length ? shuffle(variants) : []),
    ].slice(0, limit);
  });
  const result = [];
  while (result.length < Math.min(pool.length, limit)) {
    for (const queue of shuffle(queues)) {
      if (queue.length) result.push(itemKeys.get(queue.shift()));
      if (result.length === limit) break;
    }
  }
  return result;
}
function moduleOptions(id, all = true, mods = trackModules()) {
  return (
    (all ? opt(0, "All modules · " + state.track, !id) : "") +
    mods.map((m) => opt(m.id, modCode(m.id) + " · " + m.title, m.id === id)).join("")
  );
}
function activeBanner() {
  return state.session
    ? `<div class="panel session-top active-quiz"><div><b>${quizLabel(state.session)} in progress</b><p class="muted">${esc(sessName(state.session))} · ${esc(state.session.track)} · ${state.session.answers.filter((x) => x !== null).length} of ${state.session.items.length} answered</p></div>${link("session", "Resume", "primary")}</div>`
    : "";
}
function studyPool() {
  const pool = poolFor(form.module);
  return pool.filter(
    (q) =>
      (!form.topics.length || form.topics.includes(topicOf(q))) &&
      (!form.filter || (q.kind || "authored") === form.filter),
  );
}
function mockPool(mod) {
  const pool = poolFor(mod);
  if (state.track !== "B2L" || mod !== 13) return pool;
  return pool.filter((q) => matchesRating(q.topic, noteIndex.get(q.note)?.title, form.rating));
}
function studySetup(type, id) {
  const exam = type === "exam",
    full = exam && form.kind === "full";
  const mods = trackModules().filter((m) => !full || paperLength(m.id, state.track));
  if (id && mods.some((m) => m.id === id) && form.module !== id) {
    form.module = id;
    form.topics = [];
  }
  if (!mods.some((m) => m.id === form.module)) {
    form.module = full ? mods[0].id : 0;
    form.topics = [];
  }
  const mod = form.module,
    pool = poolFor(mod),
    stats = questionStats(pool);
  const topics = [...new Set(pool.map(topicOf))].sort(topicCompare);
  const rating = full && mod === 13 && state.track === "B2L";
  const available = full ? mockPool(mod).length : studyPool().length;
  const qty = rating
    ? ratingPapers[form.rating][1]
    : full
      ? paperLength(mod, state.track)
      : Math.min(available, form.count);
  const topicNames = (t) =>
    focusNotes
      .filter((n) => n.module === mod && topicOf(n) === t)
      .slice(0, 2)
      .map((n) => n.title)
      .join(", ");
  const pickTopics =
    mod && !full
      ? `<details class="topic-picker" ${form.topics.length ? "open" : ""}><summary>Filter by topic · ${form.topics.length || "All"}</summary>
    <div>${topics.map((t) => `<label><input type="checkbox" name="topic" value="${esc(t)}" ${form.topics.includes(t) ? "checked" : ""}>${esc(t)} ${esc(topicNames(t))}</label>`).join("")}</div></details>`
      : "";
  return (
    header(
      exam ? "Mock exams" : "Question bank",
      exam
        ? "Practise against the clock. Review explanations after you submit."
        : "Choose a topic or mix modules. Check each answer as you go.",
      link(exam ? "plan" : "results", exam ? "Exam requirements" : "Session history"),
    ) +
    activeBanner() +
    `<div class="two-col"><section class="panel setup">
    <h2>${exam ? "Configure your exam" : "Build a practice session"}</h2>
    ${exam ? `<label for="setup-kind">Exam format</label><select id="setup-kind">${opt("full", "Full-length module mock", full)}${opt("drill", "Timed drill", !full)}</select>` : ""}
    <label for="setup-module">Study module</label><select id="setup-module">${moduleOptions(mod, !full, mods)}</select>
    ${
      full
        ? ""
        : `<label for="setup-filter">Question type</label><select id="setup-filter">${[
            ["", "Balanced mix"],
            ["authored", "Authored questions"],
            ["recall", "Concept matching"],
            ["calculation", "Calculation variants"],
          ]
            .map(([v, t]) => opt(v, t, form.filter === v))
            .join("")}</select>`
    }
    ${rating ? `<label for="setup-rating">B2L paper</label><select id="setup-rating">${ratingPapers.map(([label, count], i) => opt(i, label + " · " + count + " questions", form.rating === i)).join("")}</select>` : ""}
    ${pickTopics}
    <label for="setup-count">Questions per session</label><select id="setup-count" ${full || !available ? "disabled" : ""}>
    ${(full ? [qty] : [...new Set([5, 10, 20, 30, 50, 100].map((n) => Math.min(available, n)))]).map((n) => opt(n, n + " questions", n === qty)).join("")}</select>
    <div class="notice">${
      !available
        ? "No questions match these filters. Choose another type or topic."
        : full
          ? "Matches the multiple-choice length and timing for " +
            state.track +
            ". Topic mix and difficulty vary. Essays are practised separately."
          : `${available.toLocaleString("en")} available, including ${studyPool()
              .filter((q) => q.family)
              .length.toLocaleString(
                "en",
              )} calculation variants. Each set prioritises a variety of concepts.`
    }</div>
    <div class="meta">${icon(exam ? "timer" : "lightbulb")}${exam ? qty * 1.25 + " minutes · 75% target" : "Untimed · Immediate feedback"}</div>
    <div class="actions"><button class="primary" data-act="start" data-mode="${full ? "full" : exam ? "drill" : "practice"}" ${!qty || qty > available ? "disabled" : ""}>${exam ? "Start timed session" : "Start practice"} ${icon("arrow-right")}</button></div></section>
    <div class="stack"><section class="panel"><h2>${exam ? "Exam format" : "Available questions"}</h2>
    ${
      exam
        ? `<p class="muted space">Each question has three choices and one correct answer. Allow 75 seconds per question. You can flag items and change your answers until submission. The timer keeps running if you leave.</p><a class="text-link" href="${references[1].url}" target="_blank" rel="noopener">EASA examination standard ${icon("external-link")}</a>`
        : `
    <div class="numbers"><p>Authored questions <b>${stats.authored}</b></p><p>Concept matching <b>${stats.recall}</b></p><p>Calculation variants <b>${stats.variations.toLocaleString("en")}</b></p></div>
    <p class="muted">Concepts can appear in both directions. Calculation variants use different inputs for the same engineering problem.</p>`
    }
    </section><section class="panel"><h2>${exam ? "Written practice" : "Review and improve"}</h2>
    <div class="actions">${exam ? link("essay", "Module 7 essays") + link("results", "Session history") : link("weak", "Weak areas") + link("bookmarks", "Bookmarks")}</div></section>
    <section class="panel"><h2>Readiness check</h2><p class="muted space">Try one question per module to identify topics worth revisiting.</p><button class="text-link" data-action="diagnostic">Check my knowledge ${icon("arrow-right")}</button></section></div></div>`
  );
}

function localDay(value = Date.now()) {
  const d = new Date(value);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
function dayAt(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return localDay(d);
}
function activity() {
  const days = {};
  for (const s of state.history) {
    const day = localDay(s.date);
    days[day] = (days[day] || 0) + s.answers.filter((a) => a !== null).length;
  }
  const today = days[dayAt(0)] || 0;
  let streak = 0;
  while (days[dayAt((today ? 0 : -1) - streak)]) streak++;
  return { days, streak, today };
}
function assessment(sessions = state.history.filter((h) => h.track === state.track)) {
  const modules = {},
    topics = {},
    misses = new Set();
  const total = { n: 0, correct: 0 };
  for (const s of sessions)
    s.items.forEach((key, i) => {
      const q = allItems.get(key);
      if (!q) return;
      const id = q.module,
        t = topicOf(q),
        label = id + "/" + t;
      const m = (modules[id] ??= { id, n: 0, correct: 0 });
      const row = (topics[label] ??= { id, t, n: 0, correct: 0 });
      const ok = q.answer === s.answers[i];
      for (const r of [total, m, row]) {
        r.n++;
        if (ok) r.correct++;
      }
      if (ok) misses.delete(key);
      else misses.add(key);
    });
  const ranked = Object.values(topics)
    .filter((r) => r.correct / r.n < 0.75)
    .sort(
      (a, b) => (0.75 * b.n - b.correct) / Math.sqrt(b.n) - (0.75 * a.n - a.correct) / Math.sqrt(a.n),
    );
  return { total, modules, ranked, misses: [...misses] };
}
function missedTopics(stats) {
  return stats.ranked.length
    ? `<div class="panel"><h2>Topics to revisit</h2>${stats.ranked
        .map(
          ({ id, t, n, correct }) => `
    <div class="data-row"><div><b>${modCode(id)} · ${esc(moduleBy(id).title)}</b><small>${t === "General" ? "Module review" : "Topic " + esc(t)} · ${correct} of ${n} correct</small></div><div class="row-links">${link("study/" + id, "Notes", "text-link", "")}<button class="secondary" data-action="topic" data-id="${id}" data-topic="${esc(t)}">Practise</button></div></div>`,
        )
        .join("")}</div>`
    : "";
}
function weakPage() {
  const stats = assessment(),
    due = reviewSchedule().filter((x) => x.due <= Date.now());
  return (
    header("Weak areas", "Retry missed questions and revisit them after 1, 3 and 7 days.") +
    (stats.misses.length || due.length
      ? `<div class="panel"><h2>Review queue</h2><div class="actions">
    <button class="primary" data-action="mistakes" ${!stats.misses.length ? "disabled" : ""}>Practise missed (${Math.min(30, stats.misses.length)})</button>
    <button class="secondary" data-act="spaced" ${!due.length ? "disabled" : ""}>Spaced review (${Math.min(32, due.length)} due)</button></div></div>`
      : empty(
          "Your review queue is clear",
          "Questions you miss in a completed session will appear here.",
          "practice",
          "Start practice",
          "circle-check",
        )) +
    missedTopics(stats)
  );
}
function insightsPage() {
  const stats = assessment(),
    list = trackModules();
  return (
    header(
      "My progress",
      state.track + " · " + tracks[state.track].name,
      link("results", "Session history"),
    ) +
    `<div class="stat-strip">${stat("target", stats.total.n ? Math.round((stats.total.correct * 100) / stats.total.n) + "%" : "—", "Session accuracy")}${stat("circle-check", stats.total.correct, "Correct answers")}${stat("book-open", trackDone() + " / " + moduleTotal(), "Lessons read")}${stat("flame", activity().streak, "Day streak")}</div>
    ${activityCalendar()}
    <div class="panel"><div class="section-title"><h2>Module performance</h2>${link("weak", "Weak areas", "text-link")}</div><p class="muted">Scores include skipped questions. Set an exam date to see the time remaining.</p>
    ${list
      .map(({ id, title }) => {
        const r = stats.modules[id],
          d = state.dates[state.track + "-" + id];
        const left = d ? Math.round((Date.parse(d) - Date.parse(localDay())) / 86400000) : null;
        return `<div class="data-row"><div><b>${modCode(id)} · ${esc(title)}</b><small>${r ? r.correct + " / " + r.n + " correct · " + Math.round((r.correct * 100) / r.n) + "%" : "No attempts"}${d ? " · " + (left < 0 ? "Exam date passed" : left === 0 ? "Exam today" : left + " days left") : ""}</small></div><label>Exam date <input aria-label="Exam date for ${esc(title)}" type="date" data-date="${id}" value="${esc(d || "")}"></label></div>`;
      })
      .join("")}</div>` +
    missedTopics(stats) +
    `<div class="space">${link("reading", "Reading progress")} ${link("overview", "Learning path")}</div>`
  );
}

function activityCalendar() {
  const { days } = activity();
  const dates = Array.from({ length: 28 }, (_, i) => dayAt(i - 27));
  const counts = dates.map((d) => days[d] || 0);
  const peak = Math.max(1, ...counts);
  return `<section class="panel"><div class="section-title"><h2>Study activity</h2><span class="muted">Last 28 days</span></div>
    <p class="muted">${counts.filter(Boolean).length} active days · ${counts.reduce((a, b) => a + b, 0)} answers across all tracks</p>
    <div class="activity-calendar">${dates
      .map((d, i) => {
        const n = counts[i];
        const date = dateFormat(d + "T12:00:00", { day: "numeric", month: "short" });
        return `<div title="${date} · ${n} answered"><span style="--height:${(100 * n) / peak}%"></span><small>${date}</small></div>`;
      })
      .join("")}</div>
    </section>`;
}
