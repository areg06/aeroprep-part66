"use strict";
// Cross-module refreshers are for independent revision. Keep UK material apart from the EASA bank.
const refreshers = [
  [
    "Human factors and safety management",
    "A maintenance error can start several shifts before anyone notices it. Look for the interaction between individual performance, conditions, and organisational controls. Distinguish the hazard from the likelihood and severity of its consequences.",
    "A team is rushing after an interrupted handover. Which conditions make omission more likely, and what evidence would show that a new handover process works?",
    ["9.4", "9.7", "9.8", "9.9", "9.10"],
    "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/amtg_handbook.pdf#page=624",
  ],
  [
    "Electrical wiring interconnection systems",
    "Wiring safety includes insulation, connectors, their support, and the space around them. Contamination can degrade insulation over time. An apparently intact conductor can still have a damaged protective layer.",
    "An access panel is repeatedly removed near a harness. Consider how movement, strain and contamination could interact. What installation features would you look up in approved data?",
    ["6.11", "7.7", "5.14"],
    "https://www.easa.europa.eu/sites/default/files/dfu/Annex%202-3-4%20of%20Decision%202008-007-R.pdf",
  ],
  [
    "Fuel tank safety",
    "Flammable vapour and an ignition source are separate elements of the hazard. A critical design configuration control limitation (CDCCL) identifies a feature that must be protected to preserve the safety of the design. A change in the routing of nearby wiring can matter even if no fuel component has been replaced.",
    "A drawing revision affects cable routing beside a tank. How would you recognise a protected design feature, trace the applicable revision and raise uncertainty about the configuration?",
    ["3.2", "7.7", "7.21", "11.10", "13.13"],
    "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-large-aeroplanes-cs-25?page=33",
  ],
  [
    "Information security in maintenance",
    "The right file, the correct revision and a trustworthy source are three separate checks. A checksum can detect a change in data. It needs a trusted reference before it can help establish integrity.",
    "A technical file arrives with an unfamiliar revision and no accessible source record. Which aspects of integrity, availability and configuration control are involved?",
    ["5.13", "10.10", "7.21"],
    "https://eur-lex.europa.eu/eli/reg_impl/2023/203/oj/eng",
  ],
];
function packNotes(index) {
  return notesFor(0).filter((n) => refreshers[index][3].includes(n.topic));
}
function refresherPage() {
  return (
    header(
      "Maintenance refreshers",
      "Independent revision only. Your employer provides required continuation training and certification.",
    ) +
    `<div class="ref-list">${refreshers
      .map(([title, body, scenario, , source], i) => {
        const notes = packNotes(i);
        return `<section class="reference-card"><h2>${esc(title)}</h2><p>${esc(body)}</p><details><summary>Review scenario and ${notes.length} related notes</summary><p>${esc(scenario)}</p>
    ${notes.map((n) => `<div class="data-row">${link("study/" + n.module + "/" + n.key, n.title, "text-link")}</div>`).join("")}
    </details><div class="actions"><button class="primary" data-pack="${i}">Practise ${notes.length} questions</button><a href="${esc(source)}" target="_blank" rel="noopener" class="text-link">Source ${icon("external-link")}</a></div></section>`;
      })
      .join("")}</div>`
  );
}
const ukGuidance =
  "https://www.caa.co.uk/commercial-industry/aircraft/airworthiness/engineer-licences/uk-part-66/";
