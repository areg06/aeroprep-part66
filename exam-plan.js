"use strict";
window.examPlanPage = function (track) {
  const list = trackModules();
  return (
    header(
      "Exam requirements",
      track + " · " + tracks[track].name + " · " + list.length + " modules",
      '<button data-act="tracks" class="secondary">Change track</button>',
    ) +
    `<section class="panel"><h2>Multiple-choice papers</h2><p class="muted space">Three options per question, 75 seconds on average and a 75% pass mark. Module 7 also has two separately assessed essays of 20 minutes each.</p>
    ${list
      .map((m) => {
        const n = paperLength(m.id, track);
        return `<div class="data-row"><div><b>${modCode(m.id)} · ${esc(m.title)}</b><small>${n ? n + " questions · " + n * 1.25 + " min · " + Math.ceil(n * 0.75) + " correct to pass" : "Confirm the propeller paper format with your examiner"}</small></div>
        <div class="row-links">${m.id === 7 ? link("essay", "Essays", "text-link", "") : ""}${link((n ? "examfull/" : "examdrill/") + m.id, n ? "Mock exam" : "Timed drill", "secondary", "timer")}</div></div>`;
      })
      .join("")}</section>
    ${track === "B2L" ? `<section class="panel"><h2>B2L system ratings</h2><p class="muted space">Choose the basic section or your rating in the Module 13 exam setup. Module 14 applies to Instruments and Airframe Systems.</p>${ratingPapers.map(([label, n]) => `<div class="data-row"><b>${label}</b><span>${n} questions · ${n * 1.25} min</span></div>`).join("")}</section>` : ""}
    <div class="notice">AeroPrep practice matches paper lengths where specified. Coverage and subject weighting can differ from your examination. Confirm current requirements with your examining organisation.
    <div class="sources"><a href="${references[1].url}" target="_blank" rel="noopener">EASA · Appendix II ${icon("external-link")}</a>
    <a href="${references[3].url}" target="_blank" rel="noopener">Consolidated rules ${icon("external-link")}</a></div></div>`
  );
};
