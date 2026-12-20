"use strict";

// Each note provides the recall question, the concept and the worked explanation.
let presentation = null;
function slideShow(module, key) {
  const list = notesFor(module);
  if (!list.length) return;
  presentation = {
    list,
    index: Math.max(
      0,
      list.findIndex((n) => n.key === key),
    ),
    playing: false,
  };
  showSlide();
}
function showSlide() {
  const show = presentation;
  if (!show) return;
  const { list, index, playing } = show;
  const n = list[index],
    m = moduleBy(n.module);
  modal(
    modCode(m.id) + " · Study slides",
    `<section class="slides">
    <div class="slide-photo" style="background-image:url(assets/module-${m.art || m.id}.webp)"></div>
    <div class="slide-copy"><small>Topic ${esc(n.topic)} · ${index + 1} of ${list.length}</small><h2>${esc(n.title)}</h2><p>${esc(n.clue)}</p><p>${esc(n.explanation)}</p></div>
    ${progressBar(index + 1, list.length)}<div class="actions between">
      <button class="secondary" data-slide="prev" ${index === 0 ? "disabled" : ""} aria-label="Previous slide">${icon("chevron-left")}</button>
      ${"speechSynthesis" in window ? `<button class="primary" data-slide="auto">${icon("volume")}${playing ? "Stop audio" : "Play narration"}</button>` : "Read at your own pace"}
      <button class="secondary" data-slide="next" ${index === list.length - 1 ? "disabled" : ""} aria-label="Next slide">${icon("chevron-right")}</button>
    </div><button class="text-link" data-slide="practice">Practise this topic ${icon("arrow-right")}</button>
    </section>`,
  );
  if (!playing) return;
  const utterance = new SpeechSynthesisUtterance([n.title, n.clue, n.explanation].join(". "));
  utterance.lang = "en-GB";
  const stillActive = () =>
    presentation === show && show.playing && show.speech === utterance && dialog.open;
  utterance.onend = () => {
    if (!stillActive()) return;
    if (index === list.length - 1) show.playing = false;
    else show.index++;
    showSlide();
  };
  utterance.onerror = () => {
    if (!stillActive()) return;
    show.playing = false;
    showSlide();
    $(".slides").insertAdjacentHTML(
      "beforeend",
      '<p class="muted">Speech is unavailable. Use the arrows to read at your own pace.</p>',
    );
  };
  show.speech = utterance;
  window.speechSynthesis.speak(utterance);
}
function printBank(module) {
  const qs = poolFor(module).filter((q) => !q.kind || q.kind === "authored");
  const printRoot = document.createElement("article");
  printRoot.id = "printed-bank";
  printRoot.innerHTML = `<h1>AeroPrep · ${esc(moduleBy(module).title)}</h1><p>${esc(state.track)} · ${qs.length} practice questions with answers</p>
    ${qs.map((q, i) => `<section><h3>${i + 1}. ${esc(q.prompt)}</h3><ol type="A">${q.options.map((o) => "<li>" + esc(o) + "</li>").join("")}</ol><p><b>Answer ${"ABC"[q.answer]}.</b> ${esc(q.explanation)}</p></section>`).join("")}`;
  document.body.append(printRoot);
  window.addEventListener("afterprint", () => printRoot.remove(), { once: true });
  window.print();
}
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-slide]");
  if (!el) return;
  const action = el.dataset.slide;
  if (action === "print") return printBank(Number(el.dataset.id));
  if (action === "start") {
    cancelNarration();
    return slideShow(Number(el.dataset.id), el.dataset.key);
  }
  const s = presentation;
  if (!s) return;
  s.speech = null;
  cancelNarration();
  if (action === "practice") {
    const n = s.list[s.index];
    dialog.close();
    return startRequest(
      "practice",
      n.module,
      drawQuestions(
        poolFor(n.module).filter((q) => topicOf(q) === topicOf(n)),
        10,
      ),
    );
  }
  if (action === "auto") s.playing = !s.playing;
  if (action === "next") s.index++;
  if (action === "prev") s.index--;
  showSlide();
});
document.getElementById("dialog").addEventListener("close", () => {
  if (!presentation) return;
  presentation = null;
  cancelNarration();
});

// On-device translation only, opt-in. The underlying English item and scoring are unchanged.
const languages = {
  en: "English",
  fr: "Français",
  es: "Español",
  de: "Deutsch",
  it: "Italiano",
  pt: "Português",
  nl: "Nederlands",
  pl: "Polski",
  tr: "Türkçe",
  ru: "Русский",
  ar: "العربية",
  hi: "हिन्दी",
  ja: "日本語",
  zh: "中文",
};
let translation = null;
const translationCache = new Map();
function languageSelect() {
  return "Translator" in window
    ? `<select id="quiz-language" title="On-device machine translation" aria-label="Question language">${Object.entries(
        languages,
      )
        .map(([k, v]) => opt(k, v, translation?.lang === k || (!translation && k === "en")))
        .join("")}</select>`
    : "";
}
function displayed(q) {
  if (!translation) return q;
  const cacheKey = translation.lang + ":" + itemKeys.get(q);
  const local = translationCache.get(cacheKey);
  if (local) return local;
  const t = translation;
  if (t.pending !== q) {
    t.pending = q;
    Promise.all([q.prompt, ...q.options, q.explanation].map((x) => t.service.translate(x)))
      .then((text) => {
        translationCache.set(cacheKey, {
          ...q,
          prompt: text[0],
          options: text.slice(1, 4),
          explanation: text[4],
        });
        if (
          t === translation &&
          route()[0] === "session" &&
          state.session?.items[state.session.index] === itemKeys.get(q)
        )
          renderPage(false);
      })
      .catch(() => {
        if (t === translation) {
          translation = null;
          toast("Translation failed. English restored.");
          if (route()[0] === "session") renderPage(false);
        }
      });
  }
  return q;
}
document.addEventListener("change", async (e) => {
  const el = e.target;
  if (el.id !== "quiz-language") return;
  const lang = el.value;
  translation = null;
  if (lang === "en") return renderPage(false);
  el.disabled = true;
  try {
    const options = { sourceLanguage: "en", targetLanguage: lang };
    if ((await window.Translator.availability(options)) === "unavailable") throw Error("unsupported");
    if (!el.isConnected) return;
    el.options[el.selectedIndex].text = "Preparing…";
    const service = await window.Translator.create(options);
    if (el.isConnected) translation = { lang, service };
  } catch {
    toast("Language pack unavailable. Keeping English.");
  } finally {
    if (el.isConnected) renderPage(false);
  }
});
