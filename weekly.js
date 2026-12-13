(() => {
  "use strict";

  const day = 86400000;
  const week = day * 7;
  const launch = Date.UTC(2026, 11, 7);
  const format = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 4 });
  const dateFormat = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const shortDate = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
  const n = (value) => format.format(value);
  const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
  const sourceGeneral = [
    "FAA · Aviation Maintenance Technician Handbook, General",
    "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/amtg_handbook.pdf",
  ];
  const sourceDC = [
    "OpenStax · Electrical energy and power",
    "https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power",
  ];
  const sourceLift = [
    "NASA Glenn · Lift equation",
    "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-equation/",
  ];
  const sourceCG = [
    "FAA · Weight and Balance Handbook, chapter 2",
    "https://www.faa.gov/sites/faa.gov/files/2023-09/Weight_Balance_Handbook.pdf#page=22",
  ];
  const sourceTorque = [
    "OpenStax · Torque",
    "https://openstax.org/books/university-physics-volume-1/pages/10-6-torque",
  ];
  const sourceKE = [
    "OpenStax · Work, energy and power",
    "https://openstax.org/books/physics/pages/9-key-equations",
  ];

  // Each family uses a different pair of counters for its numerical inputs.
  // Every published Monday therefore reconstructs the same solved case.
  const families = [
    {
      name: "Mass of a rectangular panel",
      module: 1,
      lesson: 0,
      reading: "Units, ratios and percentages",
      source: sourceGeneral,
      solve(v) {
        const width = 400 + (v % 37) * 10,
          height = 250 + (Math.floor(v / 37) % 24) * 10;
        const area = (width * height) / 1e6,
          arealMass = 3,
          mass = area * arealMass;
        return {
          setup:
            "A rectangular panel for a classroom mock-up measures " +
            width +
            " mm by " +
            height +
            " mm. The sheet supplier gives a mass of 3 kg for each square metre of material. The panel has no cut-outs.",
          steps: [
            [
              "Convert both dimensions",
              n(width) +
                " mm ÷ 1,000 = " +
                n(width / 1000) +
                " m. The other edge is " +
                n(height) +
                " mm ÷ 1,000 = " +
                n(height / 1000) +
                " m. Both factors now match the supplier’s area units.",
            ],
            [
              "Find the surface area",
              n(width / 1000) +
                " m × " +
                n(height / 1000) +
                " m = " +
                n(area) +
                " m². Multiplying two lengths produces square metres.",
            ],
            [
              "Apply the mass per area",
              n(area) +
                " m² × 3 kg/m² = " +
                n(mass) +
                " kg. The square-metre units cancel, leaving a mass.",
            ],
          ],
          result: n(mass * 1000) + " g",
          meaning: "This is the sheet mass assigned to the panel in the mock-up’s material estimate.",
        };
      },
    },
    {
      name: "Turning moment on a bench lever",
      module: 2,
      lesson: 1,
      reading: "Forces, moments and equilibrium",
      source: sourceTorque,
      solve(v) {
        const force = 45 + (v % 21) * 5,
          arm = 16 + (Math.floor(v / 21) % 24),
          moment = (force * arm) / 100;
        return {
          setup:
            "A training lever lies horizontally. A " +
            force +
            " N force acts vertically downward at a point " +
            arm +
            " cm to the right of its pivot.",
          steps: [
            [
              "Locate the line of action",
              "The downward force acts on a vertical line through its contact point. The perpendicular distance from that line to the pivot is horizontal.",
            ],
            [
              "Express the arm in metres",
              arm +
                " cm ÷ 100 = " +
                n(arm / 100) +
                " m. This is the distance required for a result in newton-metres.",
            ],
            [
              "Multiply force by arm",
              force +
                " N × " +
                n(arm / 100) +
                " m = " +
                n(moment) +
                " N·m. The force on the right side tends to turn the lever clockwise.",
            ],
          ],
          result: n(moment) + " N·m clockwise",
          meaning: "The result describes the turning effect of this force about this particular pivot.",
        };
      },
    },
    {
      name: "Voltage across two series resistors",
      module: 3,
      lesson: 0,
      reading: "DC circuits and electrical power",
      source: sourceGeneral,
      solve(v) {
        const r1 = 4 + (v % 15),
          r2 = 6 + (Math.floor(v / 15) % 15),
          current = 0.5,
          supply = (r1 + r2) * current;
        return {
          setup:
            "On a schematic, an ideal " +
            n(supply) +
            " V source supplies " +
            r1 +
            " Ω and " +
            r2 +
            " Ω resistors in a single series path. The wire resistance is negligible.",
          steps: [
            [
              "Combine the resistances",
              "The same current travels through both resistors. Their total resistance is " +
                r1 +
                " Ω + " +
                r2 +
                " Ω = " +
                (r1 + r2) +
                " Ω.",
            ],
            [
              "Find the loop current",
              "Ohm’s law gives I = V ÷ R. Here " +
                n(supply) +
                " V ÷ " +
                (r1 + r2) +
                " Ω = " +
                n(current) +
                " A.",
            ],
            [
              "Find each voltage drop",
              "The first drop is " +
                n(current) +
                " A × " +
                r1 +
                " Ω = " +
                n(current * r1) +
                " V. The second is " +
                n(current) +
                " A × " +
                r2 +
                " Ω = " +
                n(current * r2) +
                " V. Their sum is " +
                n(supply) +
                " V.",
            ],
          ],
          result: n(current * r2) + " V across the second resistor",
          meaning:
            "A series voltage divider assigns a larger share of the supply voltage to the larger resistance.",
        };
      },
    },
    {
      name: "Lift on a wind-tunnel model",
      module: 8,
      lesson: 1,
      reading: "Lift, drag and angle of attack",
      source: sourceLift,
      solve(v) {
        const speed = 20 + (v % 24),
          area = 0.2 + 0.02 * (Math.floor(v / 24) % 15),
          rho = 1.2,
          cl = 0.5,
          q = 0.5 * rho * speed ** 2,
          lift = q * area * cl;
        return {
          setup:
            "A model has a reference wing area of " +
            n(area) +
            " m². In a tunnel at " +
            speed +
            " m/s, air density is 1.2 kg/m³ and the measured lift coefficient is 0.5.",
          steps: [
            [
              "Calculate dynamic pressure",
              "Half the density times speed squared gives q = ½ × 1.2 × " +
                speed +
                "² = " +
                n(q) +
                " Pa.",
            ],
            [
              "Include the reference area",
              "Pressure times area has force units. Multiplying " +
                n(q) +
                " Pa by " +
                n(area) +
                " m² gives " +
                n(q * area) +
                " N.",
            ],
            [
              "Use the measured coefficient",
              "L = q × S × Cᴸ = " +
                n(q * area) +
                " N × 0.5 = " +
                n(lift) +
                " N. This coefficient applies to the stated model condition.",
            ],
          ],
          result: n(lift) + " N of lift",
          meaning:
            "This is the model’s aerodynamic force component perpendicular to the relative airflow.",
        };
      },
    },
    {
      name: "Balance point of two training masses",
      module: 7,
      lesson: 3,
      reading: "Calculating centre of gravity",
      source: sourceCG,
      solve(v) {
        const mass = 3 + (v % 18),
          a = 0.3 + (Math.floor(v / 18) % 12) * 0.1,
          b = a + 0.9,
          first = mass * a,
          second = 2 * mass * b,
          cg = (first + second) / (3 * mass);
        return {
          setup:
            "On a lightweight demonstration beam, a " +
            mass +
            " kg mass is centred " +
            n(a) +
            " m from the datum and a " +
            2 * mass +
            " kg mass is centred " +
            n(b) +
            " m from it. Both arms are positive. Ignore the beam’s mass.",
          steps: [
            [
              "Calculate the two mass moments",
              mass +
                " kg × " +
                n(a) +
                " m = " +
                n(first) +
                " kg·m. The other mass contributes " +
                2 * mass +
                " kg × " +
                n(b) +
                " m = " +
                n(second) +
                " kg·m.",
            ],
            [
              "Add moments and masses",
              "The total mass moment is " +
                n(first + second) +
                " kg·m. The total mass is " +
                3 * mass +
                " kg. Using mass throughout is valid here because both masses experience the same gravitational acceleration.",
            ],
            [
              "Locate the combined balance point",
              n(first + second) +
                " kg·m ÷ " +
                3 * mass +
                " kg = " +
                n(cg) +
                " m. The result is between the two masses and closer to the heavier mass.",
            ],
          ],
          result: n(cg) + " m from the datum",
          meaning: "Placing the ideal support at this arm balances the moments of the two masses.",
        };
      },
    },
    {
      name: "Speed through a gear reduction",
      module: 6,
      lesson: 4,
      reading: "Bearings, gears and cables",
      source: sourceGeneral,
      solve(v) {
        const teeth = 18 + (v % 21),
          ratio = 2 + (Math.floor(v / 21) % 4),
          rpm = 750 + 25 * (v % 19),
          driven = teeth * ratio;
        return {
          setup:
            "A " +
            teeth +
            "-tooth external gear turns at " +
            n(rpm) +
            " rpm and meshes directly with a " +
            driven +
            "-tooth gear on a training rig.",
          steps: [
            [
              "Compare tooth counts",
              "One turn of the driver advances " +
                teeth +
                " teeth past the mesh. The driven gear needs " +
                driven +
                " teeth to complete a revolution.",
            ],
            [
              "Express the reduction",
              "The driven-to-driving tooth ratio is " +
                driven +
                " ÷ " +
                teeth +
                " = " +
                ratio +
                ". The input completes " +
                ratio +
                " turns for each output turn.",
            ],
            [
              "Calculate output speed",
              n(rpm) +
                " rpm ÷ " +
                ratio +
                " ≈ " +
                n(rpm / ratio) +
                " rpm. A single pair of external gears turns in opposite directions.",
            ],
          ],
          result: n(rpm / ratio) + " rpm at the output",
          meaning:
            "The larger gear takes longer to complete one revolution while its teeth pass the mesh at the same rate.",
        };
      },
    },
    {
      name: "Energy used by a constant DC load",
      module: 3,
      lesson: 0,
      reading: "DC circuits and electrical power",
      source: sourceDC,
      solve(v) {
        const voltage = 12 + 2 * (v % 15),
          current = 2 + (Math.floor(v / 15) % 12),
          minutes = 15 + 5 * (v % 9),
          power = voltage * current,
          energy = (power * minutes) / 60;
        return {
          setup:
            "A demonstration lamp bank draws a steady " +
            current +
            " A from a " +
            voltage +
            " V DC supply for " +
            minutes +
            " minutes.",
          steps: [
            [
              "Find the rate of energy transfer",
              "Electrical power is voltage times current. " +
                voltage +
                " V × " +
                current +
                " A = " +
                power +
                " W.",
            ],
            [
              "Put time on an hourly basis",
              minutes +
                " minutes is " +
                minutes +
                "/60 of an hour. Keeping the fraction avoids rounding during the calculation.",
            ],
            [
              "Accumulate energy over the interval",
              power +
                " W × " +
                minutes +
                "/60 h ≈ " +
                n(energy) +
                " Wh. The same energy in joules is " +
                power +
                " W × " +
                n(minutes * 60) +
                " s = " +
                n(power * minutes * 60) +
                " J.",
            ],
          ],
          result: n(energy) + " Wh delivered",
          meaning:
            "The supply delivers this energy to the lamp bank over the stated interval. Power alone describes only its delivery rate.",
        };
      },
    },
    {
      name: "Energy change of a moving trolley",
      module: 2,
      lesson: 2,
      reading: "Motion, energy and momentum",
      source: sourceKE,
      solve(v) {
        const mass = 4 + (v % 20),
          start = 1 + (Math.floor(v / 20) % 4),
          end = start + 2,
          before = 0.5 * mass * start ** 2,
          after = 0.5 * mass * end ** 2;
        return {
          setup:
            "A " +
            mass +
            " kg trolley accelerates along a level teaching track from " +
            start +
            " m/s to " +
            end +
            " m/s. Model its mass as translating together and ignore wheel rotation.",
          steps: [
            [
              "Calculate the initial kinetic energy",
              "K = ½mv². At the initial speed, ½ × " + mass + " × " + start + "² = " + n(before) + " J.",
            ],
            [
              "Repeat the calculation at the final speed",
              "At " +
                end +
                " m/s the kinetic energy is ½ × " +
                mass +
                " × " +
                end +
                "² = " +
                n(after) +
                " J. Squaring the speed makes its effect nonlinear.",
            ],
            [
              "Find the net work",
              "The change is " +
                n(after) +
                " J − " +
                n(before) +
                " J = " +
                n(after - before) +
                " J. The work–energy theorem equates the net work with that kinetic-energy change.",
            ],
          ],
          result: n(after - before) + " J of net work",
          meaning:
            "The trolley’s translational kinetic energy rises by this amount between the two positions.",
        };
      },
    },
  ];

  function mondayAt(time) {
    const today = new Date(time);
    const midnight = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
    return midnight - ((today.getUTCDay() + 6) % 7) * day;
  }
  function parseEdition(input, current) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(input)) return null;
    const ms = Date.parse(input + "T00:00:00Z");
    return Number.isFinite(ms) &&
      iso(ms) === input &&
      mondayAt(ms) === ms &&
      ms >= launch &&
      ms <= current
      ? ms
      : null;
  }
  const familyAt = (date) => families[((date - launch) / week) % families.length];

  function archive(current, selected) {
    const years = new Map();
    for (let ms = current; ms >= launch; ms -= week) {
      const year = new Date(ms).getUTCFullYear();
      if (!years.has(year)) years.set(year, []);
      years
        .get(year)
        .push(
          '<li><a href="#workshop/' +
            iso(ms) +
            '"' +
            (ms === selected ? ' aria-current="page"' : "") +
            '><time datetime="' +
            iso(ms) +
            '">' +
            shortDate.format(ms) +
            "</time><span>" +
            familyAt(ms).name +
            "</span></a></li>",
        );
    }
    return (
      '<nav class="workshop-archive" aria-label="Weekly workshop archive"><h2>Workshop archive</h2>' +
      [...years]
        .map(
          ([year, links]) =>
            "<details" +
            (year === new Date(selected).getUTCFullYear() ? " open" : "") +
            "><summary>" +
            year +
            "</summary><ul>" +
            links.join("") +
            "</ul></details>",
        )
        .join("") +
      "</nav>"
    );
  }
  let rolloverTimer;
  function onRollover(current) {
    clearTimeout(rolloverTimer);
    rolloverTimer = setTimeout(
      () => {
        if (location.hash.split("/")[0] === "#workshop") window.renderPage?.();
      },
      Math.max(1, current + week - Date.now() + 100),
    );
  }
  window.weeklyWorkshopPage = function weeklyWorkshopPage(optionalWeekIsoDate) {
    const current = mondayAt(Date.now());
    onRollover(current);
    const heading =
      '<div class="page-heading"><div><h1>Weekly workshop</h1><p>Every Monday at 00:00 UTC, a rotating engineering topic returns with a fresh set of worked values.</p></div></div>';
    if (current < launch)
      return (
        heading +
        '<section class="panel"><h2>First workshop</h2><p>The first worked example opens on 7 December 2026.</p></section>'
      );
    const selected =
      optionalWeekIsoDate === undefined ? current : parseEdition(optionalWeekIsoDate, current);
    if (selected === null)
      return (
        heading +
        '<section class="panel"><h2>Workshop date unavailable</h2><p>Choose a published Monday from the archive.</p><a class="text-link" href="#workshop">Open this week’s workshop</a></section>' +
        archive(current, current)
      );
    const family = familyAt(selected),
      seq = (selected - launch) / week,
      example = family.solve(Math.floor(seq / families.length));
    return (
      '<div class="weekly-workshop">' +
      heading +
      '<div class="workshop-layout"><article class="panel workshop-case"><div class="eyebrow">WEEK OF <time datetime="' +
      iso(selected) +
      '">' +
      dateFormat.format(selected).toUpperCase() +
      "</time></div><h2>" +
      family.name +
      "</h2><p>" +
      example.setup +
      '</p><ol class="workshop-steps">' +
      example.steps
        .map(([label, text]) => "<li><h3>" + label + "</h3><p>" + text + "</p></li>")
        .join("") +
      '</ol><div class="workshop-outcome"><h3>' +
      example.result +
      "</h3><p>" +
      example.meaning +
      '</p></div><div class="sources"><a href="#module/' +
      family.module +
      "/" +
      family.lesson +
      '">Read the lesson · ' +
      family.reading +
      '</a><a target="_blank" rel="noopener" href="' +
      family.source[1] +
      '">' +
      family.source[0] +
      " ↗</a></div></article>" +
      archive(current, selected) +
      "</div></div>"
    );
  };
})();
