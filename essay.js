(() => {
  const duration = 20 * 60 * 1000;
  let storagePrefix = "aeroprep.essay.v1.";
  const source =
    "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-continuing-airworthiness?erules-id=ERULES-1963177438-608";
  const memory = new Map();
  let selected = null;
  let persistent = true;
  window.setEssayScope = (id) => {
    storagePrefix = "aeroprep.essay.v1." + (id ? "user." + id + "." : "");
    memory.clear();
    selected = null;
    try {
      selected = JSON.parse(sessionStorage.getItem(storagePrefix + "view"));
    } catch {}
  };
  try {
    selected = JSON.parse(sessionStorage.getItem(storagePrefix + "view"));
  } catch {
    /* A fresh visit begins with the two exercises. */
  }

  function setView(next) {
    selected = next;
    try {
      sessionStorage.setItem(storagePrefix + "view", JSON.stringify(next));
    } catch {}
  }
  function attempts(exercise) {
    try {
      if (persistent) {
        const stored = JSON.parse(localStorage.getItem(storagePrefix + exercise) || "[]");
        if (Array.isArray(stored)) return stored;
      }
    } catch {
      persistent = false;
    }
    return memory.get(exercise) || [];
  }
  function save(exercise, items) {
    memory.set(exercise, items);
    try {
      localStorage.setItem(storagePrefix + exercise, JSON.stringify(items));
    } catch {
      persistent = false;
    }
  }
  function load(exercise) {
    const items = attempts(exercise);
    let changed = false;
    for (const item of items) {
      if (!item.ended && Date.now() >= item.deadline) {
        item.ended = item.deadline;
        item.expired = true;
        changed = true;
      }
    }
    if (changed) save(exercise, items);
    return items;
  }
  function escapeText(value) {
    return String(value).replace(
      /[&<>"']/g,
      (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char],
    );
  }
  function icon(name) {
    return (
      '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' +
      (window.ICON_PATHS?.[name] || "") +
      "</svg>"
    );
  }
  function clock(ms) {
    const seconds = Math.max(0, Math.ceil(ms / 1000));
    return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
  }
  function words(value) {
    return (value.trim().match(/\S+/g) || []).length;
  }
  const saveText = () =>
    persistent ? "Draft saved on this device" : "Draft held in this tab · device storage unavailable";
  function hub() {
    const sets = window.essaySets;
    const cards = sets
      .map((exercise, id) => {
        const items = load(id);
        const current = items.at(-1);
        const action =
          current && !current.ended ? "Resume writing" : current ? "Write again" : "Start writing";
        const history = items
          .map((item, attempt) =>
            item.ended
              ? '<button class="essay-history" data-essay="review" data-exercise="' +
                id +
                '" data-attempt="' +
                attempt +
                '">Review attempt ' +
                (attempt + 1) +
                icon("arrow-right") +
                "</button>"
              : "",
          )
          .join("");
        return (
          '<article class="panel essay-card"><div class="essay-meta">' +
          icon("timer") +
          "20 minutes</div><h2>" +
          escapeText(exercise.title) +
          '</h2><p class="muted">' +
          escapeText(exercise.prompt) +
          '</p><div class="essay-controls"><button class="primary" data-essay="start" data-exercise="' +
          id +
          '">' +
          action +
          icon("arrow-right") +
          "</button></div>" +
          (history ? '<div class="essay-history-list">' + history + "</div>" : "") +
          "</article>"
        );
      })
      .join("");
    return (
      '<div class="essay-intro"><p class="essay-kicker">Module 07 · Maintenance practices</p><h1>Essay practice</h1>' +
      '<p class="muted">Choose two exercises to practise a Module 7 essay paper. Each exercise has its own 20-minute timer, followed by a key-point review.</p></div>' +
      '<div class="essay-grid">' +
      cards +
      '</div><p class="essay-note">The timer continues when you leave an exercise. You can return to your saved response on this device. <a target="_blank" rel="noopener noreferrer" href="' +
      source +
      '">EASA examination standard ' +
      icon("arrow-up-right") +
      "</a></p>"
    );
  }
  function selfScore(checked, total) {
    return (
      checked + " of " + total + " points self-identified · " + Math.round((100 * checked) / total) + "%"
    );
  }
  function exerciseView(exercise, item) {
    const writing = !item.ended;
    const response =
      '<div class="panel essay-card essay-response"><label for="essay-response">Your response</label>' +
      '<textarea class="field" id="essay-response" data-essay="draft" placeholder="Write your answer here…">' +
      escapeText(item.draft) +
      "</textarea>" +
      '<div class="essay-status"><span id="essay-save-status">' +
      saveText() +
      '</span><span id="essay-words">' +
      words(item.draft) +
      ' words</span></div><div class="essay-controls"><button class="primary" data-essay="submit"' +
      (!item.draft.trim() ? " disabled" : "") +
      ">Finish and review " +
      icon("arrow-right") +
      "</button></div></div>";
    const keys = exercise.keys
      .map(
        (key, i) =>
          '<label class="essay-check"><input type="checkbox" data-essay="key" value="' +
          i +
          '"' +
          (item.checked.includes(i) ? " checked" : "") +
          (!item.draft.trim() ? " disabled" : "") +
          "><span>" +
          escapeText(key) +
          "</span></label>",
      )
      .join("");
    const review =
      '<div class="essay-grid essay-review"><section class="panel essay-card"><h2>Your response</h2><p class="essay-subtle">' +
      (item.expired ? "Time expired" : "Submitted") +
      " · " +
      clock(item.ended - item.started) +
      " elapsed · " +
      words(item.draft) +
      ' words</p><div class="essay-draft">' +
      (escapeText(item.draft) || "No response entered before time expired.") +
      '</div></section><section class="panel essay-card"><h2>Key-point review</h2><p class="muted">Select the ideas you explained accurately in your response.</p>' +
      '<div class="essay-checks">' +
      keys +
      '</div><strong class="essay-count" id="essay-key-count" aria-live="polite">' +
      selfScore(item.checked.length, exercise.keys.length) +
      '</strong><p class="essay-subtle">This checklist records your own assessment. A qualified examiner evaluates the official essay.</p></section></div>';
    return (
      '<button class="essay-back" data-essay="hub">' +
      icon("chevron-left") +
      "All essay exercises</button>" +
      '<div class="essay-heading"><div class="essay-intro"><p class="essay-kicker">Module 07 · Written response</p><h1>' +
      escapeText(exercise.title) +
      "</h1><p>" +
      escapeText(exercise.prompt) +
      "</p></div>" +
      (writing
        ? '<div class="essay-clock">' +
          icon("timer") +
          '<div><span>Time remaining</span><strong role="timer" id="essay-timer">' +
          clock(item.deadline - Date.now()) +
          "</strong></div></div>"
        : "") +
      "</div>" +
      (writing ? response : review)
    );
  }
  function contents() {
    const exercise = selected && window.essaySets[selected.exercise];
    const item = exercise && load(selected.exercise)[selected.attempt];
    return item ? exerciseView(exercise, item) : hub();
  }
  window.essayPage = () =>
    '<section id="essay-workspace" aria-label="Module 7 essay practice">' + contents() + "</section>";
  function redraw() {
    const root = document.getElementById("essay-workspace");
    if (root) root.innerHTML = contents();
  }
  document.addEventListener("click", (event) => {
    const button = event.target.closest?.("#essay-workspace button[data-essay]");
    if (!button) return;
    const action = button.dataset.essay;
    if (action === "hub") setView(null);
    else if (action === "review") {
      setView({ exercise: Number(button.dataset.exercise), attempt: Number(button.dataset.attempt) });
    } else if (action === "start") {
      const exercise = Number(button.dataset.exercise);
      const items = load(exercise);
      if (!items.length || items.at(-1).ended) {
        const started = Date.now();
        items.push({
          started,
          deadline: started + duration,
          ended: 0,
          expired: false,
          draft: "",
          checked: [],
        });
        save(exercise, items);
      }
      setView({ exercise, attempt: items.length - 1 });
    } else if (action === "submit" && selected) {
      const items = load(selected.exercise);
      const item = items[selected.attempt];
      if (!item) return;
      if (!item.ended && item.draft.trim()) {
        item.ended = Date.now();
        save(selected.exercise, items);
      }
    } else return;
    redraw();
    const focusTarget =
      document.querySelector("#essay-response") || document.querySelector("#essay-workspace h1");
    if (focusTarget) {
      focusTarget.tabIndex = focusTarget.tagName === "TEXTAREA" ? 0 : -1;
      focusTarget.focus({ preventScroll: true });
    }
  });
  document.addEventListener("input", (event) => {
    if (
      !selected ||
      !event.target.matches('#essay-workspace [data-essay="draft"], #essay-workspace [data-essay="key"]')
    )
      return;
    const items = load(selected.exercise);
    const item = items[selected.attempt];
    if (!item) return redraw();
    if (event.target.dataset.essay === "draft") {
      if (item.ended) return redraw();
      item.draft = event.target.value;
      save(selected.exercise, items);
      document.getElementById("essay-words").textContent = words(item.draft) + " words";
      document.getElementById("essay-save-status").textContent = saveText();
      document.querySelector('[data-essay="submit"]').disabled = !item.draft.trim();
    } else if (item.ended && item.draft.trim()) {
      const index = Number(event.target.value);
      const checked = new Set(item.checked);
      if (event.target.checked) checked.add(index);
      else checked.delete(index);
      item.checked = [...checked];
      save(selected.exercise, items);
      document.getElementById("essay-key-count").textContent = selfScore(
        checked.size,
        window.essaySets[selected.exercise].keys.length,
      );
    }
  });
  function tick() {
    const timer = document.getElementById("essay-timer");
    if (!timer || !selected) return;
    const item = load(selected.exercise)[selected.attempt];
    if (!item || item.ended) return redraw();
    timer.textContent = clock(item.deadline - Date.now());
  }
  setInterval(tick, 500);
  document.addEventListener("visibilitychange", tick);
  window.addEventListener("storage", (event) => {
    if (event.key?.startsWith(storagePrefix) && document.getElementById("essay-workspace")) redraw();
  });
})();
