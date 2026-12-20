// Original B2 lessons. Keep the existing lesson indexes stable for bookmarks.
(() => {
  const docs = "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/";
  const books = [
    [
      "General",
      "amtg_handbook",
      [
        [22, "Ground operations and safety"],
        [50, "US records and publications"],
        [96, "Practical mathematics"],
        [124, "Reading aircraft drawings"],
        [150, "Physics of flight"],
        [212, "Mass and balance"],
        [245, "Materials and hardware"],
        [325, "Corrosion control"],
        [354, "Fluid lines"],
        [377, "Inspection methods"],
        [416, "Measurement tools"],
        [442, "Electrical and electronic principles"],
        [616, "US mechanic privileges"],
        [624, "Human factors"],
      ],
    ],
    [
      "Airframe",
      "FAA-H-8083-31B_Aviation_Maintenance_Technician_Handbook",
      [
        [27, "Airframe structures"],
        [72, "Aerodynamics and rigging"],
        [139, "Fabric coverings"],
        [163, "Metal structures"],
        [277, "Welded joints"],
        [312, "Wood construction"],
        [338, "Composite materials"],
        [396, "Surface finishing"],
        [417, "Electrical distribution"],
        [520, "Aircraft instruments"],
        [604, "Communication and navigation"],
        [680, "Hydraulic and pneumatic power"],
        [732, "Landing gear"],
        [824, "Fuel systems"],
        [881, "Ice and rain"],
        [912, "Cabin environment"],
        [973, "Fire protection"],
      ],
    ],
    [
      "Powerplant",
      "amt_powerplant_handbook",
      [
        [22, "Aircraft engine principles"],
        [83, "Fuel metering"],
        [129, "Intake and exhaust"],
        [160, "Ignition and electrics"],
        [231, "Starting systems"],
        [247, "Oil and cooling"],
        [287, "Propeller systems"],
        [328, "Powerplant changes"],
        [350, "Engine fire systems"],
        [369, "Engine operation and maintenance"],
        [434, "Light-sport powerplants"],
      ],
    ],
  ];
  window.HANDBOOKS = books.map(([title, file, chapters]) => ({
    title,
    chapters: chapters.map(([page, label], i) => ({
      title: label,
      page,
      number: i + 1,
      url: docs + file + ".pdf#page=" + page,
    })),
  }));
  catalog.push(
    {
      id: 13,
      title: "Aircraft aerodynamics, structures and systems",
      description: "Avionics, instruments, controls and aircraft systems.",
      icon: "gauge",
      exam: 188,
      group: "Aircraft systems",
      art: 5,
    },
    {
      id: 14,
      title: "Propulsion",
      description: "Engine controls, indications, propellers and starting.",
      icon: "fan",
      exam: 32,
      group: "Aircraft systems",
      art: 15,
    },
  );
  catalog.sort((a, b) => a.id - b.id);
  Object.assign(tracks, {
    B2: { name: "Avionics", modules: [13, 14] },
    B3: { name: "Light piston aeroplanes", modules: [11, 16, 17] },
    A1: { name: "Turbine aeroplanes", modules: [11, 15, 17] },
    A2: { name: "Piston aeroplanes", modules: [11, 16, 17] },
    A3: { name: "Turbine helicopters", modules: [12, 15] },
    A4: { name: "Piston helicopters", modules: [12, 16] },
  });
  // Appendix II counts, by licence. B1 defaults are in catalog.js.
  window.paperLength = (id, track) => {
    if (track[0] === "A")
      return [
        0,
        16,
        32,
        20,
        0,
        20,
        52,
        76,
        24,
        28,
        32,
        track === "A1" ? 108 : 72,
        100,
        0,
        0,
        60,
        52,
        20,
      ][id];
    if (track === "B3") return [0, 32, 32, 24, 20, 20, 80, 80, 24, 28, 44, 60, 0, 0, 0, 0, 76, 32][id];
    if (track === "B2L" && id === 13) return 32;
    if ((track === "B2" || track === "B2L") && id <= 10)
      return [0, 32, 52, 52, 40, 72, 60, 60, 24, 28, 44][id];
    if (id === 11 && track !== "B1.1") return 100;
    if (id === 17 && track === "B1.E") return null;
    return catalog.find((m) => m.id === id)?.exam;
  };
  window.inTrack = (id, track) =>
    id <= 10 ? !(track.startsWith("A") && id === 4) : tracks[track].modules.includes(id);
  for (const id of [13, 14]) {
    STUDY_C[id] = [];
    TEACH_AIRCRAFT[id] = [];
    MORE_AIRCRAFT[id] = [];
  }
  function lesson(
    topic,
    title,
    chapter,
    goal,
    principle,
    exampleTitle,
    input,
    change,
    result,
    takeaway,
  ) {
    const id = parseInt(topic),
      book = HANDBOOKS[id === 13 ? 1 : 2];
    STUDY_C[id].push({
      title,
      topic,
      body: [principle],
      sources: [book.chapters[chapter - 1], references[0]],
    });
    TEACH_AIRCRAFT[id].push({
      goal,
      exampleTitle,
      steps: [
        { label: "Starting point", text: input },
        { label: "What changes", text: change },
        { label: "Interpretation", text: result },
      ],
      takeaway,
    });
  }
  lesson(
    "13.3",
    "Following the autopilot feedback loop",
    10,
    "Separate a selected value from the aircraft response.",
    "A flight control loop compares a target with a measurement. The difference, or error, helps the controller compute a demand. Actuators move control surfaces, the aircraft responds and sensors return updated measurements. The selected mode determines which quantity the loop is trying to control.",
    "An altitude capture in a simplified model",
    "The selected altitude is 8,000 ft. The measured altitude is 7,800 ft, so the initial error is +200 ft.",
    "At 7,950 ft the error has fallen to +50 ft. The aircraft still has an upward velocity.",
    "A controller using rate information can anticipate the approach to the selected altitude and reduce the climb demand before the error reaches zero.",
    "Feedback closes the loop. A changing error also carries information about the response.",
  );
  lesson(
    "13.4",
    "Distance measured by radio",
    11,
    "Understand how reply timing becomes a slant range.",
    "Distance measuring equipment sends paired pulses to a ground transponder. The reply arrives after propagation in both directions and a defined turnaround delay. The airborne unit accounts for that delay. The resulting distance follows the direct radio path between the aircraft and station.",
    "A pass overhead",
    "Suppose the aircraft is 6,076 ft above an ideal station on level ground.",
    "The horizontal separation falls to zero as the aircraft passes directly overhead.",
    "The radio path is still about one nautical mile long. Range reaches a minimum near the station and then increases.",
    "Slant range includes vertical separation. Its difference from horizontal distance is most noticeable near the station.",
  );
  lesson(
    "13.5",
    "Conversion and distribution of electrical power",
    9,
    "Trace power across buses with different voltages.",
    "Generators supply energy. Contactors connect and isolate parts of the network. A transformer rectifier unit converts AC to DC, while an inverter provides AC from a DC source. Bus names identify distribution points. For a power balance, compare watts on both sides of the converter.",
    "A DC load on an AC-fed converter",
    "A load on a 28 V DC bus draws 10 A. Its electrical input is 280 W.",
    "If the conversion efficiency is 90%, 280 W is just 0.90 of the real power entering the converter.",
    "The input is approximately 311 W. About 31 W leaves as heat.",
    "The input and output currents can differ substantially even when most of the power passes through.",
  );
  lesson(
    "13.8",
    "Pitot and static pressure instruments",
    10,
    "Relate each flight indication to the pressure it senses.",
    "An altimeter interprets static pressure against a reference setting. An airspeed indicator responds to the difference between total and static pressure. A conventional vertical speed indicator uses the rate of change of static pressure. Sharing a source can connect several apparently separate indications.",
    "Two pressure readings",
    "In a low-speed model the total pressure is 91.5 kPa and the static pressure is 90 kPa.",
    "Subtract the static value to obtain 1.5 kPa. Now raise both pressures by 1 kPa.",
    "The difference stays at 1.5 kPa. The pressure input to the airspeed indication is unchanged, while the higher static pressure corresponds to a lower indicated altitude at the same setting.",
    "Identify shared inputs before reasoning about related indications.",
  );
  lesson(
    "13.14",
    "Following a hydraulic indication",
    12,
    "Distinguish pressure in a line from force delivered by a ram.",
    "A pressure transducer converts a physical input into an electrical signal. A processor applies the transducer calibration to display pressure. The effectiveness of an actuator also depends on the effective piston area, the opposing pressure and the mechanical load.",
    "A linear pressure sensor",
    "A theoretical sensor outputs 1 V at zero gauge pressure and 5 V at 200 bar.",
    "A reading of 3 V lies 2 V above the offset, halfway across the 4 V operating span.",
    "The display should indicate 100 bar. Treating zero volts as the start would give an incorrect result.",
    "Subtract the offset before applying the scale factor.",
  );
  lesson(
    "14.1",
    "Electronic engine control",
    2,
    "Distinguish the demand, the control action and the measured response.",
    "An electronic engine controller receives a thrust or power demand. It uses sensed conditions and stored schedules to determine actuator commands. A metering device then regulates fuel flow. Feedback lets the controller compare actual operation with the target while respecting programmed limits.",
    "Two operating conditions",
    "An engine is operating at a stable power setting.",
    "An air inlet condition changes while the lever remains fixed. The amount of air entering the engine can change.",
    "The control may need a different fuel flow to achieve the requested response. A fixed lever angle need not mean fixed fuel flow.",
    "The lever supplies a command. The control system determines how to meet it under current conditions.",
  );
  lesson(
    "14.2",
    "Reading shaft speed signals",
    10,
    "Convert a speed pickup frequency into rotational speed.",
    "A toothed wheel passing a suitable pickup produces a repeating electrical signal. The pulse frequency depends on both the number of teeth and the shaft speed. A display may report revolutions per minute or a percentage of a specified reference speed.",
    "Speed from a pulse train",
    "A wheel produces 24 pulses per revolution. The pickup reports 1,200 pulses each second.",
    "Dividing 1,200 by 24 gives 50 revolutions per second. Multiplying by 60 gives 3,000 rpm.",
    "For an illustrative reference speed of 4,000 rpm, the display would show 75%.",
    "A percentage speed always needs a defined shaft and reference.",
  );
  lesson(
    "14.3",
    "Propeller speed governing",
    7,
    "Follow a constant-speed propeller response to increased shaft power.",
    "In its governing range a constant-speed propeller changes blade angle to absorb changing engine power. The governor senses rotational speed and adjusts the blade control mechanism. Actual oil routing and fail-safe arrangements depend on the design.",
    "An increase in torque",
    "Assume an otherwise steady flight condition and a governor holding the demanded speed.",
    "Extra engine torque initially tends to increase rotational speed. A coarser blade angle increases the resisting aerodynamic torque in this operating condition.",
    "The new balance permits more power to be absorbed at the selected speed.",
    "Constant rotational speed can coexist with a change in shaft power.",
  );
  lesson(
    "14.4",
    "Starter cutout and self-sustaining speed",
    5,
    "Explain why ignition and starter disengagement are distinct events.",
    "A turbine starter supplies mechanical torque to establish airflow through the core. After combustion begins, turbine torque builds. The engine still requires enough torque to drive its compressor and accessories. Indications such as shaft speed and gas temperature describe different aspects of the start.",
    "A simplified torque balance",
    "An illustrative rotating group has a resisting torque of 100 N·m. Its turbine initially contributes 70 N·m.",
    "With an additional 50 N·m from a starter, the accelerating torque is 20 N·m.",
    "Without that starter contribution the balance would be negative. Combustion alone has yet to sustain this model.",
    "Positive turbine torque and sufficient turbine torque are different conditions. Actual limits are aircraft specific.",
  );
})();
