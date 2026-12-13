"use strict";
window.catalog = [
  [
    1,
    "Mathematics",
    "Arithmetic, algebra and geometry for aircraft engineering.",
    "pencil-ruler",
    32,
    "Foundations",
  ],
  [2, "Physics", "Matter, mechanics, heat, light and wave motion.", "atom", 52, "Foundations"],
  [
    3,
    "Electrical fundamentals",
    "Current, circuits and the principles of electrical power.",
    "zap",
    52,
    "Foundations",
  ],
  [
    4,
    "Electronic fundamentals",
    "Semiconductors, circuit boards and feedback systems.",
    "circuit-board",
    20,
    "Foundations",
  ],
  [
    5,
    "Digital techniques / electronic instrument systems",
    "Number systems, data buses and electronic instruments.",
    "cpu",
    40,
    "Foundations",
  ],
  [
    6,
    "Materials and hardware",
    "Aircraft materials, corrosion, fasteners and components.",
    "cog",
    80,
    "Maintenance",
  ],
  [
    7,
    "Maintenance practices",
    "Technical drawings, tools and maintenance practice.",
    "wrench",
    80,
    "Maintenance",
  ],
  [
    8,
    "Basic aerodynamics",
    "Airflow, lift, drag and the principles of flight.",
    "wind",
    24,
    "Foundations",
  ],
  [9, "Human factors", "Human performance, teamwork and error management.", "users", 28, "Maintenance"],
  [
    10,
    "Aviation legislation",
    "Continuing airworthiness and the regulatory framework.",
    "scroll-text",
    44,
    "Maintenance",
  ],
  [
    11,
    "Aeroplane aerodynamics, structures and systems",
    "Airframe structures, flight controls and aircraft systems.",
    "plane",
    140,
    "Aircraft systems",
  ],
  [
    15,
    "Gas turbine engines",
    "Engine architecture, energy conversion and performance.",
    "fan",
    92,
    "Aircraft systems",
  ],
  [
    17,
    "Propellers",
    "Blade geometry, propeller performance and pitch control.",
    "orbit",
    32,
    "Aircraft systems",
  ],
].map(([id, title, description, icon, exam, group]) => ({ id, title, description, icon, exam, group }));
const easaReader =
  "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-continuing-airworthiness?erules-id=ERULES-1963177438-";
window.references = [
  {
    title: "Part-66 basic knowledge requirements",
    org: "EASA",
    detail: "Appendix I maps each syllabus subject and knowledge level to its licence category.",
    url: easaReader + "573",
  },
  {
    title: "Basic examination standard",
    org: "EASA",
    detail: "Appendix II sets the pass mark, timing, format and question count for each module.",
    url: easaReader + "608",
  },
  {
    title: "Question distribution by submodule",
    org: "EASA",
    detail:
      "Acceptable means of compliance for the distribution of multiple-choice questions within modules.",
    url: easaReader + "22314",
  },
  {
    title: "Continuing airworthiness regulation",
    org: "EUR-Lex",
    detail: "Consolidated Regulation (EU) No 1321/2014, including Annex III (Part-66).",
    url: "https://eur-lex.europa.eu/eli/reg/2014/1321/2026-08-07/eng",
  },
  {
    title: "Aircraft maintenance technician handbooks",
    org: "FAA",
    detail:
      "Technical reading on aircraft structures, systems and powerplants. Use Part-66 for European licensing requirements.",
    url: "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation",
  },
  {
    title: "Organizing instruction and learning",
    org: "Institute of Education Sciences",
    detail: "Research guidance on spaced study, retrieval practice and worked examples.",
    url: "https://ies.ed.gov/ncee/wwc/PracticeGuide/1",
  },
  {
    title: "Part-66 licence and basic training",
    org: "EASA",
    detail: "Guidance on basic examinations, approved training and experience for licence applicants.",
    url: "https://www.easa.europa.eu/en/the-agency/faqs/basic-training",
  },
];
window.essaySets = [
  {
    title: "Shift handover",
    prompt:
      "An aircraft maintenance task spans two shifts. Explain how the outgoing and incoming teams can establish a reliable record of task status and outstanding work.",
    keys: [
      "Identify the task and the current maintenance data.",
      "Record completed stages and the exact stage reached.",
      "Identify outstanding actions, discrepancies and required inspections.",
      "Communicate the condition of the work area and any open systems.",
      "Use a two-way handover and resolve ambiguous information.",
      "Ensure records and authorisations accurately reflect work performed.",
    ],
  },
  {
    title: "Measurement and inspection",
    prompt:
      "A component dimension must be compared with the limits in the applicable maintenance data. Explain how the suitability of the measurement and the resulting decision can be established.",
    keys: [
      "Identify the applicable data, dimension, units and acceptance limits.",
      "Choose an instrument with suitable range, resolution and accuracy.",
      "Check calibration status and physical condition.",
      "Consider setup and measurement conditions that may influence the reading.",
      "Document the measurement and evaluate it against the specified limits.",
      "Escalate uncertain or ambiguous results through the approved process.",
    ],
  },
];
window.catalog.push(
  {
    id: 12,
    title: "Helicopter aerodynamics, structures and systems",
    description: "Rotor aerodynamics, helicopter controls and airframe systems.",
    icon: "compass",
    exam: 128,
    group: "Aircraft systems",
  },
  {
    id: 16,
    title: "Piston engines",
    description: "Engine cycles, induction, lubrication and power delivery.",
    icon: "cog",
    exam: 76,
    group: "Aircraft systems",
  },
  {
    id: 18,
    title: "Electric power plant",
    description: "Electric propulsion, energy storage and power conversion.",
    icon: "zap",
    exam: 76,
    group: "Aircraft systems",
  },
);
window.catalog.sort((a, b) => a.id - b.id);
window.tracks = {
  "B1.1": { name: "Turbine aeroplanes", modules: [11, 15, 17] },
  "B1.2": { name: "Piston aeroplanes", modules: [11, 16, 17] },
  "B1.3": { name: "Turbine helicopters", modules: [12, 15] },
  "B1.4": { name: "Piston helicopters", modules: [12, 16] },
  "B1.E": { name: "Electric aeroplanes", modules: [11, 17, 18] },
};
