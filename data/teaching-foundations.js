// Worked examples for the corresponding lessons in study-a.js, in reading order.
(() => {
  const step = (label, text) => ({ label, text });
  const example = (goal, exampleTitle, steps, takeaway) => ({ goal, exampleTitle, steps, takeaway });

  window.TEACH_FOUNDATIONS = {
    1: [
      example(
        "A common unit makes dimensions, areas and percentage changes comparable.",
        "The area of an access panel",
        [
          step(
            "One rectangle",
            "A rectangular panel on a drawing measures 0.30 m by 20 cm. Both dimensions describe lengths. Writing the first as 30 cm puts the two edges on the same scale.",
          ),
          step(
            "Two dimensions",
            "The area is 30 cm × 20 cm = 600 cm². In metres, the same multiplication is 0.30 m × 0.20 m = 0.060 m². Both figures describe precisely the same surface.",
          ),
          step(
            "One design change",
            "A drawing revision increases only the 30 cm edge to 33 cm. The area becomes 660 cm². The increase of 60 cm² divided by the original 600 cm² gives 10%.",
          ),
        ],
        "A square unit contains two length factors. With width fixed, a 10% increase in length also increases rectangular area by 10%.",
      ),
      example(
        "Rearranging an equation reveals a quantity that was not measured directly.",
        "Finding force from a turning moment",
        [
          step(
            "The relationship",
            "A test stand records a turning moment of 18 N·m about a pivot. The force acts at a perpendicular distance of 0.30 m. Moment equals force multiplied by this perpendicular distance.",
          ),
          step(
            "The unknown",
            "In M = F × d, dividing each side by d gives F = M/d. The measured values give 18 N·m ÷ 0.30 m = 60 N. The metre in the numerator cancels the metre in the denominator.",
          ),
          step(
            "The physical check",
            "At a perpendicular distance of 0.60 m, a 30 N force gives the same moment. A longer lever needs less force for the same turning effect.",
          ),
        ],
        "Working with the units and predicting the direction of change provide two independent checks on a rearranged formula.",
      ),
      example(
        "A diagonal length can be resolved into two perpendicular components.",
        "The position of an inclined brace",
        [
          step(
            "The reference angle",
            "A drawing shows a 400 mm brace rising 30° above a horizontal line. The brace forms the hypotenuse of an imaginary right triangle. Its rise lies opposite the marked angle.",
          ),
          step(
            "The two components",
            "The rise is 400 × sin 30° = 200 mm. The horizontal span is 400 × cos 30° ≈ 346 mm. Each value is a projection of the same brace onto one axis.",
          ),
          step(
            "A consistency check",
            "Pythagoras gives √(200² + 346²) ≈ 400 mm. Adding the projected lengths directly would describe a path along two edges of the triangle.",
          ),
        ],
        "The marked reference angle determines which projection uses sine and which uses cosine.",
      ),
      example(
        "Linear interpolation uses a fraction of the distance between two known points.",
        "Reading a temperature transducer graph",
        [
          step(
            "Two known points",
            "A teaching graph shows a linear output of 1.0 V at 20 °C and 3.0 V at 60 °C. A 2.5 V reading lies inside this calibrated interval.",
          ),
          step(
            "The fraction of the span",
            "The reading is 1.5 V above the lower point. The full voltage span is 2.0 V, so the reading is 1.5/2.0 = 0.75 of the way across.",
          ),
          step(
            "The matching temperature",
            "The temperature span is 40 °C. Three quarters of it is 30 °C. Adding the lower value of 20 °C gives 50 °C.",
          ),
        ],
        "A linear scale preserves the fraction of a span, including when its lower endpoint is above zero.",
      ),
    ],
    2: [
      example(
        "Density connects a volume reading to the mass it represents.",
        "Comparing two equal-volume samples",
        [
          step(
            "The common volume",
            "Two sample containers each hold 2.0 L of liquid. Volume describes the space occupied. The liquids can have different masses while filling identical containers.",
          ),
          step(
            "The mass calculation",
            "At the stated temperature, the first liquid has density 0.80 kg/L and the second 1.00 kg/L. Multiplying density by volume gives 1.60 kg and 2.00 kg respectively.",
          ),
          step(
            "The instrument reading",
            "A balance compares mass. A force sensor supporting the first liquid would measure its weight, about 1.60 × 9.81 = 15.7 N near Earth’s surface, excluding the container.",
          ),
        ],
        "A volume becomes a mass only after the density is specified. Gravitational acceleration connects that mass to weight.",
      ),
      example(
        "An off-centre load can be shared unequally by two supports.",
        "A beam on two supports",
        [
          step(
            "The simple model",
            "A horizontal beam spans 2 m between supports. A 300 N downward load acts 0.5 m from the left support. For this example the beam’s own weight is negligible.",
          ),
          step(
            "The moment balance",
            "About the left support, the load creates 300 × 0.5 = 150 N·m clockwise. A 75 N upward reaction at the right support gives 75 × 2 = 150 N·m anticlockwise.",
          ),
          step(
            "The force balance",
            "The left support supplies the remaining 225 N upward. Together the reactions equal the 300 N load. The nearer support carries the larger share.",
          ),
        ],
        "Static equilibrium requires both a balanced turning effect and a balanced total force.",
      ),
      example(
        "Speed changes momentum and kinetic energy at different rates.",
        "Two speeds for the same trolley",
        [
          step(
            "The slower pass",
            "A 10 kg trolley travels along a straight track at 2 m/s. Its momentum is 10 × 2 = 20 kg·m/s. Its kinetic energy is ½ × 10 × 2² = 20 J.",
          ),
          step(
            "The faster pass",
            "At 4 m/s the momentum is 40 kg·m/s and the kinetic energy is 80 J. Doubling speed doubles momentum and multiplies energy by four.",
          ),
          step(
            "The stopping distance",
            "A constant opposing force of 10 N does 10 J of work per metre. With that same net stopping force the two runs need 2 m and 8 m to lose all their kinetic energy.",
          ),
        ],
        "At constant opposing force, the work needed to stop a moving body explains why stopping distance grows with speed squared.",
      ),
      example(
        "The gain in force in an ideal hydraulic system comes with a reduction in travel.",
        "Two pistons sharing one fluid volume",
        [
          step(
            "Pressure at the small piston",
            "A 50 N force acts on a 2 cm² piston in a sealed, fluid-filled model. The area is 0.0002 m². Dividing the force by the area gives a pressure increase of 250,000 Pa.",
          ),
          step(
            "Force at the large piston",
            "The same pressure increase acts on a second piston of area 10 cm², or 0.001 m². Its output force is 250,000 × 0.001 = 250 N.",
          ),
          step(
            "Travel at each end",
            "When the small piston moves 5 cm it displaces 10 cm³. The large piston moves only 1 cm to receive that volume. The ideal calculation assumes incompressible fluid, negligible friction and equal elevation.",
          ),
        ],
        "Piston area multiplies force and divides travel by the same factor in an ideal hydraulic pair.",
      ),
      example(
        "The gas laws relate changes in pressure to absolute temperature.",
        "A warmed, sealed gas sample",
        [
          step(
            "The starting state",
            "A rigid vessel contains an ideal gas at 27 °C and 150 kPa absolute. Adding 273.15 converts the temperature to about 300 K. The quantity of gas and the vessel volume stay fixed.",
          ),
          step(
            "The temperature ratio",
            "At 57 °C the gas is about 330 K. The ratio 330/300 = 1.10 gives the factor by which absolute pressure increases at this fixed volume.",
          ),
          step(
            "The gauge comparison",
            "The final absolute pressure is about 165 kPa. With the surrounding pressure fixed at 100 kPa, a gauge would rise from 50 to 65 kPa. The increase is 15 kPa on either scale.",
          ),
        ],
        "Absolute pressure and kelvins belong in gas-law ratios. A gauge reading is a difference from the surrounding pressure.",
      ),
      example(
        "A returning pulse can reveal the distance to a reflecting surface.",
        "Converting echo time into depth",
        [
          step(
            "The outward and return paths",
            "In this model a pulse of sound enters a uniform solid and reflects from its far face. The timer records the whole journey from emission to return.",
          ),
          step(
            "The total distance",
            "Take a sound speed of 5,000 m/s in this sample and a round-trip time of 12 microseconds. Since 12 microseconds is 0.000012 s, the pulse travels 0.060 m in total.",
          ),
          step(
            "The sample thickness",
            "With the pulse travelling perpendicular to parallel faces, the outward and return distances are equal. The sample is 0.030 m thick, or 30 mm.",
          ),
        ],
        "Distance equals speed multiplied by time. An echo time includes two journeys, so material thickness is half of the total path.",
      ),
    ],
    3: [
      example(
        "Current, voltage drop and power can describe the same circuit from three perspectives.",
        "Energy use in a parallel circuit",
        [
          step(
            "Voltage across each load",
            "An ideal 12 V supply feeds separate 6 Ω and 12 Ω resistors in parallel. Both branches connect across the same two points, so each has the full 12 V across it.",
          ),
          step(
            "Different branch currents",
            "Ohm’s law gives 12/6 = 2 A in the first branch and 12/12 = 1 A in the second. Charge conservation means the supply delivers their sum, 3 A.",
          ),
          step(
            "Power balance",
            "The branches dissipate 12 × 2 = 24 W and 12 × 1 = 12 W. Their total of 36 W matches 12 V × 3 A from the supply. Ten seconds of operation transfers 360 J.",
          ),
        ],
        "The branches of a parallel circuit share voltage, and their currents and powers add at the source.",
      ),
      example(
        "Ampere-hours measure charge, and the voltage is needed to estimate energy.",
        "Comparing two ideal battery arrangements",
        [
          step(
            "One cell",
            "An illustrative cell has a nominal voltage of 2 V and a capacity of 4 Ah. Multiplying gives a nominal energy of 8 Wh. This estimate treats voltage as constant.",
          ),
          step(
            "Three cells in series",
            "In a series string the same charge passes through each cell. Three identical cells give 6 V at 4 Ah, or about 24 Wh.",
          ),
          step(
            "Three cells in parallel",
            "An ideal parallel group of three matched cells gives 2 V at 12 Ah. That is also about 24 Wh. The change in connection changes the voltage and charge capacity presented to the load.",
          ),
        ],
        "The same three ideal cells contain the same nominal energy in either arrangement. Real delivered energy depends on the discharge conditions.",
      ),
      example(
        "Stored electric charge and a changing current produce different voltage responses.",
        "Two ideal components at a change of current",
        [
          step(
            "A capacitor receiving charge",
            "A constant 1 mA current flows into an initially uncharged 100 microfarad capacitor for 0.1 s. Current multiplied by time gives 0.0001 coulomb of charge.",
          ),
          step(
            "The capacitor voltage",
            "The relationship V = Q/C gives 0.0001 C ÷ 0.0001 F = 1 V. Continuing to add charge at the same rate makes the voltage continue to rise.",
          ),
          step(
            "A coil during a ramp",
            "In a separate example the current through a 0.20 H ideal coil rises by 0.5 A in 0.1 s. Its rate of change is 5 A/s, giving an inductive voltage magnitude of 0.20 × 5 = 1 V during the ramp.",
          ),
        ],
        "Capacitor voltage follows accumulated charge. Inductor voltage depends on how quickly current changes.",
      ),
      example(
        "A transformer relates the voltage ratio to a reciprocal current ratio.",
        "A small resistive load on an ideal transformer",
        [
          step(
            "The winding ratio",
            "The primary winding has 400 turns and the secondary has 100 turns. A sinusoidal input of 48 V RMS produces 48 × 100/400 = 12 V RMS at the secondary.",
          ),
          step(
            "The secondary load",
            "A 6 Ω resistor across the secondary draws 12/6 = 2 A RMS. Since the load is resistive, its average power is 12 × 2 = 24 W.",
          ),
          step(
            "The primary current",
            "An ideal transformer supplies those 24 W with no losses. At 48 V RMS the primary load current is 24/48 = 0.5 A RMS. The fourfold drop in voltage accompanies a fourfold rise in current.",
          ),
        ],
        "Turns set the voltage ratio. The connected load and the power balance determine the currents.",
      ),
      example(
        "Electrical frequency, pole count and rotor speed are linked in a synchronous generator.",
        "Counting cycles in a four-pole generator",
        [
          step(
            "Two pole pairs",
            "A four-pole rotor has two north–south pole pairs. During one mechanical revolution, a stationary winding sees two complete magnetic cycles.",
          ),
          step(
            "From revolutions to frequency",
            "At 3,000 revolutions per minute the rotor makes 50 revolutions per second. Two electrical cycles per revolution give an output frequency of 100 Hz.",
          ),
          step(
            "A change in drive speed",
            "Reducing the same rotor to 2,700 rpm gives 45 revolutions per second and 90 Hz. In this simple generator, a 10% reduction in speed gives a 10% reduction in frequency.",
          ),
        ],
        "A pair of poles produces one electrical cycle per mechanical revolution.",
      ),
    ],
    4: [
      example(
        "Bias and the load resistance together determine the current in a diode circuit.",
        "A simple one-diode circuit",
        [
          step(
            "The forward path",
            "A 5 V teaching circuit has a 1,000 Ω resistor in series with a silicon diode. The anode faces the positive supply. For this estimate, the conducting diode has a 0.7 V drop.",
          ),
          step(
            "Voltage left for the resistor",
            "The remaining voltage is 5 − 0.7 = 4.3 V. Ohm’s law gives 4.3 V ÷ 1,000 Ω = 0.0043 A, or 4.3 mA. Series components carry the same current.",
          ),
          step(
            "The reverse condition",
            "With the polarity reversed and the diode below breakdown, only a small leakage current flows. The resistor then has a very small voltage drop, and almost the entire supply voltage appears across the diode.",
          ),
        ],
        "A stated forward drop is a circuit approximation. The resistor and applied voltage help set the operating point.",
      ),
      example(
        "A small control signal can command a load supplied through a separate current path.",
        "Following a switch command across a board",
        [
          step(
            "The logic output",
            "In a teaching circuit an integrated circuit raises a control output. A track on the printed circuit board carries that signal to the gate of an enhancement-mode N-channel transistor.",
          ),
          step(
            "The switched path",
            "Once the gate-to-source voltage is sufficient for this design, the transistor conducts. The supply, indicator load and transistor form the main current path. The indicator draws its operating energy from the supply.",
          ),
          step(
            "The board-level picture",
            "The integrated circuit makes the control decision, the transistor switches load current, and copper tracks connect the devices. Reading the drawing in that order explains how a low-power output can control a larger load.",
          ),
        ],
        "Separating the control path from the load-current path makes an electronic switching circuit easier to follow.",
      ),
      example(
        "Negative feedback continually compares the commanded value with the measured result.",
        "A pointer returning after a disturbance",
        [
          step(
            "At the commanded position",
            "A pointer servo holds a command of 20°. When its sensor also reads 20°, the position error, defined as command minus measured position, is zero.",
          ),
          step(
            "After a disturbance",
            "A brief disturbance moves the pointer to 16° while the command remains at 20°. The comparison now gives +4°. The controller drives the actuator in the direction that increases the reading.",
          ),
          step(
            "As the pointer returns",
            "At 19° the remaining error is +1°. If the pointer overshoots to 21°, the error becomes −1° and the corrective direction reverses. How rapidly the motion settles depends on the system dynamics.",
          ),
        ],
        "The sign of the position error sets the corrective direction. A fresh measurement updates that error as the mechanism moves.",
      ),
    ],
    5: [
      example(
        "An analogue-to-digital converter assigns a range of input values to each code.",
        "Eight bins across an input range",
        [
          step(
            "The available codes",
            "A three-bit converter can represent 2³ = 8 different codes, from 000 through 111. Imagine an ideal converter dividing the interval from 0 V up to 8 V into eight equal bins.",
          ),
          step(
            "A value inside a bin",
            "In this model every input from 3 V up to, but excluding, 4 V produces code 011. Both 3.2 V and 3.8 V receive the same code. The conversion discards their difference within that bin.",
          ),
          step(
            "More bits on the same range",
            "Four bits give 16 bins over the same 8 V span, so each bin is now 0.5 V wide. A smaller bin improves the nominal voltage resolution. The time between samples is a separate design choice.",
          ),
        ],
        "Bit depth determines the number of amplitude levels. Sampling rate determines how often the input is represented.",
      ),
      example(
        "The meaning and validity of a bus message are part of the information a receiver needs.",
        "One sensor supplying two displays",
        [
          step(
            "A shared source",
            "An illustrative system has one temperature sensor. A processing unit converts its signal to a numerical temperature and sends that value with a parameter identifier and status over a data bus.",
          ),
          step(
            "Two matching readings",
            "Two displays recognise the identifier and present the same temperature. Their agreement confirms that the two display paths can reproduce the same message. They still share a common measurement upstream.",
          ),
          step(
            "A simple permission rule",
            "Suppose the display accepts a value only while the message is current AND the source status is valid. A new message with invalid status fails this rule even if its numerical field looks plausible.",
          ),
        ],
        "A number, its identity, its age and its status can each affect how a receiving system interprets data.",
      ),
      example(
        "The sensor, processing chain and display each contribute something different to an indication.",
        "Tracing one displayed air-data value",
        [
          step(
            "A physical input",
            "In a simplified air-data system a transducer turns static pressure into an electrical signal. At this point the signal represents a pressure measurement.",
          ),
          step(
            "A calculated quantity",
            "A computer applies calibration and a pressure–altitude relationship to derive pressure altitude. It sends the result and its validity information to a display.",
          ),
          step(
            "A presentation decision",
            "The display draws the appropriate scale and value. If the source reports the parameter invalid, the display can flag that parameter while continuing to present valid attitude information from a separate source.",
          ),
        ],
        "A working screen can receive one valid parameter and one invalid parameter because they travel through different measurement chains.",
      ),
      example(
        "A working data link and a compatible software configuration address different parts of a system.",
        "Interpreting a received message",
        [
          step(
            "Light across the link",
            "An optical transmitter encodes a message as changes in light. A receiver converts those changes back into an electrical signal. Excessive optical loss can make the received signal too weak for reliable decoding.",
          ),
          step(
            "Meaning at the receiver",
            "Even with a correctly received sequence of bits, the receiving unit must use the intended data format. A configuration expecting a different scale could interpret the same numerical field differently.",
          ),
          step(
            "The two records",
            "A link-status record describes communication behaviour. A configuration record identifies the hardware and software versions involved. Together the records describe both transmission and interpretation.",
          ),
        ],
        "Reliable information depends on signal transmission and on the equipment at each end interpreting the data consistently.",
      ),
    ],
    6: [
      example(
        "The elastic response of a material and the onset of permanent deformation describe different properties.",
        "Two metal strips on a load–extension plot",
        [
          step(
            "The common slope",
            "Two equal-size strips have the same measured slope over the straight, elastic part of a load–extension graph. A small equal load stretches them by the same amount, and both regain their initial lengths when unloaded.",
          ),
          step(
            "The yield point",
            "At a higher load one strip begins to retain a permanent extension after unloading. It has exceeded its yield range. The other remains elastic at that load.",
          ),
          step(
            "The material condition",
            "The strips can share a nominal alloy while differing in temper, the condition produced by controlled processing. Their similar initial slopes can therefore coexist with different yield strengths.",
          ),
        ],
        "The initial slope describes stiffness for these equal specimens. The onset of permanent change identifies yielding.",
      ),
      example(
        "The faces, core and bonds in a sandwich panel share the bending load.",
        "A sandwich panel supported at its ends",
        [
          step(
            "Opposite forces in the faces",
            "A downward load at midspan bends a simply supported panel. Its upper face shortens in compression while its lower face stretches in tension. The distance between the faces helps the panel resist bending.",
          ),
          step(
            "The role of the core",
            "The lightweight core keeps the faces apart and transfers shear, a force that tends to slide adjacent layers past one another. The bonds carry load between each face and the core.",
          ),
          step(
            "A hidden interruption",
            "A local disbond interrupts that transfer even if the outer face looks smooth. A separation between plies within the face itself is called delamination. The two locations interrupt different parts of the structure.",
          ),
        ],
        "Understanding where load travels explains why the location of an internal separation matters.",
      ),
      example(
        "A galvanic corrosion cell needs an electrical path and an electrolyte.",
        "Dissimilar materials under a moisture film",
        [
          step(
            "The connected materials",
            "An aluminium specimen is electrically connected to a more noble conductive material in a laboratory model. A thin salt-water film touches both surfaces and provides an ionic path.",
          ),
          step(
            "The dissolving surface",
            "In this pairing the aluminium acts as the anode. Metal atoms lose electrons and enter the electrolyte as ions. Electrons travel through the conducting connection to reactions at the cathode.",
          ),
          step(
            "The effect of exposed area",
            "If only a small patch of aluminium is exposed beside a large cathode, the corrosion current can concentrate on that patch. Visible local attack may be severe even when the total affected area is small.",
          ),
        ],
        "Galvanic attack depends on the material pair, the conducting paths and the relative exposed areas.",
      ),
      example(
        "A nominal diameter describes only one feature of a mechanical connection.",
        "Reading two similar-looking fittings",
        [
          step(
            "The shared dimension",
            "Two fittings in a teaching drawing both accept tubing with the same outside diameter. This common dimension says how large the tube is. It supplies little information about the mating surfaces.",
          ),
          step(
            "The sealing surfaces",
            "One section view shows a flared tube face contacting a matching cone. Another shows a flareless sleeve forming the connection. The load and sealing contact occur at different features.",
          ),
          step(
            "The identity on the drawing",
            "The component designation and section view distinguish the two designs even if the external nuts look alike. In an actual installation the applicable parts and maintenance data establish eligibility.",
          ),
        ],
        "The tube size, thread and sealing geometry describe separate features of a fluid connection.",
      ),
      example(
        "A gear train can change rotation direction separately from its overall speed ratio.",
        "A three-gear train with an idler",
        [
          step(
            "The first mesh",
            "A 20-tooth input gear turns at 600 rpm. It drives a 30-tooth idler at 600 × 20/30 = 400 rpm in the opposite direction. Each passing input tooth engages one tooth on the idler.",
          ),
          step(
            "The second mesh",
            "The idler drives a 60-tooth output gear at 400 × 30/60 = 200 rpm. A second reversal makes the output rotate in the same direction as the input.",
          ),
          step(
            "The complete ratio",
            "Multiplying the two ratios gives (20/30) × (30/60) = 20/60. The idler tooth count cancels in this simple train. The input and output tooth counts determine the final speed ratio.",
          ),
        ],
        "Each external gear mesh reverses rotation. The intermediate gear in a simple train cancels from the overall speed ratio.",
      ),
    ],
    7: [
      example(
        "Resolution, repeatability and accuracy answer different questions about a measurement.",
        "Reading a gauge record",
        [
          step(
            "The displayed increment",
            "A gauge shows lengths to the nearest 0.01 mm. That increment is its display resolution. An extra decimal place alone would tell us little about the size of its measurement error.",
          ),
          step(
            "The repeated reading",
            "On a 10.00 mm reference, the gauge reads 10.03, 10.03 and 10.04 mm. The spread across those readings is 0.01 mm, showing how tightly they group under these conditions.",
          ),
          step(
            "The reference comparison",
            "Every reading is above the reference by 0.03 or 0.04 mm. A small spread can therefore accompany a systematic offset. The calibration record and measurement uncertainty give the context for interpreting that difference.",
          ),
        ],
        "Repeated readings show their spread. Comparison with a suitable reference supplies evidence about their offset.",
      ),
      example(
        "Combining limit dimensions reveals the range of possible fits.",
        "An overlap between hole and shaft tolerances",
        [
          step(
            "The permitted sizes",
            "A sample drawing gives hole diameters from 10.00 to 10.02 mm and shaft diameters from 9.99 to 10.01 mm. Diametral clearance equals hole diameter minus shaft diameter.",
          ),
          step(
            "The closest combination",
            "The smallest hole and largest shaft give 10.00 − 10.01 = −0.01 mm. The negative sign means the shaft can be 0.01 mm larger than the hole, an interference condition.",
          ),
          step(
            "The loosest combination",
            "The largest hole and smallest shaft give 10.02 − 9.99 = +0.03 mm of clearance. The permitted combinations span both interference and clearance, which defines a transition fit.",
          ),
        ],
        "Evaluating both extremes shows the range of fit that the drawing permits across all conforming parts.",
      ),
      example(
        "Relative movement changes how a bundle or hose interacts with nearby structure.",
        "A wear mark beside a moving bracket",
        [
          step(
            "The stationary view",
            "A drawing shows a supported wire bundle near a bracket. At one static position a gap is visible between them. This view describes their geometry at one instant.",
          ),
          step(
            "The moving view",
            "If vibration lets the bracket move relative to the bundle, the gap can close repeatedly. Repeated rubbing can abrade the insulation. A brief contact can also produce an electrical symptom that disappears when movement stops.",
          ),
          step(
            "The evidence record",
            "A useful observation identifies the mark’s location, the nearby component and the movement associated with the symptom. The specified routing and separation data provide the reference for evaluating the installation.",
          ),
        ],
        "Routing is a three-dimensional relationship that can change through motion. A stationary photograph captures only one position.",
      ),
      example(
        "Moving an existing mass changes its moment while leaving total mass constant.",
        "Moving a load along a model beam",
        [
          step(
            "The initial balance point",
            "A 200 kg model has its centre of gravity 2.0 m aft of the datum. Its total mass moment is therefore 200 × 2.0 = 400 kg·m. That total already includes a movable 20 kg mass.",
          ),
          step(
            "The change in moment",
            "The 20 kg mass moves 0.50 m farther aft. The moment increases by 20 × 0.50 = 10 kg·m. The model still weighs the same, because the mass remained on the beam.",
          ),
          step(
            "The new position",
            "The new centre-of-gravity arm is (400 + 10)/200 = 2.05 m aft. The centre of gravity moved 0.05 m, one tenth of the load’s travel because the moving mass is one tenth of the total.",
          ),
        ],
        "For an internal transfer, the centre-of-gravity shift equals the moved mass fraction multiplied by its signed travel.",
      ),
      example(
        "An inspection handover preserves the link between evidence and the work still open.",
        "Documenting an indication in a training specimen",
        [
          step(
            "The observation",
            "A penetrant demonstration on a nonporous specimen produces a linear indication near a marked edge. The record states the visible indication, its location and the method used.",
          ),
          step(
            "The interpretation",
            "Penetrant can reveal discontinuities open to the surface. The visible line records where penetrant emerged. Its appearance alone does not measure the full depth of the underlying discontinuity.",
          ),
          step(
            "The handover",
            "The outgoing record identifies the specimen and the indication, references the relevant inspection criteria, and records any outstanding evaluation. The next reader can distinguish the observation from the decision about acceptance.",
          ),
        ],
        "A useful handover tells the next reader what was observed, where it was found and which decision remains open.",
      ),
    ],
    8: [
      example(
        "Dynamic pressure links air density and true airspeed in one quantity.",
        "The same wing in two air densities",
        [
          step(
            "The reference case",
            "In a low-speed example, air density is 1.20 kg/m³ and true airspeed is 50 m/s. Dynamic pressure q = ½ρV² gives 0.5 × 1.20 × 50² = 1,500 Pa.",
          ),
          step(
            "A change in density",
            "At 0.96 kg/m³ and the same 50 m/s, q falls to 1,200 Pa. The density fell by 20%, so q also falls by 20% when true airspeed stays fixed.",
          ),
          step(
            "Recovering the original value",
            "To reach 1,500 Pa in the lower density, the speed must be √(2 × 1,500/0.96) ≈ 55.9 m/s. Speed enters the equation twice, so this increase is about 12%.",
          ),
        ],
        "Lower density requires a higher true airspeed for the same dynamic pressure.",
      ),
      example(
        "A measured lift coefficient connects a wing’s airflow condition to its lift force.",
        "Reading a wind-tunnel result",
        [
          step(
            "The test condition",
            "A 2 m² model wing is tested at a dynamic pressure of 500 Pa. Its product of dynamic pressure and area is 1,000 N. This sets the force scale for this run.",
          ),
          step(
            "A change in angle",
            "At one angle of attack the measured lift coefficient is 0.40, giving 400 N of lift. At a higher angle within the attached-flow range the measured coefficient is 0.70, giving 700 N under otherwise identical conditions.",
          ),
          step(
            "The measured curve",
            "At still higher angles, flow separation can become extensive and the coefficient falls past its maximum. A straight line drawn through the first two results would then overestimate the lift.",
          ),
        ],
        "The coefficient comes from the wing and its flow condition. Extending an attached-flow trend beyond the lift maximum gives a misleading prediction.",
      ),
      example(
        "Different drag contributions respond differently to a speed change.",
        "A simple drag model at two speeds",
        [
          step(
            "The initial balance",
            "At one steady level-flight condition, a teaching model has 200 N of parasite drag and 200 N of induced drag. Total drag is 400 N. Weight, air density and configuration stay fixed for the comparison.",
          ),
          step(
            "The faster condition",
            "In a simple low-speed model, parasite drag varies as speed squared and induced drag as its inverse for fixed lift. At twice the speed they become 800 N and 50 N respectively.",
          ),
          step(
            "The total requirement",
            "The new total is 850 N. For steady flight with thrust acting along the flight path, that is also the required thrust. Reducing one drag contribution can coexist with a rise in total drag.",
          ),
        ],
        "The drag curve combines separate contributions. Their sum determines the thrust required at a given steady condition.",
      ),
      example(
        "Mach number depends on the local speed of sound as well as the speed through the air.",
        "One true airspeed in two air masses",
        [
          step(
            "The warmer air mass",
            "Take a true airspeed of 240 m/s and a local sound speed of 320 m/s. The freestream Mach number is 240/320 = 0.75. Both speeds use the same units, so the ratio is dimensionless.",
          ),
          step(
            "The colder air mass",
            "At the same true airspeed in air with a sound speed of 300 m/s, the Mach number becomes 0.80. Temperature changes the speed at which small pressure disturbances travel.",
          ),
          step(
            "The local wing flow",
            "Flow can accelerate around a wing. A small region may reach sonic speed while the freestream Mach number is still below one. The freestream value at the first local sonic point is called the critical Mach number.",
          ),
        ],
        "Freestream Mach describes the approaching air. The Mach number at a point on the wing can differ as the flow accelerates and its temperature changes.",
      ),
      example(
        "The first response and the later motion reveal different aspects of stability.",
        "Reading a pitch-response trace",
        [
          step(
            "The disturbance",
            "A small disturbance raises the nose of a simplified model above its equilibrium attitude. The motion is pitch because rotation takes place about the lateral axis, running from wingtip to wingtip.",
          ),
          step(
            "The initial response",
            "The disturbance produces a nose-down restoring moment. This tendency toward equilibrium indicates positive static stability in pitch at this condition.",
          ),
          step(
            "The later peaks",
            "Suppose a trace shows successive peak departures of +4°, −2° and +1°. The alternating signs show overshoot, and decreasing magnitudes show a decaying oscillation. This behaviour is dynamically stable in the observed mode.",
          ),
        ],
        "A restoring moment describes initial static response. The evolution of the peaks reveals whether an oscillation decays or grows.",
      ),
    ],
  };
})();

