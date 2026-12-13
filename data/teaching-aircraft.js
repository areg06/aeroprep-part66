/* Original worked examples, ordered to match each module's sourced lessons. */
(() => {
  function example(goal, exampleTitle, steps, takeaway) {
    return { goal, exampleTitle, steps: steps.map(([label, text]) => ({ label, text })), takeaway };
  }

  window.TEACH_AIRCRAFT = {
    9: [
      example(
        "See why resuming an interrupted task depends on a reliable record of its state.",
        "Two identical panels on a training rig",
        [
          [
            "Intention",
            "Maya plans to compare the identification marks on panels A and B. She reads A and writes its mark next to A on her worksheet.",
          ],
          [
            "Interruption",
            "A conversation draws her away before she reads B. When she returns, both panels look familiar because she saw them together. Familiarity tells her little about which mark she actually read.",
          ],
          [
            "Evidence",
            "The recorded value beside A links one observation to one panel. The empty space beside B leaves its status unresolved. A separate entry for each panel carries information that the layout alone cannot supply.",
          ],
        ],
        "An interruption breaks the link between an intention and the last action completed. A record can preserve that link.",
      ),
      example(
        "Connect time awake and circadian timing to variation in attention.",
        "The same drawing at two different times",
        [
          [
            "Body clock",
            "A learner normally sleeps at night. At 04:00 their internal daily rhythm still favours sleep, even under bright hangar lighting.",
          ],
          [
            "Time awake",
            "If they woke at 14:00 the previous day, they have been awake for fourteen hours. The pressure to sleep has developed during those hours.",
          ],
          [
            "Performance",
            "While comparing part numbers, they spot one obvious mismatch and overlook the next. Brief periods of good performance can occur alongside lapses. One successful comparison gives little evidence about sustained alertness.",
          ],
        ],
        "Fatigue varies during a shift. Sleep history, time of day and the demands of the task all help explain performance.",
      ),
      example(
        "Recognise the pieces of information that let a second person reconstruct task status.",
        "A handover on a cabin-door trainer",
        [
          [
            "Work identity",
            "Two training rigs have similar doors. A note identifies rig B, its aft door and the relevant worksheet. Both groups can now refer to the same physical item and record.",
          ],
          [
            "Work state",
            "The outgoing group records that the handle is fitted and the movement demonstration remains open. The incoming group can distinguish the installed condition from the unfinished demonstration.",
          ],
          [
            "Shared understanding",
            "The incoming group describes the outstanding demonstration in its own words. The outgoing group confirms the meaning before leaving. The worksheet preserves the agreed status after the conversation.",
          ],
        ],
        "A handover connects an identifiable item, its documented condition and the work that still belongs to the next shift.",
      ),
      example(
        "Distinguish an error in carrying out an intention from an error in the underlying plan.",
        "Three different routes to a wrong entry",
        [
          [
            "A slip",
            "A learner intends to enter 28 in the left column and types it into the adjacent column. Separating the fields visually would make the intended target easier to select.",
          ],
          [
            "A lapse",
            "Another learner intends to record the value after lunch and forgets. A visible pending entry would preserve the unfinished action across the break.",
          ],
          [
            "A mistake",
            "A third learner deliberately enters the value in the wrong column because they misunderstand the heading. An example explaining that heading addresses the faulty interpretation.",
          ],
        ],
        "Similar-looking errors can arise through different mechanisms. An effective change addresses the mechanism that produced the error.",
      ),
    ],
    10: [
      example(
        "Understand how an individual's licence and an organisation's authorisation jointly limit certification.",
        "Two aircraft types on one licence",
        [
          [
            "Personal scope",
            "A technician holds a valid B1 licence endorsed for two fictional aircraft types, Alpha and Beta. These endorsements establish the aircraft types considered under the relevant licence privileges.",
          ],
          [
            "Company scope",
            "A Part-145 organisation maintains both types. Its written certification authorisation for this technician covers specified work on Alpha. Beta falls outside that individual authorisation.",
          ],
          [
            "Result",
            "A release for Alpha can be considered within the overlapping scope, subject to all applicable conditions. The Beta endorsement alone does not grant company signing authority for Beta.",
          ],
        ],
        "A Part-145 release depends on the organisation’s approval, the individual’s licence privileges and the individual’s current authorisation.",
      ),
      example(
        "Identify the distinction between proving serviceability and tracing an avionics fault.",
        "Two branches in a fictional display-unit record",
        [
          [
            "Specified test",
            "After a permitted task, the applicable data describes a simple test with a clear pass or fail indication. Assume that the test meets the simple-test criteria in the Part-66 guidance.",
          ],
          [
            "Serviceability",
            "A pass establishes the specified aspect of serviceability. This fits the B1 avionics provision when the work requires no troubleshooting and the other authorisation conditions are met.",
          ],
          [
            "Fault isolation",
            "A fail leaves the cause unknown. Distinguishing a sensor fault from a wiring fault by interpreting several signals is troubleshooting. That investigation falls outside the B1 simple-test avionics provision.",
          ],
        ],
        "The B1 avionics boundary depends on the task, the test required to prove serviceability and whether fault isolation is involved.",
      ),
      example(
        "Read applicability and compliance time as two separate parts of an airworthiness directive.",
        "A fictional inspection interval",
        [
          [
            "Applicability",
            "A classroom directive describes Model A aircraft with bracket P installed. One Model A carries P and another carries Q. The installation record determines which aircraft meets both conditions.",
          ],
          [
            "First deadline",
            "Assume the text requires an inspection within 100 flight hours after its effective date. The applicable aircraft had 2,300 flight hours on that date. Under this example its first deadline is 2,400 hours.",
          ],
          [
            "Repetition",
            "The fictional text also specifies repeats within 50 hours of the previous inspection. If the first inspection occurs at 2,370 hours, the next falls due at 2,420. Each interval starts from the event named in the directive.",
          ],
        ],
        "A compliance calculation needs the applicable configuration, the unit of time and the event from which the interval runs.",
      ),
      example(
        "Connect a manual's revision status with the configuration covered by a particular instruction.",
        "One current manual, two equipment configurations",
        [
          [
            "Revision",
            "A training library contains revision 12 of a fictional equipment manual. The controlled index identifies revision 12 as current. That settles the revision question for this example.",
          ],
          [
            "Effectivity",
            "Within revision 12, one illustration applies before modification X and another applies after it. The word effectivity identifies the equipment or configuration to which material applies.",
          ],
          [
            "Traceability",
            "The aircraft record in the example identifies modification X as embodied. That fact links this aircraft to the post-modification illustration. A reference to revision 12 alone leaves the illustration choice unresolved.",
          ],
        ],
        "Current data and applicable data answer different questions. A sound task reference establishes both.",
      ),
    ],
    11: [
      example(
        "Trace the route of a structural load through skin and reinforcement around an opening.",
        "A window interrupts a fuselage skin panel",
        [
          [
            "Intact skin",
            "Cabin pressure pushes outward on a curved fuselage wall. In a continuous shell, tension in the skin helps contain that pressure around the circumference.",
          ],
          [
            "Opening",
            "At a window cut-out, a strip of skin that once could have carried tension is absent. Load reaching the edge must travel through neighbouring material and the structure surrounding the opening.",
          ],
          [
            "Reinforcement",
            "A reinforced surround and its attachments carry load around the opening and transfer it back into the shell. This explains why a small window affects a larger region of structure.",
          ],
        ],
        "The shape of an opening and the structure around it influence how loads travel through a stressed skin.",
      ),
      example(
        "Relate differential lift to roll about the aeroplane’s longitudinal axis.",
        "A rolling moment on a simple wing model",
        [
          [
            "Balanced wings",
            "A symmetric model initially has equal lift on both sides. The upward forces act at equal distances from the centreline and their rolling moments cancel.",
          ],
          [
            "Lift changes",
            "In a simplified instant, aileron deflection increases left-wing lift by 100 N and decreases right-wing lift by 100 N. The total lift change is zero, but the changes favour the same direction of roll.",
          ],
          [
            "Moment",
            "With each change acting 3 m from the centreline, each contributes 300 N·m. Together they produce a 600 N·m rolling moment that raises the left wing and lowers the right.",
          ],
        ],
        "Redistributing a force can produce rotation even when the total force stays constant.",
      ),
      example(
        "Separate a change in cabin pressure from a change in fuselage pressure loading.",
        "A cabin holds the same pressure during a climb",
        [
          [
            "Initial condition",
            "A classroom model has cabin absolute pressure of 80 kPa and outside absolute pressure of 65 kPa. The pressure difference across its wall is 15 kPa.",
          ],
          [
            "Outside change",
            "As the model climbs, outside pressure falls to 45 kPa. Assume cabin pressure stays at 80 kPa. Cabin altitude stays the same because it corresponds to that unchanged cabin pressure.",
          ],
          [
            "Wall loading",
            "The difference is now 80 − 45 = 35 kPa. A one-square-metre wall area would experience an ideal outward pressure force of 35,000 N at this condition.",
          ],
        ],
        "Cabin altitude follows cabin absolute pressure. The structural pressure load follows the difference between cabin and outside pressure.",
      ),
      example(
        "Calculate the ideal output force when both sides of a hydraulic piston are pressurised.",
        "Opposing forces in a model actuator",
        [
          [
            "Cap side",
            "The cap side sees 2 MPa gauge pressure over 10 cm². One MPa acting on one cm² produces 100 N, so this face develops 2 × 10 × 100 = 2,000 N.",
          ],
          [
            "Rod side",
            "The rod occupies part of the opposite face. Its effective area is 6 cm² and its return pressure is 0.5 MPa gauge. This face develops 0.5 × 6 × 100 = 300 N in the opposite direction.",
          ],
          [
            "Net output",
            "The opposing forces give 2,000 − 300 = 1,700 N toward extension before friction. Each face used its own pressure and exposed area.",
          ],
        ],
        "Net actuator force is the difference between the two pressure forces. The rod area and the return pressure can both matter.",
      ),
    ],
    12: [
      example(
        "Read collective and cyclic pitch as different patterns across a rotor revolution.",
        "Four blade-pitch readings on a classroom rotor",
        [
          [
            "Mean pitch",
            "Imagine a marked blade at four evenly spaced positions. Readings of 6°, 6°, 6° and 6° describe a constant pitch throughout this idealised revolution.",
          ],
          [
            "Collective change",
            "Raising every reading by 2° gives 8°, 8°, 8° and 8°. The mean rises to 8° and the readings remain equal around the disc.",
          ],
          [
            "Cyclic change",
            "A separate example has readings of 8°, 10°, 8° and 6°. Their mean is still 8°, while the periodic pitch variation changes the distribution of blade loading around the rotor.",
          ],
        ],
        "Collective sets a shared pitch offset. Cyclic introduces a variation tied to the blade’s position around the disc.",
      ),
      example(
        "Use relative velocity to explain why a rotor needs a means of balancing lift in forward flight.",
        "One blade station on opposite sides of the disc",
        [
          [
            "Rotational speed",
            "At a chosen radius the blade travels through the air at 150 m/s in hover in this simplified model. Ignore inflow and blade flapping for the initial comparison.",
          ],
          [
            "Forward speed",
            "With 30 m/s forward motion, the local speeds at the directly advancing and retreating positions are about 180 m/s and 120 m/s. The blade encounters different relative velocities at the same radius.",
          ],
          [
            "Aerodynamic effect",
            "At equal density and lift coefficient the local lift ratio would be 180² / 120² = 2.25. Actual flapping and cyclic pitch change the local angles of attack and redistribute lift.",
          ],
        ],
        "Dissymmetry of lift begins with unequal relative velocities. Rotor motion and blade pitch modify the loading that those velocities would otherwise produce.",
      ),
      example(
        "Connect a tail rotor's side force and its lever arm to the yawing moment.",
        "Balancing torque in an ideal steady hover",
        [
          [
            "Reaction",
            "A single main rotor imposes a 4,000 N·m reaction moment on the fuselage in a teaching model. Steady heading requires an equal opposing yawing moment.",
          ],
          [
            "Lever arm",
            "The tail rotor’s side force acts at a perpendicular distance of 5 m from the yaw axis. Moment equals force multiplied by this distance.",
          ],
          [
            "Balance",
            "A side force of 4,000 / 5 = 800 N gives the required opposing moment. The example balances rotation about the yaw axis. The lateral force also enters the aircraft’s separate force balance.",
          ],
        ],
        "A small force acting far from an axis can balance a much larger torque. Both direction and lever arm determine its effect.",
      ),
      example(
        "Explain the different roles of a speed-reduction gearbox and a freewheeling unit.",
        "Following speed through a model transmission",
        [
          [
            "Gear ratio",
            "An ideal input shaft turns at 4,000 rpm and drives a 10-to-1 reduction. The output turns at 400 rpm because each output revolution requires ten input revolutions.",
          ],
          [
            "Torque",
            "With no losses and a steady load, input and output power are equal. Since shaft power equals torque times angular speed, one tenth of the speed corresponds to ten times the torque.",
          ],
          [
            "Overrun",
            "If the engine side slows while the rotor side retains speed, a freewheeling unit can disengage the driving connection. The rotor can then turn independently of the slower engine.",
          ],
        ],
        "The gears match shaft speeds and torques during drive. The freewheeling unit permits the transmission to overrun its engine.",
      ),
    ],
    15: [
      example(
        "Follow energy in two directions through a gas turbine, along the gas path and back through a shaft.",
        "An energy account for a simple engine core",
        [
          [
            "Compression",
            "The compressor adds shaft work to the incoming air. In an illustrative energy account it needs 240 kW to sustain its operating point. Both total pressure and total temperature rise through the compressor.",
          ],
          [
            "Heat addition",
            "Fuel releases chemical energy in the combustor. The hot gas entering the turbine carries enough energy to drive the compressor and supply energy farther downstream.",
          ],
          [
            "Shaft balance",
            "Suppose the turbine extracts 250 kW, with 240 kW used by the compressor and 10 kW absorbed by accessories and mechanical losses. The shaft can then maintain steady speed. The exhaust can still carry energy into the nozzle.",
          ],
        ],
        "The turbine drives the compressor through a shaft while exhaust energy continues downstream. The shaft connections explain how an engine core sustains its own compression.",
      ),
      example(
        "Relate bypass ratio to how much air each stream accelerates.",
        "Following a 180 kg/s turbofan airflow",
        [
          [
            "Flow split",
            "A fictional fan handles 180 kg of air each second. If 30 kg/s enters the core, the remaining 150 kg/s passes through the bypass duct.",
          ],
          [
            "Ratio",
            "Dividing 150 by 30 gives a bypass ratio of 5. This describes the relative mass flows. It does not specify the exit speeds of either stream.",
          ],
          [
            "Momentum",
            "Suppose the bypass air gains 30 m/s of axial speed. With equal inlet and exit reference pressure, its ideal momentum contribution is 150 × 30 = 4,500 N. The core stream contributes separately.",
          ],
        ],
        "Thrust depends on a change of momentum. A large bypass stream can contribute substantial thrust with a modest increase in speed.",
      ),
      example(
        "Recognise which compressor row adds shaft work and which row prepares flow for the next stage.",
        "A parcel of air crossing two blade rows",
        [
          [
            "Moving row",
            "A rotor blade moves through the air and changes its direction and energy. The shaft supplies the work. A rise in total temperature represents the added energy in an approximately adiabatic compressor.",
          ],
          [
            "Fixed row",
            "The following stator is attached to the casing. Its vanes guide and diffuse the moving air. As the flow slows, part of its kinetic energy becomes a rise in static pressure.",
          ],
          [
            "Next stage",
            "The stator discharges the air at a direction suited to the next rotor. It supplies no shaft power. Aerodynamic losses can reduce total pressure even while static pressure rises across the stator.",
          ],
        ],
        "Static pressure reflects local flow conditions. Total quantities help track the work supplied to the compressor and the losses along the way.",
      ),
      example(
        "Relate a turbine temperature reading to the station at which energy is being measured.",
        "Two thermometers along a gas path",
        [
          [
            "Upstream station",
            "In a simplified engine model the mixed gas enters the turbine at a total temperature of 1,300 K. The combustor air distribution affects the temperature pattern entering this station.",
          ],
          [
            "Expansion",
            "The gas expands through the turbine and transfers energy to the shaft. Assume its total temperature at the exit is 1,000 K. The gas has undergone a 300 K total-temperature drop.",
          ],
          [
            "Interpretation",
            "The two temperatures describe different stations at the same operating point. A displayed exhaust-temperature value therefore requires its location and engine-specific reference to give it meaning.",
          ],
        ],
        "A turbine temperature indication describes the gas at a defined station. Energy extraction changes its temperature as it travels through the engine.",
      ),
      example(
        "Trace a turboprop's output from combustion gas to propeller torque.",
        "A free power turbine and its gearbox",
        [
          [
            "Gas generator",
            "A compressor, combustor and turbine form a gas generator. The gas-generator turbine drives its own compressor and discharges an energetic gas stream toward a separate power turbine.",
          ],
          [
            "Power turbine",
            "The stream expands through the power turbine and turns its shaft. The two turbines interact through the gas flow, so they can rotate at different speeds.",
          ],
          [
            "Propeller output",
            "Assume the power turbine sends 500 kW to a gearbox that transmits 98% of its input. The propeller shaft receives 490 kW at lower speed and correspondingly greater torque than the turbine shaft.",
          ],
        ],
        "The gas path links the turbines. The reduction gearbox connects the power turbine to the propeller and matches their shaft speeds.",
      ),
    ],
    16: [
      example(
        "Relate crankshaft speed to the number of power strokes produced by a four-stroke engine.",
        "Counting combustion events in a four-cylinder engine",
        [
          [
            "One cylinder",
            "One revolution moves a piston through two strokes. Each cylinder needs two complete revolutions for intake, compression, power and exhaust.",
          ],
          [
            "One minute",
            "At 2,400 rpm each cylinder completes 2,400 / 2 = 1,200 cycles per minute. In this normally firing engine, each cycle includes one power stroke.",
          ],
          [
            "Whole engine",
            "Four cylinders deliver 4 × 1,200 = 4,800 power strokes per minute, or 80 per second. A flywheel and rotating parts help smooth the torque between the individual power strokes.",
          ],
        ],
        "Crankshaft revolutions count shaft motion. The four-stroke cycle and the number of cylinders determine how many power strokes occur.",
      ),
      example(
        "Distinguish swept volume from the total cylinder volume used to calculate compression ratio.",
        "A section drawing with two labelled volumes",
        [
          [
            "Minimum volume",
            "A fictional cylinder holds 50 cm³ above its piston at top dead centre. This clearance volume remains when the piston reaches the top of its travel.",
          ],
          [
            "Maximum volume",
            "The piston sweeps through another 400 cm³ between its two dead centres. At bottom dead centre the cylinder therefore contains 450 cm³.",
          ],
          [
            "Ratio",
            "Maximum volume divided by minimum volume is 450 / 50 = 9. The geometric compression ratio is 9 to 1. It describes the change in available space over the stroke.",
          ],
        ],
        "The numerator includes both swept volume and clearance volume. The denominator is the remaining clearance volume.",
      ),
      example(
        "Follow the energy path to the two plugs in each cylinder of a conventional dual-magneto engine.",
        "Mapping a four-cylinder ignition system",
        [
          [
            "Mechanical input",
            "Engine rotation drives magnetos A and B. Each magneto uses a changing magnetic field to produce the electrical energy needed for ignition.",
          ],
          [
            "Distribution",
            "In this conventional layout, A serves one plug in each of four cylinders. B serves the other plug in each cylinder. Each magneto therefore serves four plugs, for eight plugs in total.",
          ],
          [
            "Combustion",
            "With both paths operating, two sparks start flame fronts at separate locations in each cylinder. If one entire path becomes unavailable, the other path still reaches every cylinder in this layout.",
          ],
        ],
        "Ignition redundancy follows from the distribution of two independent paths across the cylinders.",
      ),
      example(
        "Explain why a turbocharged engine compresses its induction air and can then cool it.",
        "Cooling a compressed air charge",
        [
          [
            "Energy transfer",
            "Exhaust gas expands through the turbocharger turbine. A shaft transfers work to the compressor in the induction path. The two gases remain in separate passages.",
          ],
          [
            "Compression",
            "The compressor raises induction pressure and heats the air. In a classroom calculation, assume the charge reaches an absolute temperature of 360 K at the cooler inlet.",
          ],
          [
            "Cooling",
            "Suppose cooling lowers the temperature to 320 K with negligible pressure change. For ideal air at fixed pressure, density varies inversely with absolute temperature. The density ratio is 360 / 320 = 1.125, an increase of 12.5%.",
          ],
        ],
        "Compression raises pressure and temperature together. Heat removal can increase the mass of air held in a given volume at the same pressure.",
      ),
    ],
    17: [
      example(
        "Relate the angle of the local airflow to the geometry of a twisted propeller blade.",
        "Comparing two sections of the same blade",
        [
          [
            "Speed around the hub",
            "At the same rpm, a section twice as far from the hub travels twice as far each revolution. Its tangential speed is twice as great.",
          ],
          [
            "Flow angle",
            "Imagine tangential speeds of 60 and 120 m/s with axial flow of 30 m/s at both sections. The flow angles to the plane of rotation are approximately arctan(30/60) = 26.6° and arctan(30/120) = 14.0°.",
          ],
          [
            "Blade twist",
            "For a 4° local angle of attack in this simplified flow, the corresponding blade angles would be about 30.6° and 18.0°. The larger inner angle illustrates why the blade is twisted.",
          ],
        ],
        "Blade twist accommodates the changing direction of relative airflow along the radius.",
      ),
      example(
        "Follow a speed error through the feedback loop of a constant-speed propeller.",
        "A speed increase after a small torque change",
        [
          [
            "Disturbance",
            "Assume a propeller is governing steadily at 2,000 rpm. A small rise in engine torque initially gives the shaft more driving torque than the propeller absorbs, so rpm begins to increase.",
          ],
          [
            "Correction",
            "The governor senses the speed increase. Within the normal governing range it commands a greater blade angle. At this operating point the blades absorb more torque.",
          ],
          [
            "New balance",
            "As the speed returns to the selected value, the torque mismatch disappears. The propeller can hold the original rpm at a different blade angle and shaft torque.",
          ],
        ],
        "A governor controls speed by varying the aerodynamic load on the engine. Constant speed can coexist with changing power.",
      ),
      example(
        "Trace the energy transfer that makes a windmilling propeller a source of drag.",
        "A propeller driven by the passing air",
        [
          [
            "Powered condition",
            "A shaft normally supplies torque to the blades. They accelerate air and can produce forward thrust. Energy flows from the engine into the moving air.",
          ],
          [
            "Windmilling condition",
            "When the passing air drives the propeller and the attached engine, aerodynamic torque supplies mechanical work to the rotating assembly. That energy extraction contributes drag on the aeroplane.",
          ],
          [
            "Feathered condition",
            "In a feathering design, a high blade-angle setting brings the blades closer to alignment with the oncoming axial air. This can reduce windmilling and the associated drag.",
          ],
        ],
        "The direction of mechanical energy transfer helps explain the difference between a propeller producing thrust and one producing windmilling drag.",
      ),
      example(
        "Distinguish blade-tip geometry from the distribution of rotating mass.",
        "Two apparently identical model blades",
        [
          [
            "Observed track",
            "Both tips pass a reference mark in the same plane. That observation describes the geometry of their paths.",
          ],
          [
            "Mass distribution",
            "Now imagine a small mass added inside one blade without changing its shape. Its tip can still follow the same path, while the rotating mass distribution becomes unequal.",
          ],
          [
            "Rotation",
            "An unbalanced mass produces a rotating force on the supports. For a fixed mass and radius its magnitude scales with the square of angular speed, so doubling speed gives four times the force.",
          ],
        ],
        "A matching track does not establish balance. Track measures geometry and imbalance depends on the distribution of mass about the rotation axis.",
      ),
    ],
    18: [
      example(
        "Account for conversion losses between battery electrical power and motor shaft power.",
        "A 100 kW electrical input shared across two conversion stages",
        [
          [
            "Inverter",
            "The battery supplies 100 kW DC to an inverter. At 96% efficiency the inverter delivers 96 kW of electrical power to its AC motor.",
          ],
          [
            "Motor",
            "If motor efficiency is 90% at this operating point, the shaft delivers 0.90 × 96 = 86.4 kW. The motor accounts for 9.6 kW of loss.",
          ],
          [
            "System",
            "Total loss is 4 + 9.6 = 13.6 kW. Overall efficiency is 0.96 × 0.90 = 86.4%. The product is appropriate because the motor receives the inverter’s output.",
          ],
        ],
        "Each stage acts on the power it actually receives. Multiplying stage efficiencies gives the overall conversion efficiency.",
      ),
      example(
        "Read an energy total from a changing electrical load.",
        "Two operating periods on a laboratory motor",
        [
          [
            "First period",
            "A DC supply delivers 60 kW for 6 minutes. Six minutes is 0.10 hours, so this period transfers 60 × 0.10 = 6 kWh.",
          ],
          [
            "Second period",
            "The supply then delivers 24 kW for 15 minutes. This period adds 24 × 0.25 = 6 kWh, the same energy at a lower rate.",
          ],
          [
            "Total",
            "Across 21 minutes, the supply has delivered 12 kWh. On a power-versus-time plot this total is the area underneath the two horizontal segments.",
          ],
        ],
        "Power describes a rate at a moment. Energy combines the power level with the time spent at that level.",
      ),
      example(
        "Translate a conceptual series-and-parallel cell diagram into voltage, capacity and nominal energy.",
        "Reading a six-cell laboratory pack diagram",
        [
          [
            "One string",
            "The diagram shows three identical 4 V, 2 Ah cells in series. Their voltages add, giving a nominal 12 V string. The same current passes through all three cells, so its capacity is 2 Ah.",
          ],
          [
            "Two strings",
            "A second identical string is shown in parallel. Both share the nominal 12 V terminal voltage, while their capacities add to 4 Ah.",
          ],
          [
            "Energy account",
            "The nominal pack energy is 12 V × 4 Ah = 48 Wh. Summing six individual cell energies gives the same figure, 6 × 4 V × 2 Ah = 48 Wh. Actual usable energy depends on operating limits.",
          ],
        ],
        "Series connection changes voltage and parallel connection changes ampere-hour capacity. Either representation preserves the nominal energy of the cells.",
      ),
      example(
        "Distinguish a fuel cell’s chemical energy supply, its electrical output and the motor’s mechanical output.",
        "An energy budget from hydrogen to a shaft",
        [
          [
            "Reactants",
            "Hydrogen and oxygen enter a fuel-cell system. Their electrochemical reaction supplies a DC output, with water and heat among the products. Fuel storage and the stack are different parts of the energy path.",
          ],
          [
            "Electrical bus",
            "Assume the system supplies 55 kW at its external DC terminals after its own auxiliaries have been supplied. A converter delivering 95% of that power passes 52.25 kW to the motor.",
          ],
          [
            "Shaft",
            "At 90% motor efficiency the shaft receives about 47.0 kW. The ratio 47.0 / 55 describes conversion downstream of the DC terminals. Calculating efficiency from the fuel requires the chemical energy input as well.",
          ],
        ],
        "An efficiency figure makes sense only when its input and output boundaries are stated.",
      ),
    ],
  };
})();

