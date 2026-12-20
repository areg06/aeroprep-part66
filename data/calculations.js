// Engineering exercises with reproducible inputs. A family counts as ONE pattern.
// New patterns get their own stable slug. Never use numeric variations as syllabus coverage.
window.calculationBank = function* () {
  const sets = [];
  const f = (v) => String(Number(v.toFixed(3)));
  function add(topic, id, unit, exercise) {
    sets.push({ topic, id, unit, exercise });
  }
  // Each exercise returns its stem, result, two common mistakes and the reasoning.
  add("1.1", "ratio", "mm", (x, y) => [
    `On a 1:${y} scale drawing a flange is ${x} mm across. What is its actual diameter?`,
    x * y,
    x / y,
    x * y * 10,
    `Each paper millimetre represents ${y} mm. Multiply ${x} by ${y}.`,
  ]);
  add("1.1", "percent", "L", (x, y) => [
    `A tank holds ${x * 10} L. How much remains after ${y * 2}% of that volume is used?`,
    x * 10 * (1 - y * 0.02),
    x * 10 * y * 0.02,
    x * 10 * (1 + y * 0.02),
    `The remaining fraction is ${100 - 2 * y}%. Apply it to the original ${x * 10} L.`,
  ]);
  add("1.2", "algebra", "", (x, y) => [
    `A sensor is modelled by V = ${y}x + 3. Find x if V = ${x * y + 3}.`,
    x,
    x + 6 / y,
    (x * y + 3) / y,
    `Subtract the offset of 3, then divide ${x * y} by the gain of ${y}.`,
  ]);
  add("1.3", "area", "cm²", (x, y) => [
    `A rectangular skin sample measures ${x} cm by ${y * 5} mm. What is its area?`,
    (x * y) / 2,
    x * y * 5,
    (x * y) / 20,
    `Convert the second edge to ${y / 2} cm. Area equals length multiplied by width.`,
  ]);
  add("1.3", "diagonal", "mm", (x, y) => [
    `What is the diagonal of a rectangular plate ${x * 3} mm wide and ${y * 4} mm high?`,
    Math.hypot(x * 3, y * 4),
    3 * x + 4 * y,
    Math.abs(3 * x - 4 * y),
    `Use Pythagoras. The square of the diagonal is ${3 * x}² + ${4 * y}² = ${9 * x * x + 16 * y * y} mm². Take its square root.`,
  ]);
  add("2.1", "density", "kg/m³", (x, y) => [
    `A sample of mass ${x} kg occupies ${y} litres. What is its density?`,
    (1000 * x) / y,
    x / y,
    (1000 * y) / x,
    `One litre is 0.001 m³. Divide ${x} kg by ${f(y / 1000)} m³.`,
  ]);
  add("2.2.1", "torque", "N·m", (x, y) => [
    `A force of ${x * 10} N acts normally to a lever ${y} cm from its pivot. What moment results?`,
    (x * y) / 10,
    x * y * 10,
    (x * 1000) / y,
    `The perpendicular arm is ${y / 100} m. Torque equals force times arm.`,
  ]);
  add("2.2.2", "acceleration", "m/s²", (x, y) => [
    `A cart accelerates uniformly from rest to ${x} m/s in ${y} s. Find its acceleration.`,
    x / y,
    y / x,
    x * y,
    `Acceleration is the velocity change of ${x} m/s divided by ${y} seconds.`,
  ]);
  add("2.2.3", "kinetic", "J", (x, y) => [
    `What kinetic energy does a ${x} kg mass have at ${y} m/s?`,
    (x * y * y) / 2,
    x * y * y,
    (x * y) / 2,
    `Square speed before multiplying by half the mass. E = ½ × ${x} × ${y * y}.`,
  ]);
  add("2.2.4", "hydro", "kPa", (x, y) => [
    `An ideal piston of area ${y} cm² carries a normal force of ${x * 10} N. What pressure difference balances it?`,
    (100 * x) / y,
    (10 * x) / y,
    (1000 * x) / y,
    `Divide force by area, using 10,000 cm² per m². Convert the resulting pascals to kilopascals by dividing by 1,000.`,
  ]);
  add("2.5", "wave", "m", (x, y) => [
    `A wave travels at ${300 + x} m/s and has a frequency of ${10 * y} Hz. What is its wavelength?`,
    (300 + x) / (y * 10),
    (10 * y) / (300 + x),
    (300 + x) / y,
    `Wavelength equals speed divided by frequency. The wave advances ${300 + x} m during ${10 * y} cycles.`,
  ]);
  add("3.6", "ohm", "A", (x, y) => [
    `A ${y} Ω resistor is connected across ${x} V DC. What current flows?`,
    x / y,
    x * y,
    y / x,
    `Ohm’s law gives I = V/R. Divide ${x} volts by ${y} ohms.`,
  ]);
  add("3.7", "parallel", "Ω", (x, y) => [
    `What equivalent resistance is obtained by connecting ${x} Ω and ${y} Ω resistors in parallel?`,
    (x * y) / (x + y),
    x + y,
    (x + y) / 2,
    `Two parallel resistances give their product over their sum. Here that is ${x * y}/${x + y} Ω, below the smaller resistance.`,
  ]);
  add("3.8", "watts", "W", (x, y) => [
    `A DC heater draws ${y / 2} A at ${x} V. Find its electrical power.`,
    (x * y) / 2,
    (2 * x) / y,
    x * y * 2,
    `Power equals voltage times current. P = ${x} × ${y / 2}.`,
  ]);
  add("3.9", "charge", "µC", (x, y) => [
    `A ${y} µF capacitor is charged to ${x} V. Find the magnitude of charge on either plate.`,
    x * y,
    x / y,
    (x * y) / 1000,
    `Q = CV. Microfarads multiplied by volts give microcoulombs directly.`,
  ]);
  add("3.15", "transformer", "V", (x, y) => [
    `An ideal transformer has ${x * 20} primary turns and ${y * 10} secondary turns. The primary receives 115 V AC. Find secondary voltage.`,
    (115 * y) / (2 * x),
    (230 * x) / y,
    (115 * y) / x,
    `Secondary voltage is primary voltage multiplied by the secondary-to-primary turns ratio, ${y * 10}/${x * 20}.`,
  ]);
  add("4.1.1", "diode", "mA", (x, y) => [
    `A forward-biased diode with a 0.7 V drop is in series with ${y} kΩ across ${x} V DC. What current flows?`,
    (x - 0.7) / y,
    x / y,
    (x + 0.7) / y,
    `Subtract the diode drop. The resistor sees ${f(x - 0.7)} V. Volts divided by kilohms give milliamperes.`,
  ]);
  add("4.1.2", "gain", "mA", (x, y) => [
    `In its active region a transistor has current gain ${x * 4}. The base current is ${y * 10} µA. Estimate collector current.`,
    x * y * 0.04,
    x * y * 40,
    x * y * 0.4,
    `Multiply gain by base current for ${x * y * 40} µA, then divide by 1,000 for mA.`,
  ]);
  add("5.3", "adc", "V", (x, y) => [
    `A converter uses a step of ${y} mV per count and zero offset. What voltage does a code of ${x * 25} counts represent?`,
    (x * y) / 40,
    x * y * 25,
    (x * y) / 400,
    `Multiply count by step to get ${x * y * 25} mV. A volt contains 1,000 millivolts.`,
  ]);
  add("5.4", "bus", "ms", (x, y) => [
    `Ignoring gaps and overhead, how long will ${x} words of 32 bits take at ${y * 10} kbit/s?`,
    (32 * x) / (10 * y),
    x / (10 * y),
    (32 * x) / y,
    `The payload is ${x * 32} bits. A rate of ${y * 10} kbit/s transfers ${y * 10} bits each millisecond.`,
  ]);
  add("6.7", "spring", "N", (x, y) => [
    `A linear spring of rate ${x} N/mm extends by ${y / 2} mm from its unloaded length. What restoring force magnitude results?`,
    (x * y) / 2,
    (x * y) / 4,
    (2 * x) / y,
    `Hooke’s law gives force as stiffness times displacement, or ${x} × ${y / 2} N.`,
  ]);
  add("6.9", "gears", "rpm", (x, y) => [
    `A ${y + 12}-tooth driver turns at 1,200 rpm. It drives a ${x + 40}-tooth gear. Find the output speed magnitude.`,
    (1200 * (y + 12)) / (x + 40),
    (1200 * (x + 40)) / (y + 12),
    1200,
    `The larger wheel rotates more slowly. Multiply 1,200 by ${y + 12}/${x + 40}.`,
  ]);
  add("7.6", "clearance", "mm", (x, y) => [
    `A bore measures ${x}.000 mm. A shaft measures ${f(x - y / 100)} mm. What is the diametral clearance?`,
    y / 100,
    y / 200,
    y / 10,
    `Subtract the shaft diameter from the bore diameter. Halving this would give radial clearance.`,
  ]);
  add("7.16", "balance", "m", (x, y) => [
    `Two masses are measured from the same datum. One is ${x} kg at 1 m, the other ${y} kg at 3 m. Where is their combined centre of gravity?`,
    (x + 3 * y) / (x + y),
    2,
    (3 * x + y) / (x + y),
    `Add moments (${x + 3 * y} kg·m) and divide by combined mass (${x + y} kg).`,
  ]);
  add("7.14.1", "bend", "mm", (x, y) => [
    `A bend through ${y * 5}° has a neutral-axis radius of ${x} mm. What length lies along that arc?`,
    (Math.PI * x * y) / 36,
    (Math.PI * x * y) / 72,
    (Math.PI * x * y) / 18,
    `Multiply the full circumference, 2π × ${x}, by the fraction ${y * 5}/360.`,
  ]);
  add("8.1", "dynamic", "Pa", (x, y) => [
    `At an air density of ${(80 + y * 2) / 100} kg/m³, what is dynamic pressure at ${2 * x} m/s?`,
    (0.8 + y * 0.02) * 2 * x * x,
    (0.8 + y * 0.02) * 4 * x * x,
    (0.8 + y * 0.02) * x,
    `Use q = ½ρV². The squared speed is ${4 * x * x} m²/s².`,
  ]);
  add("8.3", "lift", "N", (x, y) => [
    `A wing has area ${y} m² and lift coefficient 0.6. Dynamic pressure is ${x * 100} Pa. Calculate lift.`,
    x * y * 60,
    x * y * 100,
    x * y * 30,
    `Multiply dynamic pressure by area and lift coefficient. The pressure term already includes the factor ½.`,
  ]);
  add("8.4", "mach", "", (x, y) => [
    `A true airspeed of ${x * 5} m/s is recorded where sound travels at ${300 + y} m/s. Find the Mach number.`,
    (5 * x) / (300 + y),
    (300 + y) / (5 * x),
    (5 * x) / 340,
    `Mach number uses local speed of sound. Divide ${x * 5} by ${300 + y}.`,
  ]);
  add("11.4", "cabin", "kPa", (x, y) => [
    `Absolute cabin pressure is ${x + 55} kPa. Outside pressure is ${y + 15} kPa. What is the positive cabin differential?`,
    x + 40 - y,
    x + 70 + y,
    y - x - 40,
    `Cabin differential is inside pressure minus outside pressure. Both pressures here share the same absolute reference.`,
  ]);
  add("11.11", "ram", "N", (x, y) => [
    `Ignoring losses and return pressure, what force does ${x * 4} bar supply across a piston face of ${y} cm²?`,
    40 * x * y,
    4 * x * y,
    400 * x * y,
    `One bar is 100,000 Pa and one cm² is 0.0001 m². Each bar acting on one cm² produces 10 N.`,
  ]);
  add("11.6", "loads", "A", (x, y) => [
    `A 28 V bus feeds ${x} parallel lamps rated ${y * 7} W each at 28 V. Find total current.`,
    (x * y) / 4,
    y / 4,
    x * y * 7,
    `Add lamp powers for ${x * y * 7} W. Divide that total by the bus voltage of 28 V.`,
  ]);
  add("12.3", "rotor", "Hz", (x, y) => [
    `A rotor turns at ${x * 10 + y} rpm. Find the once-per-revolution frequency.`,
    (x * 10 + y) / 60,
    x * 10 + y,
    (x * 10 + y) / 30,
    `Divide ${x * 10 + y} rotations per minute by the 60 seconds in one minute.`,
  ]);
  add("12.4", "reduction", "rpm", (x, y) => [
    `A gearbox receives ${x * 500} rpm with a reduction ratio of ${y + 20}:1. Find the output shaft speed.`,
    (x * 500) / (y + 20),
    (x * 500) / (y + 19),
    (x * 500) / y,
    `Each output revolution requires ${y + 20} input revolutions. Divide input rpm by that value.`,
  ]);
  add("13.5", "inverter", "W", (x, y) => [
    `An inverter supplies ${x * 20} W of real AC power at ${70 + y}% efficiency. What DC input power is needed?`,
    (2000 * x) / (70 + y),
    x * 20 * (0.7 + y / 100),
    20 * x,
    `Efficiency is output divided by input. Divide ${x * 20} W by ${(70 + y) / 100} to include losses.`,
  ]);
  add("13.8", "transducer", "kPa", (x, y) => [
    `A linear pressure channel starts at 1 V for 0 kPa and rises by 1 V per ${x} kPa. What does ${f(1 + y / 10)} V represent?`,
    (x * y) / 10,
    x * (1 + y / 10),
    x * y,
    `Subtract 1 V from the reading before multiplying the ${y / 10} V span by ${x} kPa/V.`,
  ]);
  add("14.2", "tach", "rpm", (x, y) => [
    `A shaft pickup produces ${y} pulses per revolution. It reports ${x * 100} pulses/s. Find shaft rpm.`,
    (x * 6000) / y,
    (x * 100) / y,
    x * 6000,
    `Divide pulse frequency by ${y} to find revolutions per second. Multiply by 60 to get rpm.`,
  ]);
  add("15.2", "bypass", "", (x, y) => [
    `Bypass flow is ${x * 10} kg/s and core flow is ${y + 10} kg/s. Calculate the bypass ratio.`,
    (x * 10) / (y + 10),
    1 + (x * 10) / (y + 10),
    (y + 10) / (x * 10),
    `Bypass ratio is the bypass mass flow divided by core mass flow. Exclude core air from the numerator.`,
  ]);
  add("15.2", "thrust", "N", (x, y) => [
    `An ideal jet accelerates ${x} kg/s of air from 180 m/s to ${180 + y * 10} m/s. Ignore fuel mass and pressure thrust. Find net thrust.`,
    x * 10 * y,
    x * (180 + y * 10),
    x * (360 + y * 10),
    `Momentum thrust is mass flow times velocity change. The increase is ${y * 10} m/s.`,
  ]);
  add("15.4", "compression", "kPa", (x, y) => [
    `A compressor has a total pressure ratio of ${y}:1. Inlet total pressure is ${x + 45} kPa absolute. Find outlet total pressure.`,
    (x + 45) * y,
    (x + 45) * (y - 1),
    (x + 45) / y,
    `Pressure ratio is outlet divided by inlet. Multiply inlet pressure by ${y} for the final absolute pressure.`,
  ]);
  add("16.3", "volume", "cm³", (x, y) => [
    `Swept volume is ${x * 100} cm³ and clearance volume is ${y * 10} cm³ in one cylinder. What volume lies above the piston at bottom dead centre?`,
    100 * x + 10 * y,
    100 * x - 10 * y,
    100 * x,
    `At bottom dead centre, clearance volume remains above the full swept volume. Add the two.`,
  ]);
  add("16.1", "stroke", "", (x, y) => [
    `One cylinder in a four-stroke engine operates at ${x * 120} rpm for ${y} seconds. How many complete cycles occur?`,
    x * y,
    x * 2 * y,
    x * 4 * y,
    `A cycle takes two revolutions. Divide rpm by 120 for cycles per second, then multiply by ${y}.`,
  ]);
  add("17.1", "blade", "m/s", (x, y) => [
    `A propeller of radius ${x / 25} m turns at ${y * 100} rpm. Ignoring forward motion, find rotational tip speed.`,
    (2 * Math.PI * x * y) / 15,
    (Math.PI * x * y) / 15,
    (4 * Math.PI * x * y) / 15,
    `The tip travels 2π times the radius per revolution. Multiply by ${100 * y}/60 revolutions per second.`,
  ]);
  add("18.1", "electric", "kW", (x, y) => [
    `A propulsion motor receives ${x * 2} kW electrical power. At ${75 + y}% efficiency what is its mechanical output?`,
    x * 2 * (0.75 + y / 100),
    (x * 200) / (75 + y),
    x * 2 * (0.25 - y / 100),
    `Output is input times efficiency as a fraction. The remaining ${25 - y}% represents losses.`,
  ]);
  add("18.4.1", "battery", "kWh", (x, y) => [
    `A pack has nominal voltage ${x * 10} V and rated capacity ${y * 10} Ah. Estimate nominal energy.`,
    (x * y) / 10,
    x * y * 100,
    x * y,
    `V × Ah gives Wh. Divide ${x * y * 100} Wh by 1,000 to express the energy in kWh.`,
  ]);
  for (const { topic, id, unit, exercise } of sets) {
    const unique = new Set();
    for (let x = 12; x <= 43; x++)
      for (let y = 3; y <= 18; y++) {
        const [prompt, correct, d1, d2, solution] = exercise(x, y);
        const options = [correct, d1, d2].map((v) => (f(v) + " " + unit).trim());
        if (new Set(options).size !== 3 || unique.has(prompt)) continue;
        unique.add(prompt);
        const answer = (x + 2 * y + id.length) % 3;
        options.splice(answer, 0, options.shift());
        yield {
          key: "calc-" + id + "-" + x + "-" + y,
          family: id,
          module: parseInt(topic),
          topic,
          prompt,
          options,
          answer,
          explanation: solution + " The result is " + options[answer] + ".",
          kind: "calculation",
        };
      }
  }
};
