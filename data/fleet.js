(() => {
  const airbus =
    "https://www.airbus.com/en/products-services/commercial-aircraft/passenger-aircraft/a320-family";
  const boeing = "https://services.boeing.com/news/boeing-completes-750-quick-engine-change-kit";
  // For familiarisation only. No technical limits or model-specific maintenance instructions.
  const types = [
    [
      "a320",
      "Airbus A320ceo",
      "CFM56 or IAE V2500",
      "Single aisle",
      "A320-200 with V2500",
      "The ceo designation distinguishes the earlier engine generation. Identify the installed engine separately because the same airframe family supports more than one engine manufacturer.",
      airbus,
    ],
    [
      "neo",
      "Airbus A320neo",
      "LEAP-1A or PW1100G-JM",
      "Single aisle",
      "A320-251N",
      "The neo family added new engines. A geared fan and a direct-drive fan represent different approaches to matching the speed of the fan and the low-pressure turbine.",
      airbus,
    ],
    [
      "a220",
      "Airbus A220",
      "PW1500G",
      "Single aisle",
      "A220-300",
      "The -100 and longer -300 use a geared turbofan. The reduction gear lets the fan turn more slowly than the shaft driving it. The engine suffix distinguishes this application from the A320neo installation.",
      "https://www.airbus.com/en/newsroom/press-releases/2023-05-latest-generation-a220-begins-demo-tour-of-southeast-asia",
    ],
    [
      "a330",
      "Airbus A330neo",
      "Trent 7000",
      "Twin aisle",
      "A330-900",
      "The -800 and -900 are the new engine generation. Distinguish the Trent 7000 from the similarly named Trent 700 used on earlier A330 aircraft.",
      "https://www.airbus.com/sites/default/files/2025-04/Airbus-A330-Facts-and-Figures-April%202025.pdf",
    ],
    [
      "a350",
      "Airbus A350",
      "Trent XWB",
      "Twin aisle",
      "A350-1000",
      "The -900 and longer -1000 belong to the same widebody family. The Trent XWB-84 and XWB-97 designations distinguish different thrust versions within the engine family.",
      "https://www.aircraft.airbus.com/en/aircraft/a350/a350-1000",
    ],
    [
      "ng",
      "Boeing 737NG",
      "CFM56-7B",
      "Single aisle",
      "737-800",
      "The -600, -700, -800 and -900 are Next Generation variants. The 737-800 and the later 737-8 have similar names but belong to different engine generations.",
      boeing,
    ],
    [
      "max",
      "Boeing 737 MAX",
      "LEAP-1B",
      "Single aisle",
      "737-8",
      "The LEAP suffix matters. The -1B application belongs to this Boeing family. The -1A application is associated with the Airbus A320neo family.",
      boeing,
    ],
    [
      "787",
      "Boeing 787",
      "GEnx-1B or Trent 1000",
      "Twin aisle",
      "787-9",
      "The -8, -9 and -10 have different fuselage lengths. The presence of more than one engine option means the model number by itself does not identify the propulsion system.",
      "https://www.boeing.com/Commercial/787",
    ],
  ];
  function quiz(index) {
    const d = types[index];
    return [
      ["Which engine installation matches " + d[1] + "?", 2],
      ["Which is a member of this aircraft family?", 4],
      ["Which family can be fitted with " + d[2] + "?", 1],
    ]
      .map(([prompt, k], i) => {
        const choices = shuffle([
          d[k],
          ...shuffle(types.filter((t) => t !== d))
            .slice(0, 2)
            .map((t) => t[k]),
        ]);
        return `<fieldset><legend>${i + 1}. ${esc(prompt)}</legend>${choices.map((x) => `<label><input type="radio" required name="item-${i}" value="${x === d[k] ? 1 : 0}"> ${esc(x)}</label>`).join("")}</fieldset>`;
      })
      .join("");
  }
  window.fleetPage = (key) => {
    const i = types.findIndex((d) => d[0] === key);
    if (i < 0)
      return (
        header(
          "Aircraft types",
          "Introductory aircraft identification and propulsion quizzes. These guides do not confer a type rating.",
        ) +
        `<div class="fleet-photo"></div><div class="ref-list">${types.map(([id, name, engine, size]) => `<a class="reference-card" href="#fleet/${id}">${box("plane", "blue")}<h2>${name}</h2><p>${size} · ${engine}</p><span class="text-link">Open guide ${icon("arrow-right")}</span></a>`).join("")}</div>`
      );
    const [, name, engine, size, variant, body, url] = types[i];
    return (
      header(name, size + " · Aircraft familiarisation", link("fleet", "All aircraft")) +
      `<div class="two-col"><section class="panel"><h2>Aircraft identification</h2><div class="numbers"><p>Example <b>${variant}</b></p><p>Engines <b>${engine}</b></p></div><p class="space">${body}</p>
      <a href="${esc(url)}" class="text-link" rel="noopener" target="_blank">Manufacturer reference ${icon("external-link")}</a>
      <div class="notice">For actual work, use current approved data applicable to the aircraft and its installed equipment.</div></section>
      <form class="panel type-quiz" id="type-quiz"><h2>Quick check</h2>${quiz(i)}<button class="primary">Check answers</button><p role="status"></p></form></div>`
    );
  };
  window.document?.addEventListener("submit", (e) => {
    if (e.target.id !== "type-quiz") return;
    e.preventDefault();
    const form = e.target;
    const score = [...new FormData(form).values()].filter((v) => v === "1").length;
    form.querySelector("[role=status]").textContent =
      score +
      " / 3 correct. " +
      (score === 3 ? "All correct." : "Correct choices are marked below each question.");
    form.querySelectorAll('[value="1"]').forEach((t) => t.parentElement.classList.add("right-option"));
  });
  const essays = [
    [
      "Tool accountability",
      "A shift ends with a tool unaccounted for. Explain how the team should manage the uncertainty before any release decision.",
      [
        "Identify the work area and affected aircraft.",
        "Communicate the discrepancy and protect the affected work.",
        "Reconcile issue and return records.",
        "Use the organisation’s approved search process.",
        "Record findings and outstanding risk.",
        "Refer the release decision to authorised staff.",
      ],
    ],
    [
      "Maintenance data",
      "Two copies of a job instruction show different revisions. Explain how you would establish which data applies.",
      [
        "Identify the exact aircraft or component.",
        "Compare document identifiers and revision status.",
        "Use the controlled source.",
        "Check effectivity and modification status.",
        "Escalate any unresolved conflict before work proceeds.",
        "Record the applicable reference in the task record.",
      ],
    ],
    [
      "Foreign object prevention",
      "Explain how a maintenance team controls the risk of foreign objects throughout a task.",
      [
        "Define the affected zones.",
        "Account for tools and consumables.",
        "Protect open systems as required by the data.",
        "Control debris and loose items.",
        "Complete the required inspections before closure.",
        "Resolve and record any discrepancies.",
      ],
    ],
    [
      "Defect reporting",
      "A visual inspection reveals a possible crack. Explain what an effective defect report should contain and how it supports the next decision.",
      [
        "Identify aircraft and component.",
        "Locate the indication using an unambiguous reference.",
        "Record the observed condition and extent.",
        "Separate observation from suspected cause.",
        "Reference applicable inspection data and evidence.",
        "Communicate the open issue for authorised assessment.",
      ],
    ],
    [
      "Interrupted task",
      "A technician is interrupted midway through a complex job. Describe the controls that support a reliable restart.",
      [
        "Make the task safe using applicable instructions.",
        "Establish the exact last completed step.",
        "Protect incomplete assemblies.",
        "Record changes and unresolved items.",
        "Reconfirm configuration and data before restart.",
        "Complete required inspections and sign-offs.",
      ],
    ],
    [
      "Part traceability",
      "Explain how records help establish that a replacement component is suitable for the intended installation.",
      [
        "Identify the required part and applicable configuration.",
        "Compare physical identification and paperwork.",
        "Review applicable release documentation.",
        "Establish life and modification status where relevant.",
        "Check condition and storage history.",
        "Resolve discrepancies and retain required records.",
      ],
    ],
  ];
  for (const [title, prompt, keys] of essays) essaySets.push({ title, prompt, keys });
})();