(() => {
  const textSource = (title, url) => ({ title, url });
  const faa = "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/";
  const airframe = textSource(
    "FAA · Aviation Maintenance Technician Handbook, Airframe",
    faa + "FAA-H-8083-31B_Aviation_Maintenance_Technician_Handbook.pdf",
  );
  const powerplant = textSource(
    "FAA · Aviation Maintenance Technician Handbook, Powerplant",
    "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/faa-h-8083-32b-aviation-maintenance-technician",
  );
  const helicopter = textSource("FAA · Helicopter Flying Handbook", faa + "helicopter_flying_handbook");
  const hf = textSource(
    "FAA · Human factors in aviation maintenance",
    "https://www.faa.gov/about/initiatives/maintenance_hf",
  );
  const general = textSource(
    "FAA · Aviation Maintenance Technician Handbook, General",
    faa + "amtg_handbook.pdf",
  );
  const rules = textSource(
    "EUR-Lex · Continuing airworthiness regulation",
    "https://eur-lex.europa.eu/eli/reg/2014/1321/2026-08-07/eng",
  );
  const planning = textSource(
    "EASA · Aircraft maintenance programme content",
    "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-continuing-airworthiness?erules-id=ERULES-1963177438-1029",
  );
  const design = textSource(
    "EASA · Type design and aircraft configuration",
    "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-continuing-airworthiness?erules-id=ERULES-1963177438-1031",
  );
  const electric = textSource(
    "EASA · Electric power plant syllabus guidance",
    "https://www.easa.europa.eu/en/downloads/143109/en#page=8",
  );
  const motor = textSource(
    "NASA · Electric machines",
    "https://www.nasa.gov/eap-technology/electric-machines/",
  );
  const prop = textSource(
    "FAA · Aircraft propellers",
    "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/faa-h-8083-32b-chapter-7-propellers",
  );
  const syllabus = textSource("EUR-Lex · Part-66 basic knowledge requirements, Appendix I", rules.url);

  function lesson(title, topic, goal, body, exampleTitle, steps, takeaway, sources) {
    return {
      title,
      topic,
      goal,
      body,
      exampleTitle,
      steps: steps.map(([label, text]) => ({ label, text })),
      takeaway,
      sources: [...sources, syllabus].filter((v, i, all) => all.findIndex((s) => s.url === v.url) === i),
    };
  }
  window.MORE_AIRCRAFT = {
    9: [
      lesson(
        "How team expectations influence decisions",
        "9.3 · Social psychology",
        "Recognise how group behaviour influences what an individual is willing to report.",
        [
          "A team develops habits about whose judgement carries weight, how quickly it reaches agreement and how it handles uncertainty. A new member often learns these expectations by observing colleagues before anyone states them aloud.",
          "An authority gradient describes a difference in perceived influence between people. A large difference can discourage a junior colleague from sharing an observation. The observation can be accurate even when the colleague has less experience.",
          "A shared decision improves when the team can distinguish the available evidence from its interpretation. Naming the observation, listening to each interpretation and recording an unresolved point makes uncertainty visible.",
        ],
        "Two people reading the same training drawing",
        [
          [
            "First interpretation",
            "A senior instructor calls a line a drain. A trainee notices that its symbol leads to a different legend entry.",
          ],
          [
            "Social pressure",
            "Other trainees agree quickly. Repeating their conclusion would create apparent agreement without resolving the symbol.",
          ],
          [
            "Evidence",
            "The group compares the symbol with the legend and discovers it denotes a vent. Rechecking a specific feature allows the interpretation to change without relying on seniority.",
          ],
        ],
        "A team gains information when its members can describe evidence that differs from an established view.",
        [hf, general],
      ),
      lesson(
        "Lighting, glare and visual detail",
        "9.5 · Physical environment",
        "Explain how the direction and distribution of light can change what a person sees.",
        [
          "Seeing a feature depends on contrast between that feature and its surroundings. A bright surface can still offer poor contrast between two shallow marks of nearly the same colour.",
          "Lighting direction changes the pattern of highlights and shadows. Light that falls directly back toward the observer from a glossy surface can produce glare. Light from the side can cast a shadow at a shallow change in surface height.",
          "Visibility therefore depends on the surface, the viewing position and the lighting together. An apparent absence of detail under one condition describes the view obtained under that condition.",
        ],
        "A shallow groove on a polished classroom sample",
        [
          [
            "Direct light",
            "A bright reflection from the sample overlaps a groove. The observer sees a white highlight across a broad patch.",
          ],
          [
            "Side lighting",
            "With the sample illuminated from one side, one groove edge catches the light and the opposite edge casts a small shadow.",
          ],
          [
            "Interpretation",
            "The groove stayed the same throughout. The lighting changed the local contrast that made its geometry visible.",
          ],
        ],
        "Illumination affects the evidence available to the observer. Brightness alone gives an incomplete description of visibility.",
        [general, hf],
      ),
    ],
    10: [
      lesson(
        "Type design and the individual aircraft",
        "10.6 · Certification of aircraft, parts and appliances",
        "Understand how approved design information and configuration records fit together.",
        [
          "A type design describes the configuration and design features used to demonstrate compliance with the applicable certification basis. It includes drawings and specifications and other information needed to define the approved product.",
          "Aircraft built to a common type can develop different configurations. Approved design changes may be embodied on one aircraft and absent from another. Embodiment means the change has actually been incorporated into that aircraft.",
          "A design approval describes an eligible change and its conditions. The individual aircraft records establish its identity and the modifications recorded for that aircraft. These two kinds of evidence serve different parts of a configuration decision.",
        ],
        "Two aeroplanes from one production series",
        [
          [
            "Common starting point",
            "Aircraft A and B belong to the same fictional type. Their original equipment layouts use the same baseline drawing.",
          ],
          [
            "Approved alternative",
            "An approved change defines an alternative instrument-panel installation. The change document identifies which models can receive it.",
          ],
          [
            "Individual history",
            "A’s records show that the change was embodied. B’s records show the original layout. The type name alone cannot distinguish the two interiors.",
          ],
        ],
        "A particular aircraft’s configuration combines its type design with the approved changes actually embodied on it.",
        [design],
      ),
      lesson(
        "From a maintenance programme to a due date",
        "10.7 · Continuing airworthiness",
        "Read a scheduled task by linking its interval, its units and its last recorded accomplishment.",
        [
          "An aircraft maintenance programme identifies scheduled tasks and their timing for the aircraft it covers. A task interval may use flight hours, flight cycles or calendar time. The unit reflects how the relevant exposure accumulates.",
          "A task with more than one controlling interval can become due when the first specified limit is reached. An aircraft flying many short sectors accumulates cycles differently from one flying long sectors for the same total hours.",
          "The programme specifies the task and interval. Accomplishment records supply the starting point for the next calculation. Forecasting uses these records together with expected utilisation. The applicable programme governs the actual limits.",
        ],
        "A fictional task controlled by hours and cycles",
        [
          [
            "Last record",
            "The task was completed at 2,000 hours and 1,300 cycles. Its classroom interval is 300 hours or 180 cycles, whichever comes first.",
          ],
          [
            "Due values",
            "The two limits are 2,300 hours and 1,480 cycles. At 2,190 hours and 1,460 cycles the remaining margins are 110 hours and 20 cycles.",
          ],
          [
            "Utilisation",
            "At three cycles and five flight hours each day, the cycle limit would arrive first. A change in future utilisation could change the forecast.",
          ],
        ],
        "A forecast depends on the recorded baseline and utilisation. The controlling interval remains the one specified in the applicable programme.",
        [rules, planning],
      ),
    ],
    11: [
      lesson(
        "Reading a DC bus load diagram",
        "11.6 · Electrical power",
        "Trace electrical current from a DC source through a common bus into parallel loads.",
        [
          "A bus provides a common electrical connection for several circuits. In a simple DC system it distributes supply voltage to parallel branches. A return path completes each circuit so current can flow.",
          "At a junction, the incoming current equals the sum of the outgoing currents under steady conditions. A bus can supply loads drawing different currents even when they share the same nominal voltage.",
          "Electrical power is voltage multiplied by current. This lets a reader translate a drawing that lists load powers into source current. Wiring losses, voltage variation and conversion losses can affect a real installation.",
        ],
        "Two loads supplied from a 28 V bus",
        [
          [
            "Branch currents",
            "A 140 W lamp draws 140 / 28 = 5 A. A second 280 W load draws 10 A. Assume the stated powers apply at the bus voltage.",
          ],
          ["Source current", "The common feeder carries 5 + 10 = 15 A when both branches are supplied."],
          [
            "Cross-check",
            "At 28 V, 15 A represents 420 W. It equals the combined load power of 140 + 280 W in this ideal diagram.",
          ],
        ],
        "Branch currents add at the bus. Power and current describe the same loads from two different viewpoints.",
        [airframe, general],
      ),
      lesson(
        "How an oleo strut absorbs landing energy",
        "11.13 · Landing gear",
        "Separate the spring and damping functions inside a gas-and-oil shock strut.",
        [
          "A typical oleo-pneumatic strut contains a compressible gas and hydraulic fluid. Relative movement between sliding sections shortens the strut during compression and reduces the volume available to the gas.",
          "Compressed gas stores energy and exerts a restoring force. Hydraulic fluid passing through a restriction experiences a pressure drop that opposes movement. Part of the mechanical energy becomes heat in the fluid.",
          "On extension, the gas expands and releases stored energy. Metering of the fluid controls the motion. The relative contribution of gas and fluid changes through the stroke, so the force need not stay constant.",
        ],
        "An energy balance for a model shock strut",
        [
          [
            "Input",
            "A test mass transfers 900 J of mechanical energy into a model strut during compression.",
          ],
          [
            "Storage",
            "Suppose 550 J is stored as compression energy in the gas. In a model with no other losses, the remaining 350 J has been dissipated during fluid movement.",
          ],
          [
            "Rebound",
            "The stored energy can drive extension. Further damping during extension reduces the amount returned as motion of the test mass.",
          ],
        ],
        "A gas spring stores energy and a damper dissipates it. Their combined behaviour controls compression and rebound.",
        [airframe],
      ),
    ],
    12: [
      lesson(
        "Ground effect and induced power",
        "12.1 · Rotary-wing aerodynamics",
        "Understand why a hovering rotor can require less induced power near a suitable surface.",
        [
          "A hovering rotor supports weight by giving surrounding air downward momentum. The flow through the rotor produced by the rotor itself is called induced flow. Supplying that flow requires power.",
          "A nearby surface alters the rotor wake and can reduce the induced velocity needed for a given thrust. The result is called ground effect. Its magnitude depends on rotor height, surface characteristics and the flow around the aircraft.",
          "The term induced power describes one part of the power account. Profile drag on the blades, transmission losses and other loads require power as well. A change in induced power therefore changes only part of the total.",
        ],
        "Comparing two ideal hover conditions",
        [
          [
            "Thrust",
            "Consider a teaching model with rotor thrust of 5,000 N in both conditions. The supported weight is unchanged.",
          ],
          [
            "Induced power",
            "Using the ideal relation P = thrust × induced velocity, a modelled 8 m/s gives 40 kW. A lower modelled 7 m/s gives 35 kW.",
          ],
          [
            "Meaning",
            "The example illustrates a 5 kW reduction in the induced component. Actual performance depends on the aircraft and its operating conditions.",
          ],
        ],
        "Ground effect changes the rotor’s induced flow and can reduce the power needed to produce a given hover thrust.",
        [helicopter],
      ),
      lesson(
        "Rotor speed and vibration frequency",
        "12.3 · Blade tracking and vibration analysis",
        "Translate a repeating event per rotor revolution into a frequency in hertz.",
        [
          "Frequency measures cycles per second. Rotor speed is often given in revolutions per minute. Dividing rpm by 60 gives the number of revolutions each second.",
          "An event that repeats once on each revolution has a frequency described as one per revolution. A repeating event associated equally with every blade can occur several times each revolution. A three-blade rotor passes three blade tips past a fixed observer per turn.",
          "Frequency identifies repetition rate. Amplitude describes the size of the vibration and phase describes its position in a cycle relative to a reference. Several different mechanisms may share a frequency, so a frequency label alone cannot identify the physical cause.",
        ],
        "A stationary sensor beside a three-blade rotor model",
        [
          ["Rotor rate", "A rotor turning at 360 rpm makes 360 / 60 = 6 revolutions each second."],
          [
            "Blade passages",
            "Three blades pass the sensor each turn. A pulse for each passage gives 3 × 6 = 18 pulses per second.",
          ],
          [
            "A marker",
            "A separate mark painted on one blade passes once per turn at 6 Hz. The 6 Hz timing reference and the 18 Hz passage signal come from the same rotor.",
          ],
        ],
        "The number of events per revolution and the rotational speed together determine the observed frequency.",
        [helicopter],
      ),
    ],
    15: [
      lesson(
        "Airflow and pressure recovery at an inlet",
        "15.3 · Inlet",
        "Distinguish slowing the inlet air from adding energy to it in a compressor.",
        [
          "An inlet delivers air to the engine compressor. The compressor needs an appropriate distribution of flow around its face. A simple subsonic diffuser uses an expanding passage to reduce flow speed under suitable conditions.",
          "As subsonic air slows in a diffuser, some of its kinetic energy can appear as an increase in static pressure. Total pressure is the pressure associated with bringing the moving flow to rest isentropically. It provides a way to track losses through a passive inlet.",
          "In a real inlet, friction and flow separation can reduce total pressure. Inlet pressure recovery compares available total pressure at the compressor face with the total pressure upstream. A higher recovery leaves more of the original total pressure available to the compressor.",
        ],
        "Two pressure measurements through a model inlet",
        [
          [
            "Upstream",
            "The approaching flow has 105 kPa total pressure. Assume the model has no heat addition or shaft work.",
          ],
          [
            "Compressor face",
            "At the face, total pressure is 102 kPa. The recovery is 102 / 105 ≈ 0.971, or about 97.1%.",
          ],
          [
            "Reading the result",
            "A static-pressure increase along the diffuser can accompany this total-pressure loss. A static reading and a total reading describe different flow properties.",
          ],
        ],
        "An inlet can trade speed for static pressure. Its total-pressure recovery indicates how much pressure is lost before the compressor.",
        [powerplant],
      ),
      lesson(
        "Supply and return in a dry-sump oil circuit",
        "15.10 · Lubrication systems",
        "Follow the two sides of an oil circuit and explain why both are needed.",
        [
          "In a dry-sump arrangement, a separate tank holds much of the usable oil supply. A pressure pump delivers oil to locations that need lubrication or cooling. Oil helps separate loaded surfaces and carries heat away.",
          "After use, oil collects in bearing chambers or sumps. Scavenge pumps return that oil toward the tank. The return stream can contain entrained air, so its volume flow can be greater than the flow of liquid oil alone.",
          "Pressure and scavenge flow describe different parts of the same circuit. A pressure indication at one point supplies local information. It cannot by itself describe the distribution of oil through the whole system.",
        ],
        "A mass balance on a simplified bearing chamber",
        [
          [
            "Supply",
            "Assume the pressure side delivers 2.0 kg of oil into a model chamber in one minute.",
          ],
          [
            "Return",
            "If the scavenge side removes 1.8 kg of liquid oil in that minute, 0.2 kg has accumulated there. Entrained air changes the mixture volume measured in the return line.",
          ],
          [
            "Steady operation",
            "For the amount of oil in this chamber to stay constant over time, the average liquid mass leaving must equal the liquid mass entering.",
          ],
        ],
        "Supply and scavenging complete the circulation path. A mass balance explains why the return side matters even when oil supply pressure is present.",
        [powerplant],
      ),
    ],
    16: [
      lesson(
        "How a venturi meters fuel",
        "16.4.1 · Carburettors",
        "Connect air speed, local static pressure and the movement of fuel in a simple float carburettor.",
        [
          "A venturi is a passage that narrows to a throat. In a simplified steady, subsonic flow, air speeds up through the narrowing and static pressure falls. The carburettor uses this local low-pressure region to help meter fuel.",
          "In a simple float carburettor, the float chamber maintains fuel at an approximately controlled level. The fuel discharge nozzle opens into the lower-pressure throat. Pressure differences between the chamber and the nozzle region can drive fuel through a metering jet.",
          "The jet restricts flow and the emerging fuel mixes with the airstream. Real carburettors contain additional circuits because one simple jet cannot give the required mixture across every airflow and operating condition.",
        ],
        "Two pressure regions in a transparent teaching model",
        [
          ["Chamber", "Assume the air above the model fuel surface is at 99 kPa absolute."],
          [
            "Throat",
            "The discharge opening sees 96 kPa absolute. Ignoring height differences, the 3 kPa difference favours fuel flow from the chamber toward the throat.",
          ],
          [
            "Restriction",
            "The jet limits the rate of that flow. Knowing only the pressure difference gives its direction. Calculating a flow rate would also require the jet geometry and fluid properties.",
          ],
        ],
        "The pressure difference provides the driving force for fuel flow. The metering passage helps determine how much fuel moves.",
        [powerplant],
      ),
      lesson(
        "Cooling fins and the path taken by heat",
        "16.6 · Induction, exhaust and cooling systems",
        "Trace heat from combustion gas through a cylinder head into the cooling airflow.",
        [
          "Combustion releases energy inside the cylinder. Some reaches the piston and cylinder walls. Within the metal, heat moves by conduction toward cooler regions, including the bases of cooling fins on an air-cooled cylinder.",
          "Fins expose a large surface area to moving air. Heat crosses from the fin surfaces into the air by convection. The surface temperature, airflow and available area all affect the rate of heat transfer.",
          "Baffles guide cooling air through the intended passages. Air can otherwise travel around a high-resistance fin passage. This explains how air distribution affects local temperatures even when a substantial total mass of air enters a cowling.",
        ],
        "The energy carried away by a cooling-air stream",
        [
          [
            "Mass flow",
            "A laboratory model sends 0.20 kg of air per second through a heated fin passage.",
          ],
          [
            "Temperature rise",
            "The air warms by 15 K. Taking air’s specific heat as 1.0 kJ/(kg·K), each kilogram carries away about 15 kJ.",
          ],
          [
            "Heat-transfer rate",
            "At 0.20 kg each second the stream carries about 3 kJ each second, or 3 kW. This estimate describes the heat going into that measured stream.",
          ],
        ],
        "The cooling path includes conduction through metal and convection into air. Fin area and airflow distribution influence the heat removed.",
        [powerplant],
      ),
    ],
    17: [
      lesson(
        "How a blade carries centrifugal and bending loads",
        "17.2 · Propeller construction",
        "Identify the loads a rotating propeller blade transfers to the hub.",
        [
          "A rotating blade requires an inward force to keep each portion moving on its circular path. Internal tension in the blade and the attachment at the hub provide that force. The blade root carries the contribution from mass farther outboard.",
          "Aerodynamic pressure on the blade also creates bending loads. A force applied farther from the root produces a larger bending moment there for the same force magnitude. The root must transfer these loads into the hub.",
          "In a simple rotating-mass model the radial force is proportional to mass, radius and the square of angular speed. Bending from aerodynamic loading depends separately on the force distribution and lever arms along the blade.",
        ],
        "A small mass represented at two blade stations",
        [
          [
            "First station",
            "In a simple model, 0.10 kg rotates at a radius of 0.5 m and an angular speed of 100 rad/s. The required inward force is 0.10 × 0.5 × 100² = 500 N.",
          ],
          [
            "Second station",
            "Moving that model mass to 1.0 m doubles the force to 1,000 N at the same speed.",
          ],
          [
            "Whole blade",
            "A real blade has mass distributed over its span. The attachment carries the combined effect of these contributions along with the aerodynamic loads.",
          ],
        ],
        "Mass distribution and speed determine rotational loading. Aerodynamic loads add bending that the blade and hub must also transmit.",
        [prop],
      ),
      lesson(
        "Synchronising speed and phasing blades",
        "17.4 · Propeller synchronising",
        "Distinguish matching rotation rates from controlling the relative orientation of two propellers.",
        [
          "Two propellers turning at nearly the same speed can produce sound whose level rises and falls as their periodic pressure waves move into and out of phase. A synchronising system adjusts the speed difference between propellers.",
          "Two propellers with equal rpm retain the same relative angular offset if their speeds remain exactly equal. Speed synchronisation alone permits many different offsets.",
          "A synchrophasing system also senses blade position and controls relative phase toward a chosen relationship. Depending on the installation this can improve the acoustic environment in parts of the cabin.",
        ],
        "Two three-bladed propellers on a classroom display",
        [
          [
            "Matched speeds",
            "At 1,800 rpm each propeller completes 30 turns per second. Each produces 90 blade passages per second at a fixed point.",
          ],
          [
            "Small mismatch",
            "At 1,806 rpm the second propeller makes 30.1 turns per second, giving a blade-passage frequency of 90.3 Hz. The 0.3 Hz frequency difference can produce a slow beat.",
          ],
          [
            "Fixed phase",
            "Matching the rpm removes the steady frequency difference. Holding a desired blade-position offset also requires information about the relative positions.",
          ],
        ],
        "Synchronisation controls speed difference. Synchrophasing adds control of the relative blade positions.",
        [prop],
      ),
    ],
    18: [
      lesson(
        "Reading current, torque and speed together",
        "18.5 · Engine indication systems",
        "Separate an electrical input measurement from a mechanical output measurement.",
        [
          "A DC bus voltage and current can be combined to estimate electrical input power under steady conditions. Voltage measures energy per unit charge and current measures charge flow per second. Their product gives energy transfer per second.",
          "At the motor shaft, torque is a turning moment and angular speed is the rate of rotation. Their product is mechanical power. Rpm must first be converted to radians per second when torque is in newton-metres and power is required in watts.",
          "Consistent boundaries matter when comparing two indications. DC bus readings may include auxiliaries or converter losses depending on the measurement location. The meaning of an indicated efficiency depends on the points from which the readings were taken.",
        ],
        "Comparing two ideal instrument displays",
        [
          [
            "Electrical input",
            "A model DC input reads 200 V and 50 A. Their product is 10,000 W, or 10 kW.",
          ],
          [
            "Shaft output",
            "A model shaft reads 30 N·m at 3,000 rpm. Angular speed is 3,000 × 2π / 60 ≈ 314 rad/s. Shaft power is about 9.42 kW.",
          ],
          [
            "Interpretation",
            "If both readings belong to the same drive at steady conditions, the measured input-to-shaft efficiency is about 94.2%. The remaining power is accounted for by losses within those boundaries.",
          ],
        ],
        "A power reading acquires meaning from its measurement point and units. Electrical input and mechanical output can be reconciled through an energy balance.",
        [electric, motor],
      ),
      lesson(
        "Thermal paths in an electric power plant",
        "18.6 · Power plant installation",
        "Explain how conversion losses become a cooling requirement for a propulsion installation.",
        [
          "Electric motors and inverters convert energy with high efficiency, but their losses still generate heat. Examples include resistive heating in conductors and losses in switching devices. Large power throughput can produce appreciable heat even at high efficiency.",
          "Heat moves from its source through materials and interfaces toward a heat sink or coolant. A liquid loop can carry heat to a heat exchanger, where another flow receives it. Cooling performance depends on the whole path as well as the component producing the heat.",
          "Temperature is a state measured at a location. Heat flow is a rate of energy transfer. A component undergoing a temperature rise is storing some thermal energy because the heat generated exceeds the heat leaving it during that period.",
        ],
        "A model inverter and its cooling loop",
        [
          [
            "Loss",
            "An inverter receives 40 kW and delivers 38.8 kW at a steady electrical operating point. Its loss is 1.2 kW.",
          ],
          [
            "Stored energy",
            "Suppose the model cooling path currently removes 0.8 kW. The 0.4 kW difference adds thermal energy to the inverter and its surroundings at 0.4 kJ per second.",
          ],
          [
            "Thermal balance",
            "After one minute this represents 24 kJ of stored heat under the stated conditions. A steady temperature would require an equal rate of heat generation and removal across the chosen boundary.",
          ],
        ],
        "Thermal design follows the power lost during conversion and the path available to carry that heat away.",
        [electric, motor],
      ),
    ],
  };
})();
