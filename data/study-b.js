(() => {
  const rules = {
    title: "EUR-Lex · Regulation (EU) No 1321/2014, Annexes II and III",
    url: "https://eur-lex.europa.eu/eli/reg/2014/1321/2026-08-07/eng",
  };
  const humanFactors = {
    title: "FAA · Human factors in aviation maintenance",
    url: "https://www.faa.gov/about/initiatives/maintenance_hf",
  };
  const fatigue = {
    title: "FAA · Maintainer Fatigue Risk Management, AC 120-115",
    url: "https://www.faa.gov/regulations_policies/advisory_circulars/index.cfm/go/document.information/documentID/1030271",
  };
  const airframe = {
    title: "FAA · Aviation Maintenance Technician Handbook, Airframe",
    url: "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/FAA-H-8083-31B_Aviation_Maintenance_Technician_Handbook.pdf",
  };
  const controls = {
    title: "FAA · Pilot’s Handbook of Aeronautical Knowledge, chapter 6",
    url: "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak",
  };
  const propeller = {
    title: "FAA · Powerplant handbook, chapter 7, Propellers",
    url: "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/faa-h-8083-32b-chapter-7-propellers",
  };
  const powerplant = {
    title: "FAA · Aviation Maintenance Technician Handbook, Powerplant",
    url: "https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/faa-h-8083-32b-aviation-maintenance-technician",
  };
  const lesson = (title, topic, body, check, answer, ...sources) => ({
    title,
    body,
    check,
    answer,
    topic,
    sources,
  });

  window.STUDY_B = {
    9: [
      lesson(
        "Attention, interruptions and omission errors",
        "9.2 · Human performance and limitations",
        [
          "An interruption creates a second memory task. As well as remembering the maintenance action, the technician must remember where to resume it. A familiar sequence can make the next action feel obvious even when a step remains incomplete.",
          "Consider a task card with several identical connectors. After answering a call, a technician can recognise every connector and still misremember which one was checked. Recording progress against distinct identifiers gives the next decision an observable basis. An uncertain completion status needs clarification under the organisation’s procedure.",
        ],
        "Why might recognising a familiar installation fail to prevent a missed check?",
        "Recognition tells you what the installation is. It does not establish which individual steps have been completed. A recorded checkpoint and the applicable work instructions help recover the task state.",
        humanFactors,
      ),
      lesson(
        "Fatigue and performance variability",
        "9.4 · Factors affecting performance",
        [
          "Two influences on alertness are accumulated time awake and the daily rhythm of the body clock. They can coincide during a night shift. Attention can fluctuate, so a person who completes one demanding task accurately can still miss a simple cue a few minutes later.",
          "Consider a roster change followed by a long commute and a repetitive inspection. Assess the combined conditions. Timely fatigue reporting gives the organisation an opportunity to adjust workload, staffing or the schedule. Personal judgement of alertness is only one input to that decision.",
        ],
        "Which two influences can combine near the end of a night shift?",
        "A long period awake increases sleep pressure while the circadian low reduces alertness. A shift pattern, sleep history and workload help explain the risk.",
        fatigue,
      ),
      lesson(
        "Making a shift handover verifiable",
        "9.7 · Communication",
        [
          "A useful handover identifies the aircraft and task, the last confirmed action, outstanding work, and any abnormal configuration. Written records keep these details available after the outgoing technician leaves. A two-way discussion can resolve ambiguity while both teams are present.",
          "“The pump is done” leaves several possibilities. The pump might be installed while its functional check remains open. A clear handover identifies both states and points the next shift to the relevant work record. A read-back exposes different interpretations immediately.",
        ],
        "A colleague says an installation is finished. What information would distinguish installation from task completion?",
        "Establish the specific work completed, required inspections and tests still open, and their recorded status. Confirm any configuration or access restrictions relevant to the next shift.",
        humanFactors,
      ),
      lesson(
        "Recognising conditions behind an error",
        "9.8 · Human error",
        [
          "A slip occurs during execution of an intended action. A lapse involves memory, such as losing one’s place. A mistake follows a plan or interpretation that is itself wrong. These distinctions guide the selection of controls.",
          "Selecting the adjacent item in an otherwise understood list suggests a slip. Intentionally selecting an item because its effect was misunderstood suggests a mistake. A clearer interface can reduce selection slips. An explanation and a worked example can correct the underlying misconception.",
        ],
        "A technician chooses the intended test but misunderstands what a passing result proves. Which error type fits?",
        "A mistake. The action matches the plan, but the interpretation used to form that plan is incorrect.",
        humanFactors,
      ),
    ],
    10: [
      lesson(
        "A licence and a certification authorisation",
        "10.2 · Certifying staff",
        [
          "Part-66 establishes personal licence categories, ratings and privileges. Under Part-145, the maintenance organisation defines an individual’s certification authorisation after assessing eligibility and competence. These two documents answer different questions about a proposed release.",
          "For a B1 release decision, identify the aircraft and work, examine the relevant licence privileges and limitations, and establish that the organisation and the individual’s authorisation cover the work. A rating held on a licence can extend beyond the individual’s current company authorisation.",
        ],
        "A technician’s licence lists two aircraft types. The employer’s authorisation lists one. What establishes their company signing scope?",
        "The individual’s valid company authorisation within the organisation’s approval and the applicable licence privileges. The second type on the licence does not expand the company authorisation.",
        rules,
      ),
      lesson(
        "Understanding the B1 avionics boundary",
        "10.2 · Certifying staff",
        [
          "Part-66 B1 privileges include work on aircraft structure, powerplant, mechanical systems and electrical systems. For avionics systems the privilege covers work whose serviceability can be established by simple tests and which requires no troubleshooting.",
          "Both the test required and the scope of the work matter. A prescribed pass/fail check may give a clear serviceability result after an eligible task. A fault that calls for interpreting conflicting inputs to locate its source changes the nature of the work. Equipment location alone tells you little about the privilege involved.",
        ],
        "A display test fails and the next step requires fault isolation across several avionics units. Does the B1 simple-test provision cover this fault isolation?",
        "No. Troubleshooting is outside that specific B1 avionics provision. The organisation must assign the work within the applicable privileges and authorisations.",
        rules,
      ),
      lesson(
        "Reading an airworthiness directive",
        "10.7 · Continuing airworthiness",
        [
          "An airworthiness directive can require action to address an unsafe condition. Identify applicability first. A matching aircraft model is only the starting point when the text also specifies serial numbers, installed components or modification status.",
          "Then identify the compliance threshold, the required action and any repetitive interval. A service bulletin may describe how to carry out the required work. Where the directive incorporates that material, follow the directive’s terms, including any differences, revision restrictions or permitted alternatives.",
        ],
        "A directive lists a model and restricts applicability to certain installed components. What evidence determines applicability?",
        "Use the affected configuration and component identification specified by the directive together with the aircraft records. A match on model alone is insufficient.",
        {
          title: "EASA · Airworthiness directives and safety publications",
          url: "https://www.easa.europa.eu/en/domains/aircraft-products/airworthiness-directives-ad",
        },
        {
          title: "EASA · Questions on directives and service bulletins",
          url: "https://www.easa.europa.eu/en/the-agency/faqs/ad-specific-queries",
        },
      ),
      lesson(
        "Tracing maintenance data to a task",
        "10.3 · Approved maintenance organisations",
        [
          "Part-145 organisations must hold and use applicable current maintenance data. Applicability includes effectivity. An instruction may be current for an aircraft family yet describe a different modification standard from the aircraft being maintained.",
          "Think of a work card that cites a manual task. Check the task identity, revision and configuration against the maintenance records. If an instruction is inaccurate, ambiguous or incomplete, use the organisation’s process to record and report the issue. Guessing the intended instruction breaks the chain of evidence.",
        ],
        "Why is a recent publication date insufficient evidence that a manual task applies?",
        "Date establishes only one aspect of currency. Model, serial number, installed equipment, modification status and the task’s effectivity can change which instruction applies.",
        rules,
      ),
    ],
    11: [
      lesson(
        "Tracing loads through a semi-monocoque airframe",
        "11.2 · Airframe structures",
        [
          "A semi-monocoque fuselage shares loads among its stressed skin and internal reinforcement. Frames maintain the cross-sectional shape. Longitudinal members help carry axial and bending loads and support the skin against buckling.",
          "Openings for doors and windows interrupt the ordinary load path. Reinforcement carries loads around these cut-outs and feeds them back into the surrounding structure. In a pressurised fuselage, repeated changes in differential pressure make this load transfer cyclic.",
        ],
        "Why can a small defect beside a door opening merit particular structural attention?",
        "Loads are redistributed around the opening. Local geometry, cyclic stress and the specific structural detail influence the significance of a defect. Applicable structural data establishes its limits.",
        airframe,
      ),
      lesson(
        "Matching a flight control to its axis",
        "11.1 · Theory of flight",
        [
          "On a conventional aeroplane, the elevator changes pitching moment about the lateral axis. Ailerons change the lift distribution between the wings to produce roll about the longitudinal axis. The rudder produces a yawing moment about the vertical axis.",
          "For a conventional right-roll command, the right aileron rises and the left lowers. In the initial response the left wing develops more lift than the right. A yawing effect can accompany the roll because the wing drag also changes.",
        ],
        "Why does an upward-moving right aileron help start a right roll?",
        "It tends to reduce right-wing lift. Combined with the increased lift on the left, the imbalance produces a rolling moment about the aircraft’s longitudinal axis.",
        controls,
      ),
      lesson(
        "Cabin altitude and differential pressure",
        "11.4 · Cabin pressurisation",
        [
          "Cabin altitude is the standard-atmosphere altitude corresponding to the cabin pressure. Cabin differential pressure is the cabin absolute pressure minus outside absolute pressure. A rise in cabin altitude therefore means cabin absolute pressure has fallen.",
          "With a steady air supply, the outflow valve controls how much air escapes. Opening it further tends to reduce cabin pressure. A positive-pressure relief valve protects the structure from excessive positive differential. Its protective role is distinct from normal pressure scheduling.",
        ],
        "Cabin pressure is 76 kPa absolute and outside pressure is 28 kPa absolute. What is the differential?",
        "48 kPa positive. Subtract the outside absolute pressure from the cabin absolute pressure.",
        airframe,
      ),
      lesson(
        "Pressure, area and hydraulic force",
        "11.11 · Hydraulic power",
        [
          "Pressure acting on a piston face produces force equal to pressure times effective area. In a double-acting cylinder the two face forces oppose each other. A pump supplies fluid flow. Resistance to that flow permits pressure to develop. A relief valve limits excessive pressure under the conditions for which the circuit is designed.",
          "Consider a piston supplied with 5 MPa gauge pressure on 0.002 m² of effective area. Take the return pressure as zero gauge. The ideal force is 5,000,000 × 0.002 = 10,000 N. Friction and other losses affect actual output. On the rod side the rod occupies part of the piston area.",
        ],
        "With the same supply pressure and negligible return pressure, why can extension force exceed retraction force on a single-rod cylinder?",
        "The rod reduces the effective area on its side. With the same supply pressure and negligible opposing pressure, the smaller effective area gives a smaller ideal force.",
        airframe,
      ),
    ],
    15: [
      lesson(
        "Gas turbine engine principles",
        "15.1 · Fundamentals",
        [
          "Follow a parcel of air through the core. The compressor absorbs shaft work and raises the air’s total pressure and temperature. Fuel burns continuously in the combustion chamber, adding energy. In the ideal Brayton cycle this heat addition occurs at constant pressure. A real combustor incurs a total-pressure loss.",
          "The hot gas expands through the turbine. The turbine delivers shaft work to the compressor and, depending on the engine, to a fan, propeller or output shaft. The nozzle converts remaining gas energy into exhaust velocity. To explain an engine diagram, trace the airflow downstream and the shaft power back to the equipment it drives.",
        ],
        "Which component supplies the shaft work used for compression after the engine is self-sustaining?",
        "The turbine extracts energy from the expanding gas and transmits it through the shaft to the compressor. Combustion supplies heat to the gas flowing between those two components.",
        {
          title: "NASA Glenn · Gas turbine propulsion",
          url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/turbine-engines/",
        },
        {
          title: "NASA Glenn · Compressor and turbine matching",
          url: "https://www.grc.nasa.gov/www/k-12/airplane/ctmatch.html",
        },
      ),
      lesson(
        "Bypass ratio and propulsive thrust",
        "15.2 · Engine performance",
        [
          "A turbofan divides the inlet airflow into a core stream and a bypass stream. Bypass ratio is bypass mass flow divided by core air mass flow. Both streams can contribute thrust by changing the momentum of the air passing through the engine.",
          "Suppose a fan processes 300 kg/s and 50 kg/s enters the core. The bypass stream carries 250 kg/s, giving a bypass ratio of 5. Dividing total inlet flow by core flow would produce 6, which includes the core stream in the numerator.",
        ],
        "At a bypass ratio of 4 and a core airflow of 30 kg/s, how much air enters the whole engine?",
        "150 kg/s. Bypass airflow is 4 × 30 = 120 kg/s. Adding the core airflow gives 150 kg/s.",
        {
          title: "NASA Glenn · Turbofan thrust and bypass ratio",
          url: "https://www.grc.nasa.gov/WWW/k-12/BGP/turbfan.html",
        },
      ),
      lesson(
        "Rotor and stator roles in an axial compressor",
        "15.4 · Compressors",
        [
          "An axial stage has a rotating blade row and a stationary vane row. The rotor transfers shaft work to the air. The stator turns and diffuses the flow to prepare it for the next rotor. Diffusion can raise static pressure as local flow velocity decreases.",
          "Keep total and static quantities separate. A stationary vane can slow air and raise static pressure without supplying shaft work. In a real stator, aerodynamic loss reduces total pressure. Across the complete working compressor, shaft work produces a net rise in total pressure.",
        ],
        "How can the static pressure rise in a stator even though the stator supplies no shaft work?",
        "Diffusion converts part of the flow’s kinetic energy into static pressure. The preceding rotor supplied energy, while the stationary passage controls the speed and direction of the flow.",
        {
          title: "NASA Glenn · Axial compressors",
          url: "https://www.grc.nasa.gov/www/k-12/airplane/caxial.html",
        },
        powerplant,
      ),
      lesson(
        "Combustion and turbine temperature",
        "15.5 · Combustion section",
        [
          "The combustor must support a stable flame in a continuously moving airstream. The primary zone provides conditions for burning. Additional compressor air mixes with the hot gases, helping produce a temperature distribution that the turbine can tolerate.",
          "Different engine indications may refer to different measuring stations. A gas temperature measured downstream of a turbine stage reflects energy already extracted in that stage. An indicated temperature limit belongs to its defined engine and measuring location.",
        ],
        "Why can two temperatures from different stations in the same running engine differ?",
        "Heat addition, mixing and turbine work change the gas temperature along the flow path. The station name is essential to interpreting the reading.",
        powerplant,
      ),
      lesson(
        "How turboprops deliver useful power",
        "15.16 · Turboprop engines",
        [
          "A turboprop uses a gas turbine to drive a propeller through a reduction gearbox. Much of the useful output leaves the turbine as shaft power. Residual exhaust momentum can also contribute to thrust. A reduction gearbox lets the turbine and propeller run at speeds suited to their different aerodynamic requirements.",
          "On a free-turbine layout, gas from the gas generator drives a separate power turbine. Energy crosses the gap in the moving gas. The power turbine drives the output shaft without a direct mechanical connection to the gas-generator shaft.",
        ],
        "What transmits energy from the gas generator to a mechanically independent power turbine?",
        "The hot gas stream. Expansion through the power turbine produces torque on the output shaft.",
        {
          title: "NASA Glenn · Turboprop thrust",
          url: "https://www.grc.nasa.gov/www/k-12/airplane/turbprp.html",
        },
        powerplant,
      ),
    ],
    17: [
      lesson(
        "Blade angle, angle of attack and twist",
        "17.1 · Propeller fundamentals",
        [
          "Blade angle is measured between the blade-section chord and the plane of rotation. The angle of attack uses the local relative airflow as its reference. That flow combines the effects of rotation and axial air movement, so blade angle alone does not establish angle of attack.",
          "At the same rotational speed, a section near the tip travels farther per revolution than a section near the root. The direction of the local relative wind changes along the blade. A typical propeller has a greater blade angle near the root to suit this variation.",
        ],
        "A propeller’s RPM stays constant while forward speed changes. Which aerodynamic angle can change even with fixed blade pitch?",
        "Local angle of attack. Forward speed changes the axial component of the relative airflow while the geometric blade angle remains fixed.",
        propeller,
      ),
      lesson(
        "How a governor holds selected RPM",
        "17.3 · Propeller pitch control",
        [
          "A constant-speed system senses the difference between actual RPM and the selected value. In normal governing operation an overspeed calls for increased blade angle. The blades absorb more torque and RPM tends to fall. An underspeed calls for a finer angle within the available range.",
          "The governor uses oil flow to change pitch in many installations. The direction of blade movement associated with oil pressure depends on the design. Reason from the required correction to the RPM error, then consult the diagram for the action of the particular hydraulic system.",
        ],
        "Within the normal governing range, RPM drops below the selected value. Which blade-angle change tends to restore speed?",
        "A decrease in blade angle reduces absorbed torque and allows RPM to rise towards the selected value.",
        propeller,
        {
          title: "FAA · Airplane Flying Handbook, constant-speed propellers",
          url: "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/airplane_handbook/13_afh_ch12.pdf",
        },
      ),
      lesson(
        "Feathering and windmilling drag",
        "17.3 · Propeller pitch control",
        [
          "When engine torque is lost, the airstream can turn the propeller and drive the engine. This windmilling extracts energy from the airflow and creates drag. A feathering system turns the blades towards a high angle so the blades present less resistance to the oncoming air.",
          "Feathering and reverse pitch serve different purposes. Feathering reduces the drag of an inoperative propeller installation. Reverse pitch changes the blade setting to produce a braking thrust when used in accordance with the installation’s operating conditions.",
        ],
        "Why does a feathered propeller usually produce less drag than a windmilling propeller at fine pitch?",
        "Its blades are more closely aligned with the oncoming air. The airflow transfers less energy into propeller and engine rotation.",
        propeller,
      ),
      lesson(
        "Separating blade tracking from balance",
        "17.6 · Propeller maintenance",
        [
          "Tracking concerns geometry. Corresponding points on the blades should follow the prescribed path as each passes the same reference. Balance concerns mass distribution and the forces the rotating assembly imposes on its supports.",
          "Two blades can follow the same track while a mass difference still causes imbalance. Likewise, equal blade masses do not establish correct blade alignment. Vibration is an observation with several possible causes. The applicable maintenance data identifies the required checks and limits.",
        ],
        "All blade tips pass the same reference point. What can be concluded about balance from this observation?",
        "Tracking at that reference is consistent. Balance still requires its own assessment because tip position does not measure mass distribution.",
        propeller,
      ),
    ],
  };
})();
