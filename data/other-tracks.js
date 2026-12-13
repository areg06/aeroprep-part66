(() => {
  const rotor = {
    title: "FAA · Helicopter Flying Handbook, chapters 2–4",
    url: "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/helicopter_flying_handbook",
  };
  const engine = {
    title: "FAA · Aviation Maintenance Technician Handbook, Powerplant",
    url: "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/faa-h-8083-32b-aviation-maintenance-technician",
  };
  const piston = {
    title: "FAA · Pilot’s Handbook of Aeronautical Knowledge, chapter 7",
    url: "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak",
  };
  const machines = {
    title: "NASA · Electric machines in aircraft propulsion",
    url: "https://www.nasa.gov/eap-technology/electric-machines/",
  };
  const converters = {
    title: "NASA · Aircraft propulsion power converters",
    url: "https://www.nasa.gov/eap-technology/power-converters/",
  };
  const cells = {
    title: "US Department of Energy · Fuel cell systems",
    url: "https://www.energy.gov/cmei/fuels/fuel-cell-systems",
  };
  const batteries = {
    title: "US Department of Energy · Batteries",
    url: "https://www.energy.gov/science/doe-explainsbatteries",
  };
  const lesson = (title, topic, body, check, answer, ...sources) => ({
    title,
    topic,
    body,
    check,
    answer,
    sources,
  });
  const question = (module, prompt, options, answer, explanation) => ({
    module,
    prompt,
    options,
    answer,
    explanation,
  });

  window.TRACK_NOTES = {
    "B1.2":
      "Use the piston-aeroplane column for Module 11. It includes heating and ventilation and has its own systems requirements. Study piston engines in Module 16 and propellers in Module 17.",
    "B1.3":
      "Follow the helicopter systems syllabus in Module 12, including rotor controls and transmissions. Module 15 shares the B1.1 turbine-engine knowledge levels and includes turboshaft engines.",
    "B1.4":
      "Combine the helicopter systems requirements in Module 12 with the piston-engine syllabus in Module 16. Module 12 shares the B1.3 knowledge levels, including rotor tracking and vibration.",
    "B1.E":
      "For electric aeroplanes with MTOM below 5,700 kg, use the B1.E entries in Module 11, including their distinct fuel-system applicability. Module 18 calls for Level 3 knowledge across the electric power plant syllabus.",
  };

  window.STUDY_C = {
    12: [
      lesson(
        "Collective and cyclic pitch",
        "12.2 · Flight control systems",
        [
          "Imagine marking one blade and following it for a complete revolution. A collective input changes the pitch of every blade by the same amount at a given instant. A cyclic input changes blade pitch with azimuth, so a marked blade experiences a recurring pitch variation as it passes around the disc.",
          "The swashplate transmits inputs from the fixed airframe to the rotating rotor system. In a conventional arrangement a collective input moves the assembly along the mast, while a cyclic input tilts it. The combined inputs control the magnitude and direction of the rotor thrust.",
        ],
        "How would a pitch trace for one blade differ after a pure collective input and a pure cyclic input?",
        "Collective shifts the pitch of the entire trace. Cyclic introduces a pitch variation with azimuth that repeats each revolution.",
        rotor,
      ),
      lesson(
        "Lift distribution across the rotor disc",
        "12.1 · Rotary-wing aerodynamics",
        [
          "During forward flight the advancing blade moves with the forward velocity of the helicopter at the side of the disc, while the retreating blade moves against it. At corresponding blade stations the advancing side sees greater relative airspeed. With equal angles of attack this creates unequal lift.",
          "Blade flapping helps compensate. On the advancing side upward flapping reduces local angle of attack. On the retreating side downward flapping increases it. Cyclic pitch and the rotor design also influence how lift is distributed around the disc.",
        ],
        "At equal blade radius, why do the advancing and retreating sides see different airspeeds in forward flight?",
        "The forward-flight and rotational velocity components combine differently on the two sides. They add on the advancing side and oppose one another on the retreating side.",
        rotor,
      ),
      lesson(
        "Torque reaction and directional control",
        "12.2 · Flight control systems",
        [
          "A powered main rotor applies a reaction torque to the airframe. In a conventional single-main-rotor helicopter, the tail rotor produces a side force at a distance from the centre of gravity. Its yawing moment balances the main-rotor reaction in a steady hover.",
          "Yaw control changes this balance. With a variable-pitch tail rotor, a pitch change alters tail-rotor thrust. The response direction depends on the main-rotor rotation and installation. Oppositely rotating main rotors can balance torque in other helicopter layouts.",
        ],
        "How does a tail rotor produce a yawing moment?",
        "Its lateral thrust acts at a distance from the yaw axis. The product of force and perpendicular moment arm determines the moment.",
        rotor,
      ),
      lesson(
        "Transmission and the freewheeling unit",
        "12.4 · Transmission",
        [
          "The main gearbox transmits power while matching engine and rotor speeds. A reduction ratio of 10 to 1 means ten input revolutions for one output revolution. For a given transmitted power, lower speed corresponds to higher torque, with real gear losses reducing the available output.",
          "The freewheeling unit permits the rotor transmission to overrun the engine. In autorotation, airflow through the rotor sustains rotation while the engine can turn more slowly. Mechanical independence in this direction avoids forcing the rotor to drive a failed engine.",
        ],
        "A gearbox input runs at 4,800 rpm with a 12 to 1 reduction. What output speed follows?",
        "400 rpm. Divide 4,800 by 12. Gear reduction changes angular speed, while a freewheeling unit permits one-way overrunning.",
        rotor,
      ),
    ],
    16: [
      lesson(
        "Four strokes and two crankshaft revolutions",
        "16.1 · Piston-engine fundamentals",
        [
          "In a four-stroke engine a piston travels down on intake, up on compression, down on the power stroke and up on exhaust. Each stroke occupies one half-turn of the crankshaft. A complete cycle for one cylinder therefore occupies 720 degrees.",
          "In a conventional spark-ignition engine a timed spark begins combustion near the end of compression. Each cylinder has one power stroke per two crankshaft revolutions. The number of cylinders determines how many individual power strokes occur across the whole engine in that time.",
        ],
        "A four-cylinder four-stroke engine turns at 2,000 rpm. How many power strokes occur across all cylinders per minute?",
        "4,000. Each cylinder has 1,000 power strokes per minute, and four cylinders contribute.",
        engine,
        piston,
      ),
      lesson(
        "Swept volume and compression ratio",
        "16.3 · Engine construction",
        [
          "Swept volume is the change in cylinder volume as the piston travels from top dead centre to bottom dead centre. Clearance volume is the space remaining above the piston at top dead centre. Cylinder volume at bottom dead centre equals swept volume plus clearance volume.",
          "Compression ratio compares maximum cylinder volume with minimum cylinder volume. If swept volume is 540 cm³ and clearance volume is 60 cm³, the ratio is (540 + 60) / 60 = 10 to 1. This is a geometric ratio. A compression-pressure reading also depends on test conditions and cylinder sealing.",
        ],
        "A cylinder contains 560 cm³ at bottom dead centre and 70 cm³ at top dead centre. What is its compression ratio?",
        "8 to 1. The supplied bottom-dead-centre figure already includes clearance volume, so divide 560 by 70.",
        engine,
      ),
      lesson(
        "Magnetos and dual ignition",
        "16.5 · Starting and ignition systems",
        [
          "An engine-driven magneto generates the electrical energy for spark ignition from mechanical rotation. In a conventional dual-magneto installation each magneto supplies one plug in each cylinder. The two ignition paths provide redundancy and initiate combustion at two locations.",
          "The starter and ignition systems can draw energy from different sources. An aircraft electrical bus may supply a starter motor while engine-driven magnetos sustain ignition once the engine runs. Electronic ignition installations can have different supply dependencies.",
        ],
        "Why can a conventional pair of engine-driven magnetos continue to provide ignition after loss of the main electrical bus?",
        "Each generates its own ignition energy from engine rotation. Its spark supply is independent of normal bus power.",
        engine,
        piston,
      ),
      lesson(
        "Turbocharging and heat removal",
        "16.7 · Supercharging and turbocharging",
        [
          "In a turbocharged piston engine the exhaust turbine drives a compressor that raises induction-air pressure. A wastegate controls the fraction of exhaust flow that bypasses the turbine. This gives the system a means of regulating compressor drive and manifold pressure.",
          "Compression also heats the air. An intercooler transfers heat out of the charge before it enters the engine. At the same absolute pressure, cooler air has greater density. The charge air passes through the compressor and intercooler, while a separate exhaust stream drives the turbine.",
        ],
        "With other conditions unchanged, what is the initial effect of sending more exhaust around the turbine?",
        "Less exhaust energy reaches the turbine. Compressor drive and the tendency to produce boost decrease.",
        piston,
        engine,
      ),
    ],
    18: [
      lesson(
        "From electrical input to shaft power",
        "18.1 · Fundamentals",
        [
          "In a battery-electric installation using an AC motor, the battery supplies DC power. The inverter switches that input to supply controlled phase currents. Electromagnetic torque turns the motor shaft, and the propeller transfers momentum to the surrounding air.",
          "At steady conditions motor efficiency is shaft output power divided by electrical input power. For a motor receiving 80 kW and delivering 72 kW, efficiency is 90%. The remaining 8 kW is lost, principally as heat. Account for each component separately when measuring the efficiency of a complete drive.",
        ],
        "A motor has an electrical input of 60 kW and shaft output of 54 kW. What are the efficiency and loss?",
        "90% efficiency and 6 kW loss. Divide output by input for efficiency and subtract output from input for loss.",
        machines,
        converters,
      ),
      lesson(
        "Interpreting power and energy figures",
        "18.2 · Engine performance",
        [
          "Power describes the rate of energy transfer. A power rating in kilowatts tells you how rapidly energy is delivered at a given operating point. Energy in kilowatt-hours describes a quantity accumulated over time. For constant power, energy equals power multiplied by time in hours.",
          "A classroom load drawing 36 kW for 15 minutes uses 36 × 0.25 = 9 kWh. In an aircraft, usable energy, temperature limits, reserves, auxiliary loads and conversion losses affect endurance. A simple division of battery nameplate energy by motor shaft power omits those factors.",
        ],
        "At a constant battery output of 40 kW, how much electrical energy leaves the battery in 18 minutes?",
        "12 kWh. Convert 18 minutes to 0.3 hours and multiply by 40 kW.",
        batteries,
        machines,
      ),
      lesson(
        "Battery assemblies and the DC bus",
        "18.4.1 · Batteries and accessories",
        [
          "For identical cells, a series string adds cell voltages while retaining the ampere-hour capacity of one cell. Parallel strings share the load and add their ampere-hour capacities while retaining the string voltage. Nominal energy in watt-hours can be estimated from nominal voltage multiplied by ampere-hours.",
          "For example, four ideal 3 V, 2 Ah cells in series form a 12 V, 2 Ah string. A second identical string in parallel gives 12 V, 4 Ah and about 48 Wh nominal. A real pack’s available energy depends on cell condition, temperature, discharge rate and permitted voltage limits.",
        ],
        "Two identical 100 V, 20 Ah strings are connected in parallel. What are the ideal nominal voltage, capacity and energy?",
        "100 V, 40 Ah and 4,000 Wh. Parallel connection adds capacity at unchanged voltage.",
        batteries,
      ),
      lesson(
        "Fuel cells and electrical conversion",
        "18.4.2 · Fuel cells and accessories",
        [
          "A hydrogen fuel cell supplies DC electrical output by an electrochemical reaction involving hydrogen and oxygen. A stack connects individual cells to obtain a useful voltage. The installation also manages reactant delivery, heat and water.",
          "A stack’s output varies with operating conditions. Conversion equipment can regulate a DC bus or feed an inverter for an AC propulsion motor. Follow the energy from reactants to electrical output and then to shaft work. A fuel cell uses externally supplied reactants, while a rechargeable battery stores energy within its cells.",
        ],
        "Why might an AC motor installation with a fuel-cell source require an inverter?",
        "The fuel-cell stack produces DC electricity. The inverter supplies the controlled AC required by the motor.",
        cells,
        converters,
      ),
    ],
  };

  window.EXTRA_QUESTIONS = [
    question(
      12,
      "In a conventional rotor head, which pitch change follows a pure collective input?",
      [
        "All blades receive the same pitch increment",
        "Each blade changes pitch only on the advancing side",
        "Blade pitch varies once per revolution around the disc",
      ],
      0,
      "Collective pitch changes the common pitch setting of all blades. Cyclic pitch changes with azimuth.",
    ),
    question(
      12,
      "Which assembly transmits cyclic and collective inputs from the fixed airframe to the rotating blade controls?",
      ["Freewheeling unit", "Swashplate assembly", "Tail-rotor gearbox"],
      1,
      "The stationary and rotating parts of the swashplate transmit control inputs to the rotating pitch links.",
    ),
    question(
      12,
      "At the lateral sides of the rotor disc in forward flight, which blade has the greater relative airspeed at a given radius?",
      ["The retreating blade", "Both have equal relative airspeed", "The advancing blade"],
      2,
      "On the advancing side the forward-flight component adds to the rotational velocity.",
    ),
    question(
      12,
      "What is the effect of upward flapping on the local angle of attack of an advancing blade, other conditions unchanged?",
      ["It increases the angle", "It reduces the angle", "It leaves the angle unchanged"],
      1,
      "The blade’s upward motion changes the relative airflow direction and reduces its local angle of attack.",
    ),
    question(
      12,
      "In a steady hover, how does the conventional tail rotor oppose main-rotor torque?",
      [
        "It applies a lateral force at a moment arm",
        "It increases main-rotor angular momentum",
        "It reduces engine torque to zero",
      ],
      0,
      "Tail-rotor thrust produces a yawing moment about the aircraft’s centre of gravity.",
    ),
    question(
      12,
      "A rotor gearbox receives 5,400 rpm and has a reduction ratio of 15 to 1. What is its output speed?",
      ["81,000 rpm", "5,385 rpm", "360 rpm"],
      2,
      "A reduction gives one output turn for every fifteen input turns. Divide 5,400 by 15.",
    ),
    question(
      12,
      "What does a freewheeling unit allow when the engine slows below the equivalent rotor drive speed?",
      [
        "The rotor to overrun the engine",
        "The rotor to lock to the engine",
        "The rotor to reverse its direction",
      ],
      0,
      "The one-way drive disengages in the overrun condition so the rotor can keep turning independently of the slower engine.",
    ),
    question(
      12,
      "During steady autorotation, what supplies the aerodynamic driving energy to the rotor?",
      [
        "Hydraulic energy in the swashplate",
        "Airflow through the rotor disc",
        "Stored energy in the freewheeling unit",
      ],
      1,
      "Airflow through the descending rotor produces aerodynamic driving torque that can balance resisting torque.",
    ),
    question(
      16,
      "How many crankshaft revolutions complete one operating cycle in a four-stroke engine?",
      ["One", "Two", "Four"],
      1,
      "Each of the four strokes takes half a crankshaft revolution, giving two revolutions per cycle.",
    ),
    question(
      16,
      "A six-cylinder four-stroke engine runs at 2,400 rpm. How many power strokes occur across all cylinders per minute?",
      ["1,200", "14,400", "7,200"],
      2,
      "Each cylinder has 2,400 / 2 = 1,200 power strokes per minute. Multiply by six cylinders.",
    ),
    question(
      16,
      "A cylinder has a swept volume of 450 cm³ and a clearance volume of 50 cm³. What is its compression ratio?",
      ["10 to 1", "9 to 1", "8 to 1"],
      0,
      "Use total volume at bottom dead centre divided by clearance volume. (450 + 50) / 50 = 10.",
    ),
    question(
      16,
      "Which stroke follows compression in a normally firing four-stroke spark-ignition engine?",
      ["Exhaust", "Power", "Intake"],
      1,
      "After ignition near the end of compression, gas expansion drives the piston through the power stroke.",
    ),
    question(
      16,
      "In a conventional dual-magneto system, how are two spark plugs in one cylinder normally supplied?",
      [
        "Each plug is supplied by a different magneto",
        "Both plugs are supplied by one dedicated magneto",
        "Only one plug is supplied during normal operation",
      ],
      0,
      "Separate magnetos provide independent ignition paths to each cylinder.",
    ),
    question(
      16,
      "During normal running, what provides input energy to an engine-driven magneto?",
      ["The main DC bus", "The starter battery alone", "Mechanical rotation of the engine"],
      2,
      "The magneto converts mechanical rotation to the electrical energy needed for ignition.",
    ),
    question(
      16,
      "Opening a turbocharger wastegate increases the proportion of exhaust flow that passes where?",
      ["Through the compressor", "Around the turbine", "Through the intercooler"],
      1,
      "The wastegate controls the exhaust bypass path around the turbine.",
    ),
    question(
      16,
      "At unchanged absolute pressure, how does cooling the induction air in an intercooler affect air density?",
      ["Density increases", "Density decreases", "Density remains constant"],
      0,
      "At a given pressure, air density increases as absolute temperature decreases.",
    ),
    question(
      18,
      "In a battery-electric drive with a three-phase AC propulsion motor, what is the main role of the inverter?",
      [
        "Store energy during discharge",
        "Transform shaft torque into thrust",
        "Convert DC into controlled AC",
      ],
      2,
      "The inverter switches the DC input to provide the motor with the required phase currents.",
    ),
    question(
      18,
      "A motor receives 50 kW and delivers 46 kW to its shaft. What is its efficiency?",
      ["92%", "108.7%", "8%"],
      0,
      "Efficiency is output divided by input. 46 / 50 × 100 = 92%.",
    ),
    question(
      18,
      "A DC bus delivers a constant 24 kW for 25 minutes. What energy does it deliver?",
      ["600 kWh", "10 kWh", "0.96 kWh"],
      1,
      "25 minutes equals 25/60 hours. Multiply by 24 kW to get 10 kWh.",
    ),
    question(
      18,
      "A motor delivers 72 kW at 90% efficiency. What electrical input power does it require?",
      ["64.8 kW", "7.2 kW", "80 kW"],
      2,
      "Input power equals shaft output divided by efficiency. 72 / 0.90 = 80 kW.",
    ),
    question(
      18,
      "Two identical nominal 48 V, 10 Ah packs are connected in series. What is the resulting nominal specification?",
      ["96 V, 10 Ah", "48 V, 20 Ah", "96 V, 20 Ah"],
      0,
      "Series connection adds the two pack voltages while the same current passes through both packs.",
    ),
    question(
      18,
      "A battery is rated at 200 V nominal and 30 Ah. What is its approximate nominal energy?",
      ["60 kWh", "6 kWh", "0.15 kWh"],
      1,
      "200 V × 30 Ah = 6,000 Wh. Divide by 1,000 to obtain 6 kWh.",
    ),
    question(
      18,
      "How does a hydrogen fuel-cell stack principally produce electrical power?",
      [
        "By expanding gas through turbine blades",
        "By inducing current in rotating armature windings",
        "By electrochemical reaction of supplied reactants",
      ],
      2,
      "A hydrogen fuel cell uses an electrochemical reaction to supply DC electricity.",
    ),
    question(
      18,
      "An inverter receives 100 kW at its input and supplies 96 kW to a motor. The motor delivers 90 kW at the shaft. What is the total conversion loss from inverter input to shaft?",
      ["10 kW", "6 kW", "4 kW"],
      0,
      "The inverter loses 4 kW and the motor loses 6 kW. Their sum equals the 10 kW difference between input and final output.",
    ),
  ];
})();
