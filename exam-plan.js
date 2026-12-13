(() => {
  "use strict";

  const fullPaperModules = new Set([1, 4, 8, 9, 10]);
  const consolidatedRules =
    "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02014R1321-20260807";
  const electricAmendment = "https://eur-lex.europa.eu/eli/reg_impl/2025/111/oj/eng";
  const easaExamStandard =
    "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-continuing-airworthiness?erules-id=ERULES-1963177438-608";

  const styles = `
    .exam-plan .plan-sheet { padding: 0; overflow: hidden; }
    .exam-plan table { width: 100%; border-collapse: collapse; text-align: left; }
    .exam-plan caption { text-align: left; padding: 20px 23px 14px; }
    .exam-plan caption strong { display: block; font-size: 18px; line-height: 1.3; letter-spacing: -.025em; }
    .exam-plan caption span { display: block; color: var(--muted); font-size: 13px; margin-top: 4px; }
    .exam-plan thead { background: #f7f7fa; color: #565b6a; }
    .exam-plan th, .exam-plan td { padding: 13px 12px; border-top: 1px solid var(--line); vertical-align: middle; }
    .exam-plan th:first-child { padding-left: 23px; }
    .exam-plan th:last-child, .exam-plan td:last-child { padding-right: 23px; }
    .exam-plan thead th { font-size: 12px; line-height: 1.35; font-weight: 650; }
    .exam-plan tbody th { width: 38%; font-size: 14px; font-weight: 600; line-height: 1.4; }
    .exam-plan .plan-module { display: inline-flex; align-items: baseline; gap: 10px; }
    .exam-plan .plan-code { flex: none; font-size: 10px; font-weight: 700; color: #66518f; background: #f1edfa; border-radius: 4px; padding: 3px 6px; letter-spacing: .04em; }
    .exam-plan .plan-num { font-variant-numeric: tabular-nums; white-space: nowrap; }
    .exam-plan .plan-mobile-label { display: none; }
    .exam-plan td a, .exam-plan .plan-notes a { color: var(--violet-dark); font-weight: 650; }
    .exam-plan a:hover { text-decoration: underline; }
    .exam-plan .plan-action { display: block; width: fit-content; line-height: 1.4; padding: 3px 0; font-size: 13px; }
    .exam-plan .plan-notes { margin-top: 16px; color: var(--muted); font-size: 13px; line-height: 1.6; }
    .exam-plan .plan-notes p + p { margin-top: 8px; }
    @media(max-width: 800px) {
      .exam-plan .plan-sheet { background: transparent; border: 0; box-shadow: none; }
      .exam-plan table, .exam-plan tbody, .exam-plan caption { display: block; }
      .exam-plan caption { padding: 0 0 14px; }
      .exam-plan thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
      .exam-plan tbody { display: grid; gap: 10px; }
      .exam-plan tbody tr { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); padding: 15px 16px; background: white; border: 1px solid var(--line); border-radius: 12px; }
      .exam-plan tbody th, .exam-plan tbody td, .exam-plan tbody th:first-child, .exam-plan tbody td:last-child { border: 0; padding: 0; width: auto; }
      .exam-plan tbody th { grid-column: 1 / -1; margin-bottom: 12px; }
      .exam-plan tbody td:last-child { grid-column: 1 / -1; border-top: 1px solid var(--line); margin-top: 12px; padding-top: 8px; display: flex; flex-wrap: wrap; gap: 6px 16px; }
      .exam-plan .plan-mobile-label { display: block; font-size: 11px; color: var(--muted); margin-bottom: 2px; }
      .exam-plan .plan-unknown { grid-column: 1 / -1; }
    }
  `;

  function ensureStyles() {
    if (document.getElementById("exam-plan-styles")) return;
    const sheet = document.createElement("style");
    sheet.id = "exam-plan-styles";
    sheet.textContent = styles;
    document.head.appendChild(sheet);
  }
  function external(href, title) {
    return '<a href="' + href + '" target="_blank" rel="noopener noreferrer">' + title + "</a>";
  }
  function quantity(label, value) {
    return (
      '<td role="cell"><span class="plan-mobile-label" aria-hidden="true">' +
      label +
      '</span><span class="plan-num">' +
      value +
      "</span></td>"
    );
  }
  function row(module, track) {
    const { id, title } = module;
    const code = "M" + String(id).padStart(2, "0");
    const count = id === 11 && track !== "B1.1" ? 100 : module.exam;
    const unspecified = id === 17 && track === "B1.E";
    const length = unspecified
      ? '<td role="cell" colspan="3" class="plan-unknown">Confirm the paper format with your examining organisation.</td>'
      : quantity("MCQs", count) +
        quantity("MCQ time", count * 1.25 + " min") +
        quantity("Essays", id === 7 ? "2 × 20 min" : "0");
    const fullPaper = fullPaperModules.has(id);
    const format = fullPaper ? "Full-length mock" : "Short timed drill";
    const practice =
      '<a class="plan-action" aria-label="' +
      code +
      " " +
      format +
      '" href="#' +
      (fullPaper ? "examfull/" : "examdrill/") +
      id +
      '">' +
      format +
      ' <span aria-hidden="true">→</span></a>';
    const essay =
      id === 7
        ? '<a class="plan-action" href="#essay">Essay practice <span aria-hidden="true">→</span></a>'
        : "";
    return (
      '<tr role="row"><th scope="row" role="rowheader"><a href="#module/' +
      id +
      '" class="plan-module">' +
      '<span class="plan-code">' +
      code +
      "</span><span>" +
      title +
      "</span></a></th>" +
      length +
      '<td role="cell">' +
      practice +
      essay +
      "</td></tr>"
    );
  }
  window.examPlanPage = function examPlanPage(track) {
    ensureStyles();
    const active = window.tracks[track] ? track : "B1.1";
    const details = window.tracks[active];
    const modules = window.catalog.filter(
      (module) => module.id <= 10 || details.modules.includes(module.id),
    );
    const electricNote =
      active === "B1.E"
        ? "<p><strong>B1.E propeller paper.</strong> Appendix I includes Module 17 for electric aeroplanes. Appendix II, point 2.17, gives paper lengths for other named subcategories. Your examining organisation can confirm its B1.E arrangements. " +
          external(electricAmendment, "Electric-propulsion amendment") +
          "</p>"
        : "";
    return (
      '<section class="exam-plan"><div class="page-heading"><div><h1>Exam requirements</h1><p>' +
      active +
      " · " +
      details.name +
      " · Part-66 basic knowledge examinations</p></div></div>" +
      '<div class="panel plan-sheet"><table role="table"><caption><strong>Module examination formats</strong>' +
      "<span>Official paper lengths and the original practice available for each module.</span></caption>" +
      '<thead role="rowgroup"><tr role="row"><th scope="col">Module</th><th scope="col"><abbr title="Multiple-choice questions">MCQs</abbr></th>' +
      '<th scope="col">MCQ time</th><th scope="col">Essays</th><th scope="col">Practice</th></tr></thead>' +
      '<tbody role="rowgroup">' +
      modules.map((module) => row(module, active)).join("") +
      "</tbody></table></div>" +
      '<div class="plan-notes">' +
      electricNote +
      "<p>Each multiple-choice section has a 75% pass mark. Module 7 adds two written responses, each assessed separately against its key points. " +
      external(easaExamStandard, "EASA basic examination standard") +
      "</p><p>Source edition · Regulation (EU) No 1321/2014, Annex III, Appendices I and II, consolidated 7 August 2026. " +
      external(consolidatedRules, "Read the consolidated regulation") +
      "</p></div></section>"
    );
  };
})();