const ukCards = [
  [
    "Which authority issues a UK Part-66 aircraft maintenance licence?",
    "The UK Civil Aviation Authority",
    "The European Union Aviation Safety Agency",
    "The aircraft manufacturer",
    "The UK CAA processes the UK application. A licence issued under another authority has its own recognition rules.",
  ],
  [
    "Where does the UK CAA direct candidates for the basic knowledge syllabus?",
    "UK Regulation (EU) No 1321/2014, Annex III, Appendix I",
    "An airline’s approved minimum equipment list",
    "The aircraft type certificate data sheet",
    "Appendix I defines the knowledge subjects. Aircraft-specific data has a different purpose.",
  ],
  [
    "Which route does the UK CAA list for basic knowledge examinations?",
    "The CAA or an appropriately approved UK Part-147 organisation",
    "Any Part-145 line station",
    "Any independent holder of a B1 licence",
    "Training and examination approvals are distinct from aircraft maintenance approvals.",
  ],
  [
    "What determines which basic modules an applicant needs?",
    "The category or subcategory sought",
    "The applicant’s home airport",
    "The currency of the registration fee",
    "Knowledge requirements vary with the licence category and the work it covers.",
  ],
  [
    "Which evidence complements passing the basic knowledge examinations?",
    "Applicable practical maintenance experience",
    "A passenger flight history",
    "A current airworthiness review certificate for one aircraft",
    "The application includes both knowledge and practical experience requirements. The experience route depends on prior training.",
  ],
  [
    "Which part of the UK rules describes licence privileges?",
    "66.A.20",
    "The flight manual performance section",
    "The type certificate serial number register",
    "The CAA points to 66.A.20 for the categories and their privileges.",
  ],
  [
    "What is the normal validity period of a UK Part-66 licence after renewal?",
    "Five years",
    "Six months",
    "Two years",
    "Administrative validity runs for five years. Recent experience affects the exercise of privileges separately.",
  ],
  [
    "What does a shortfall in recent experience affect?",
    "The ability to exercise the relevant privileges",
    "The recorded date of licence issue",
    "The aircraft registration mark",
    "A valid document alone does not establish that all conditions for using the privileges are met.",
  ],
  [
    "Which recent experience period is described in the CAA general guidance?",
    "Six months within the preceding two years",
    "Two years within the preceding six months",
    "One week in the previous five years",
    "Recent practical experience is a condition for exercising privileges. Check 66.A.20 for the complete conditions and alternatives.",
  ],
  [
    "How should an applicant assess whether an overseas training certificate can support a UK application?",
    "Check UK CAA recognition criteria and certificate dates",
    "Assume certificates with similar titles are interchangeable",
    "Rely only on the language of the course",
    "The CAA publishes acceptance rules. The issuing approval and dates can change whether evidence is acceptable.",
  ],
];
function ukPage() {
  return (
    header(
      "UK Part-66 licensing",
      "A short UK CAA knowledge check, kept separate from your EASA scores.",
      printButton(),
    ) +
    `<div class="panel"><h2>Planning a UK application</h2><p class="space">Choose the UK category first. Check which knowledge certificates the CAA accepts and identify the practical experience needed for your training route. Confirm the current application evidence before relying on a certificate from another system.</p>
    <div class="row-links">${[
      ["part-66-general-guidance/", "CAA guidance"],
      ["apply-for-a-uk-part-66-aircraft-maintenance-licence/", "Application requirements"],
      ["../engineer-knowledge-requirements/", "Knowledge requirements"],
    ]
      .map(
        ([path, title]) =>
          `<a class="text-link" target="_blank" rel="noopener" href="${ukGuidance + path}">${title} ${icon("external-link")}</a>`,
      )
      .join("")}</div></div>
    <form class="panel type-quiz" id="uk-review"><h2>Module 10 supplement</h2>${ukCards
      .map(
        ([prompt, a, b, c], i) => `
      <fieldset><legend>${i + 1}. ${esc(prompt)}</legend>${shuffle([a, b, c])
        .map(
          (o) =>
            `<label><input type="radio" required name="uk${i}" value="${o === a ? "1" : "0"}"> ${esc(o)}</label>`,
        )
        .join("")}<p hidden></p></fieldset>`,
      )
      .join("")}
    <button class="primary">Check answers</button><p role="status"></p></form>`
  );
}
document.addEventListener("click", (e) => {
  const button = e.target.closest("[data-pack]");
  if (button)
    startRequest(
      "practice",
      0,
      packNotes(Number(button.dataset.pack)).map((n) => n.key),
    );
});
document.addEventListener("submit", (e) => {
  const form = e.target;
  if (form.id !== "uk-review") return;
  e.preventDefault();
  let score = 0;
  form.querySelectorAll("fieldset").forEach((field, i) => {
    const correct = field.querySelector(":checked").value === "1";
    if (correct) score++;
    const p = field.querySelector("p");
    p.hidden = false;
    p.className = "notice";
    p.textContent = (correct ? "Correct. " : "Review. ") + ukCards[i][4];
    field.querySelector('[value="1"]').parentElement.classList.add("right-option");
  });
  form.querySelector("[role=status]").textContent =
    score + " / " + ukCards.length + " correct. Review each explanation above.";
});