// Additional chapters extend the original lesson sequence for each foundation module.
(() => {
  const general = {
    title: "FAA · Aviation Maintenance Technician Handbook, General",
    url: "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/amtg_handbook.pdf",
  };
  const airframe = {
    title: "FAA · Aviation Maintenance Technician Handbook, Airframe",
    url: "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/FAA-H-8083-31B_Aviation_Maintenance_Technician_Handbook.pdf",
  };
  const nist = {
    title:
      "NIST · In-process monitoring and non-destructive evaluation for metal additive manufacturing processes",
    url: "https://nvlpubs.nist.gov/nistpubs/ir/2024/NIST.IR.8538.pdf",
  };
  const glide = {
    title: "NASA Glenn · Lift-to-drag ratio",
    url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-to-drag-l-d-ratio/",
  };
  const turns = {
    title: "NASA Glenn · Aircraft motion in turns",
    url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/aircraft-motion-turns/",
  };
  function chapter(title, topic, body, reading, goal, exampleTitle, steps, takeaway) {
    const module = Number(topic.split(".")[0]);
    const page = module < 3 ? 573 : module < 7 ? 587 : 592;
    const syllabus = {
      title: "EASA · Part-66 Appendix I, Module " + module,
      url:
        "https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-continuing-airworthiness?erules-id=ERULES-1963177438-" +
        page,
    };
    return { title, topic, body, sources: [syllabus, reading], goal, exampleTitle, steps, takeaway };
  }
  const step = (label, text) => ({ label, text });
  window.MORE_FOUNDATIONS = {
    1: [
      chapter(
        "Powers of ten and engineering prefixes",
        "1.1",
        [
          "A power of ten expresses repeated multiplication or division by ten. A positive exponent shifts the size upward. A negative exponent represents a reciprocal. For example, 10⁻³ is one thousandth, while 10³ is one thousand.",
          "Engineering prefixes give those factors spoken names. Milli means 10⁻³, micro means 10⁻⁶, kilo means 10³ and mega means 10⁶. A prefix belongs to the unit beside it. Reading 15 mA as 15 A would change the current by a factor of one thousand.",
          "Converting all factors to base units before multiplying keeps a calculation easy to audit. A second method is to retain prefixes and track their combined power of ten. Both methods must give the same physical quantity.",
        ],
        general,
        "Powers of ten keep quantities comparable when a circuit drawing and a calculation use different unit prefixes.",
        "Power in a low-current circuit",
        [
          step(
            "Express the current",
            "A laboratory indicator draws 8 mA at 5 V. The prefix milli gives 8 × 10⁻³ A, or 0.008 A.",
          ),
          step(
            "Calculate the power",
            "For this DC load, P = VI = 5 × 0.008 = 0.040 W. The unit product volt times ampere gives watts.",
          ),
          step(
            "Choose a readable unit",
            "One watt contains 1,000 milliwatts, so the same power is 40 mW. Directly multiplying 5 V by 8 mA also gives 40 mW when the prefix is retained.",
          ),
        ],
        "The numerical value changes with the chosen prefix. The physical quantity stays the same.",
      ),
      chapter(
        "Finding two unknowns from two measurements",
        "1.2(b)",
        [
          "A single equation containing two unknown quantities generally permits many pairs of values. A second independent relationship can select one pair. Two measurements become particularly useful when their equations describe different aspects of the same system.",
          "In substitution, one equation is rearranged to express one unknown in terms of the other. Replacing that unknown in the second equation leaves a single variable. Its solution can then be inserted into either original equation.",
          "The final values must satisfy both original relationships and fit the physical situation. In a count of components, a negative answer or a fraction of one component would indicate a mismatch between the model and the stated conditions.",
        ],
        general,
        "A total count and a second independent total can identify the makeup of a mixed group.",
        "Identifying loads from a recorded total",
        [
          step(
            "Two relationships",
            "A teaching panel has six active resistive lamps. Each uses either 10 W or 20 W at the stated voltage. The panel draws 90 W. If x and y are their respective counts, x + y = 6 and 10x + 20y = 90.",
          ),
          step(
            "Substitute one count",
            "The first relationship gives x = 6 − y. The second becomes 10(6 − y) + 20y = 90. Simplifying gives 60 + 10y = 90, so y = 3.",
          ),
          step(
            "Check both totals",
            "The count of 10 W lamps is x = 6 − 3 = 3. Three of each type give six lamps and 3 × 10 + 3 × 20 = 90 W.",
          ),
        ],
        "Independent measurements constrain the same unknowns in different ways. A solution has to agree with each measurement.",
      ),
    ],
    2: [
      chapter(
        "Buoyancy and displaced fluid",
        "2.2.4",
        [
          "In a liquid at rest, pressure increases with depth because each layer supports the weight of the liquid above it. A submerged object therefore experiences a pressure distribution over its surface. The combined effect of that pressure is an upward force called buoyancy.",
          "Archimedes’ principle gives the magnitude of buoyancy as the weight of the displaced fluid. For a uniform fluid, F = ρgV, where ρ is fluid density, g is gravitational acceleration and V is the immersed volume. An object partly above the surface displaces only its submerged volume.",
          "A freely floating body settles at a depth where buoyancy balances its weight. A body denser than the liquid can still experience a sizeable upward force. If it hangs from a support, the support carries the difference between its weight and its buoyancy.",
        ],
        general,
        "The weight of fluid displaced by an immersed body explains the change in its apparent weight.",
        "A submerged test block",
        [
          step(
            "The displaced mass",
            "A solid block of mass 3.0 kg and volume 0.001 m³ is fully submerged in water of density 1,000 kg/m³. Its volume displaces 1.0 kg of water.",
          ),
          step(
            "Two opposing forces",
            "The block’s weight is approximately 3.0 × 9.81 = 29.4 N downward. The displaced water weighs 9.81 N, giving a buoyant force of 9.81 N upward.",
          ),
          step(
            "The support reading",
            "For a stationary suspended block, upward tension plus buoyancy equals weight. The support reads about 29.4 − 9.81 = 19.6 N. The block’s mass is still 3.0 kg.",
          ),
        ],
        "Buoyancy reduces the support force because the fluid carries part of the load.",
      ),
      chapter(
        "Specific heat and phase change",
        "2.3(b)",
        [
          "Specific heat capacity is the energy needed to raise the temperature of one kilogram of a material by one kelvin. Within a range where the value is nearly constant and no phase change occurs, transferred heat is Q = mcΔT. A temperature interval of one kelvin has the same size as one degree Celsius.",
          "At a phase change, energy can enter a substance while its temperature remains constant. Melting separates some of the structure holding a solid together. For a pure substance at its melting point and fixed pressure, the energy required is mass multiplied by its specific latent heat of fusion.",
          "A heating calculation can therefore have separate stages. The energy for each temperature change and each phase change is calculated under its own conditions, then added. A rate of heat transfer in watts is energy per second and can connect that total to an ideal heating time.",
        ],
        general,
        "A heating record can contain both a rising temperature and a constant-temperature interval.",
        "Energy taken up by an ice sample",
        [
          step(
            "The melting stage",
            "A 0.10 kg pure ice sample starts at its melting point near standard atmospheric pressure. With an approximate latent heat of fusion of 334 kJ/kg, melting it requires 0.10 × 334 = 33.4 kJ.",
          ),
          step(
            "The warming stage",
            "Heating the resulting water from 0 °C to 10 °C requires about 0.10 × 4.18 × 10 = 4.18 kJ. Here 4.18 kJ/(kg·K) is the approximate specific heat capacity of liquid water.",
          ),
          step(
            "The complete energy balance",
            "Together the stages absorb about 37.6 kJ. At an ideal constant input of 100 W, or 100 J/s, this takes approximately 376 s when heat losses and container heating are neglected.",
          ),
        ],
        "The energy required for a phase change can exceed the energy needed for a noticeable temperature rise.",
      ),
    ],
    3: [
      chapter(
        "Magnetic circuits and electromagnets",
        "3.10",
        [
          "Current in a conductor produces a magnetic field around it. Winding the conductor into a coil brings fields from successive turns together. For a given current, adding turns increases the magnetising influence. The product of turns and current is called magnetomotive force and is commonly expressed in ampere-turns.",
          "Magnetic flux describes the field passing through an area. The flux produced by a coil also depends on the path it follows. A suitable ferromagnetic core can provide a path with lower magnetic reluctance than air. A gap in the core can account for a large share of the reluctance.",
          "A relay uses the field from a coil to attract a movable armature. Mechanical contacts attached to the armature can then change state. Closing the gap changes the magnetic circuit. Actual force depends on geometry, flux and material behaviour, and cannot be predicted from turn count alone.",
        ],
        general,
        "Turns, current and the magnetic path explain how an electromagnet can move a mechanical armature.",
        "Comparing two teaching coils",
        [
          step(
            "The first winding",
            "A 200-turn coil carries 0.30 A. Its magnetomotive force is 200 × 0.30 = 60 ampere-turns.",
          ),
          step(
            "The second winding",
            "A 300-turn coil at 0.20 A also produces 60 ampere-turns. With identical unsaturated magnetic paths, a simple magnetic-circuit model predicts similar flux.",
          ),
          step(
            "An altered air gap",
            "If one core has a larger air gap, its magnetic reluctance increases. At the same ampere-turns its flux can be lower, so the original comparison no longer predicts equal magnetic behaviour.",
          ),
        ],
        "Ampere-turns describe the driving influence. The magnetic path determines how readily flux is established.",
      ),
      chapter(
        "How a low-pass filter smooths a signal",
        "3.16",
        [
          "A filter makes a circuit respond differently at different frequencies. A low-pass filter passes slowly varying signals more readily than rapid variations. Its output can therefore follow a slowly changing measurement while reducing a faster ripple superimposed on it.",
          "One simple low-pass circuit places a resistor in series with the input and a capacitor between the output and the return. At low frequency the capacitor presents a large reactance. At high frequency its reactance is smaller and the output voltage across it is reduced.",
          "The same network can be understood in time. After an abrupt input change, current through the resistor changes the charge stored on the capacitor. The output approaches its new value progressively. The product of resistance and capacitance, RC, gives its time constant in seconds.",
        ],
        general,
        "A resistor and capacitor can smooth rapid variations while introducing a delay in the response to a new level.",
        "A step in a model sensor signal",
        [
          step(
            "The time scale",
            "A 10 kΩ resistor and a 10 microfarad capacitor give RC = 10,000 × 0.000010 = 0.10 s. The ideal source has negligible internal resistance and the output load draws negligible current.",
          ),
          step(
            "The first time constant",
            "For a step from 0 V to 5 V, the capacitor reaches about 63.2% of its final voltage after one time constant. After 0.10 s the output is approximately 3.16 V.",
          ),
          step(
            "The slower response",
            "After three time constants, about 0.30 s, the output reaches roughly 95% of its final level, or 4.75 V. The filter’s ability to smooth fast variations comes with this finite response time.",
          ),
        ],
        "The time constant gives a physical meaning to a filter’s smoothing action.",
      ),
    ],
    4: [
      chapter(
        "Light-emitting and Zener diodes",
        "4.1.1(a)",
        [
          "The junction in a light-emitting diode, or LED, produces light when forward current flows. Its semiconductor material influences the colour and forward-voltage characteristic. The current determines the operating point, and the circuit must limit it to the intended range.",
          "A Zener diode has a specified reverse-voltage characteristic in its breakdown region. A limited reverse current can flow there while the terminal voltage varies relatively little over a specified range. Its rating specifies the conditions under which that behaviour is quoted.",
          "A circuit symbol and the stated operating polarity reveal how each device is being used. Arrows pointing out from an LED symbol represent emitted light. A Zener symbol has a distinctive bent cathode line. A quoted voltage belongs with its test current and temperature.",
        ],
        airframe,
        "The junction characteristic and intended current direction explain the different roles of two diode types.",
        "Reading two catalogue characteristics",
        [
          step(
            "The light source",
            "A sample LED curve lists a forward voltage near 2.0 V at 10 mA. At this point the electrical input to the device is about 2.0 × 0.010 = 0.020 W. Part becomes light and part becomes heat.",
          ),
          step(
            "The voltage reference",
            "A sample Zener curve gives a reverse voltage of 5.1 V at a specified 5 mA. Its dissipation at that point is 5.1 × 0.005 = 0.0255 W.",
          ),
          step(
            "The interpretation",
            "The current, direction and temperature conditions attach meaning to each voltage. The two catalogue numbers describe different operating regions of different devices.",
          ),
        ],
        "A diode rating becomes useful when the polarity, current and purpose of its operating point are clear.",
      ),
      chapter(
        "Following a signal through a multilayer board",
        "4.2",
        [
          "A printed circuit board supports components and connects them with patterned copper. A pad provides a connection at a component termination. A track carries current between points. Insulating material keeps separate copper features electrically isolated.",
          "A multilayer board has copper on internal layers as well as its outer faces. A via provides a conducting path between selected layers. A signal track can disappear from view at a via and continue on another layer.",
          "A circuit diagram describes electrical connections and functions. A board layout shows where pads, tracks, vias and components sit physically. The same electrical connection can take a winding physical route to fit the available space and satisfy layout requirements.",
        ],
        airframe,
        "Schematic connections remain identifiable even when their copper paths change layers.",
        "Reading a connector-to-component path",
        [
          step(
            "The named connection",
            "On a teaching schematic, connector contact 2 and a resistor pad share the same named signal connection. This states their intended electrical relationship.",
          ),
          step(
            "The physical route",
            "In the layout, a short top-layer track leaves contact 2 and reaches a via. An internal track carries the signal across the board and a second via brings it back to the resistor pad.",
          ),
          step(
            "Two useful views",
            "The schematic makes the signal’s destination clear. The layout explains why there is no continuous visible top-surface track between those two points. Both views describe the same designed connection.",
          ),
        ],
        "A via changes the physical layer used by a connection while preserving its electrical identity.",
      ),
    ],
    5: [
      chapter(
        "Working memory and retained information",
        "5.6(a)",
        [
          "An electronic unit may hold several kinds of information at once. Instructions describe operations, configuration identifies selected options, and working data contains temporary values used during operation. Memory technology is chosen partly according to how long each item must be retained.",
          "Volatile memory needs power to retain its contents. Common working RAM gives the processor fast access to changing values. Nonvolatile memory retains information without continuous power. Flash memory is one example used for stored programs or configuration in suitable designs.",
          "A restart can therefore produce several different changes at once. A temporary calculation may begin again, stored software remains available, and the unit may read its configuration back from nonvolatile storage. A written system description establishes which values a particular design preserves.",
        ],
        airframe,
        "A restart has different effects on live calculations, stored instructions and retained settings.",
        "A simulated display unit restarts",
        [
          step(
            "During normal operation",
            "The model stores its display program in flash and a rapidly changing sample buffer in ordinary volatile RAM. The buffer holds recent measurements temporarily.",
          ),
          step(
            "While power is absent",
            "The flash retains the program. The contents of ordinary volatile RAM are lost as power is removed. The previous samples are no longer available from that buffer.",
          ),
          step(
            "At the next start",
            "The unit begins executing its stored program and fills a fresh buffer with incoming samples. The recurring display layout and the fresh sample history are consistent with this memory arrangement.",
          ),
        ],
        "Information can survive a power interruption only if its storage or backup arrangement provides retention.",
      ),
      chapter(
        "How an LCD turns pixel data into light",
        "5.11",
        [
          "A transmissive liquid-crystal display uses a separate light source behind the panel. A pixel contains controllable elements that change how much of that light passes. A colour panel commonly divides a pixel into red, green and blue subpixels.",
          "The liquid-crystal material acts on light passing between polarising layers. The applied electrical state changes the amount transmitted. By controlling the subpixels, the display produces different combinations of colour and brightness across the image.",
          "The image therefore depends on several functions. The graphics electronics determine the intended pixel pattern, the panel drives its pixels, and the backlight supplies illumination. A visible change in overall brightness and a change in the numerical source data arise at different points in that chain.",
        ],
        airframe,
        "The pixel pattern and the backlight contribute separate parts of an LCD image.",
        "One symbol on a dimmed screen",
        [
          step(
            "The requested image",
            "A model graphics unit requests a green numeral on a dark background. The pixel pattern specifies where the bright numeral and the dark surrounding area should appear.",
          ),
          step(
            "The panel response",
            "In the symbol area, the panel allows a greater contribution from green subpixels than from red or blue. The colour filters and controlled light transmission produce the displayed colour.",
          ),
          step(
            "A change in illumination",
            "With an unchanged pixel command, reducing the backlight lowers the visible brightness of the numeral. The numerical parameter sent to the graphics unit can remain the same.",
          ),
        ],
        "A display combines information processing with the physical production and control of light.",
      ),
    ],
    6: [
      chapter(
        "Spring rate and stored energy",
        "6.7",
        [
          "A spring changes shape under load and can return energy as it moves back toward its original shape. A compression spring shortens under an axial push, an extension spring lengthens under a pull, and a torsion spring resists rotation.",
          "Over a linear working range, the change in force is proportional to the change in displacement. Spring rate is the ratio of these changes, often expressed in newtons per millimetre. A force–displacement graph with a constant slope represents a constant rate.",
          "Work done during compression is the area under the force–displacement curve. For a linear spring starting at zero force this area is triangular, giving stored energy ½kx². A preloaded spring already exerts an initial force, so its energy change over further travel also includes the work against that preload.",
        ],
        general,
        "A force–displacement graph gives both the spring rate and the energy stored during movement.",
        "A linear compression spring on a test plot",
        [
          step(
            "Read the slope",
            "A model spring needs 40 N at 4 mm compression and 80 N at 8 mm. The force change of 40 N over 4 mm gives a rate of 10 N/mm.",
          ),
          step(
            "Read a further point",
            "From an unloaded origin, 12 mm of compression corresponds to 10 × 12 = 120 N while the same linear relation holds.",
          ),
          step(
            "Find the area",
            "The triangular area under the graph is ½ × 120 N × 0.012 m = 0.72 J. Converting millimetres to metres makes the result a joule.",
          ),
        ],
        "The slope gives force per unit travel. The area gives work and, for an ideal elastic spring, the energy stored.",
      ),
      chapter(
        "Riveted joints and load transfer",
        "6.5.4",
        [
          "A solid rivet has a manufactured head and a shank before assembly. The other end becomes the formed head. In a lap joint the sheets overlap, and relative movement of the sheets loads the rivet and the surrounding material.",
          "A force trying to slide the sheets apart can shear the rivet across the interface between sheets. The shank also presses on the walls of the holes. This local contact load is described as bearing, and the sheet around the hole carries it into the rest of the structure.",
          "The load path depends on the arrangement of sheets and fasteners. A drawing with one overlap has one interface through a shank. A symmetric double-cover arrangement can produce two interfaces. Load sharing in an actual joint depends on its geometry, stiffness and condition.",
        ],
        airframe,
        "The interfaces between the joined sheets determine where shear and bearing loads act.",
        "Comparing simplified single- and double-shear joints",
        [
          step(
            "One shear plane",
            "In a simple two-sheet overlap, a 600 N load transmitted by one rivet crosses one sheet interface. The ideal average shear force on that plane is 600 N.",
          ),
          step(
            "Two shear planes",
            "A symmetric model places a central plate between two outer plates. If the outer plates share the same 600 N total equally, each interface transmits 300 N through the rivet.",
          ),
          step(
            "The remaining load path",
            "In both cases each plate also transmits load by bearing against the shank. Counting the shear planes alone does not establish a joint’s strength or an allowable load.",
          ),
        ],
        "A fastener and the surrounding material share a load path. Both the shear planes and the bearing surfaces matter.",
      ),
    ],
    7: [
      chapter(
        "Sheet-metal bends and the neutral layer",
        "7.14.1",
        [
          "Bending a strip changes the lengths of material fibres through its thickness. Fibres on the outer surface follow a longer arc and are stretched. Those on the inner surface follow a shorter arc and are compressed. Between them lies a layer with little longitudinal change in length.",
          "The length along this neutral layer provides a reference for the flat length taken up by a bend. This curved portion is called bend allowance. Its value depends on the bend angle and the radius of the neutral layer. The actual location of that layer depends on the material and forming conditions.",
          "A formed drawing can show lengths to an outside corner, to a tangent point or to a centreline. Those references describe different distances. A geometrical model that adds straight lengths measured to tangent points can add the neutral-layer arc directly without counting the curved segment twice.",
        ],
        airframe,
        "The neutral-layer arc connects a flat strip length to its curved section after bending.",
        "An idealised right-angle bracket drawing",
        [
          step(
            "Locate the straight portions",
            "A teaching drawing gives two straight neutral-layer lengths, 30 mm and 45 mm, each ending at its tangent to the bend. The neutral-layer bend radius is specified as 4 mm for this exercise.",
          ),
          step(
            "Measure the arc geometrically",
            "A 90° bend occupies one quarter of a circle, so its neutral arc is 2π × 4 ÷ 4 ≈ 6.28 mm. This is the bend allowance in the model.",
          ),
          step(
            "Combine the lengths",
            "The ideal developed length is 30 + 6.28 + 45 = 81.28 mm. A different radius or a different reference for the straight dimensions would change the calculation.",
          ),
        ],
        "A bend consumes a finite arc length. The reference used for each dimension determines how those lengths combine.",
      ),
      chapter(
        "Layer direction in additive manufacturing",
        "7.14.3",
        [
          "Additive manufacturing builds a part from successive additions of material using a digital definition. In a powder-bed fusion process, selected areas of a powder layer are fused. Repeating the process produces a three-dimensional shape.",
          "Build direction identifies the direction in which layers accumulate. A surface parallel to the build plate and one inclined to it meet the layers differently. The choice of orientation can affect surface form, dimensional accuracy, thermal history and the internal structure of a material.",
          "Direction-dependent behaviour is called anisotropy. A mechanical property measured along one direction can differ from its value in another. A manufacturing record that identifies build orientation makes test results easier to relate to the part and to the conditions under which it was produced.",
        ],
        nist,
        "Build orientation links the digital shape to both the surface produced and the material evidence used to describe it.",
        "Comparing two witness specimens",
        [
          step(
            "The matched geometry",
            "Two teaching specimens use the same nominal alloy and the same external dimensions. One is built with its long axis parallel to the build plate and the other perpendicular to it.",
          ),
          step(
            "The changed relationship",
            "A tensile load along each specimen’s long axis therefore acts in different directions relative to the build layers. Their recorded strengths may differ even with the same drawing dimensions.",
          ),
          step(
            "The interpretation",
            "A meaningful comparison retains the build direction, material condition and test direction with each result. The example establishes why direction matters without assuming which specimen will be stronger.",
          ),
        ],
        "A digital shape defines geometry. Build history and test orientation help establish the properties of the material that fills it.",
      ),
    ],
    8: [
      chapter(
        "Load factor in a coordinated level turn",
        "8.3",
        [
          "A banked wing tilts the lift vector. In a coordinated turn at constant altitude, its vertical component balances weight in a simple model with negligible vertical thrust. The horizontal component provides the inward acceleration that curves the flight path.",
          "If the bank angle is φ, the vertical component is L cos φ. Maintaining altitude therefore requires L cos φ = W. Dividing by weight gives the load factor n = L/W = 1/cos φ. The factor measures the lift required relative to the aircraft’s weight in this model.",
          "At unchanged speed, density and wing area, extra lift has to come from a larger lift coefficient. For a fixed maximum coefficient, the minimum speed capable of supplying a given lift scales with the square root of that lift. This links load factor with the speed at which the critical angle of attack is reached.",
        ],
        turns,
        "Resolving a tilted lift vector explains how a steady turn changes lift demand.",
        "Comparing a level wing with a 60° bank",
        [
          step(
            "The level-wing case",
            "In straight, level flight a hypothetical aeroplane weighing 6,000 N needs approximately 6,000 N of lift under the stated assumptions. The load factor is one.",
          ),
          step(
            "The banked case",
            "At 60° bank, cos 60° = 0.5. A lift of 12,000 N gives the required 6,000 N vertical component, so the load factor is two.",
          ),
          step(
            "The speed relationship",
            "With the same maximum lift coefficient and density, doubling the lift required raises the corresponding stall speed by √2, about 1.41. This comparison describes the force requirements in the idealised model.",
          ),
        ],
        "The vertical component supports weight. The inward component changes the direction of travel.",
      ),
      chapter(
        "Glide angle and aerodynamic efficiency",
        "8.3",
        [
          "In a steady unpowered glide through still air, lift acts perpendicular to the flight path and drag acts along it against the motion. Resolving weight into components along and perpendicular to the path explains how both aerodynamic forces can be balanced while the aircraft descends.",
          "For a descent angle γ below the horizontal, the weight component along the path is W sin γ and the perpendicular component is W cos γ. In equilibrium, D = W sin γ and L = W cos γ. Dividing gives D/L = tan γ.",
          "The same tangent appears in the geometry of the trajectory. Height lost divided by horizontal distance equals tan γ. For steady conditions without wind, the horizontal distance per unit height lost therefore equals lift divided by drag. A wind changes distance over the ground relative to distance through the air.",
        ],
        glide,
        "The force triangle in a steady glide has the same angle as the triangle traced by its flight path.",
        "Two ideal glides from the same relative height",
        [
          step(
            "The first glide",
            "A model has an L/D of 12 in steady still air. Over a loss of 200 m of height, the ideal horizontal distance is 12 × 200 = 2,400 m.",
          ),
          step(
            "The second glide",
            "At another steady condition its L/D is 9. For the same 200 m height loss the corresponding distance is 1,800 m. The lower ratio means a steeper glide path.",
          ),
          step(
            "The missing time scale",
            "Distance per height alone gives the path angle. Finding descent time would also require speed, because two motions along the same angle can cover their paths at different rates.",
          ),
        ],
        "Lift-to-drag ratio determines the still-air glide angle. Speed adds the time scale needed to describe descent rate.",
      ),
    ],
  };
})();
