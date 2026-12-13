// Original M01 mock aligned to the B1 column of AMC1 Appendix II to Part-66.
// https://www.easa.europa.eu/en/document-library/easy-access-rules/online-publications/easy-access-rules-continuing-airworthiness?erules-id=ERULES-1963177438-22314
window.MATHS_MOCK = (() => {
  function item(topic, prompt, options, answer, explanation) {
    return { module: 1, topic, prompt, options, answer, explanation };
  }

  return [
    item(
      "1.1 Arithmetic",
      "A stock length of tube is 1.8 m. Three pieces of 425 mm each are removed. Ignoring cutting losses, how much remains?",
      ["375 mm", "525 mm", "1,375 mm"],
      1,
      "Convert 1.8 m to 1,800 mm. The pieces use 3 × 425 = 1,275 mm, leaving 1,800 − 1,275 = 525 mm.",
    ),
    item(
      "1.1 Arithmetic",
      "A box contains 84 washers. The ratio of large to small washers is 2:5. How many large washers are there?",
      ["24", "60", "34"],
      0,
      "There are seven equal shares. Each share contains 84/7 = 12 washers, so the two large-washer shares contain 24.",
    ),
    item(
      "1.1 Arithmetic",
      "A measured clearance changes from 0.40 mm to 0.46 mm. What is the percentage increase?",
      ["6%", "13%", "15%"],
      2,
      "The increase is 0.06 mm. Divide by the original 0.40 mm and multiply by 100 to obtain 15%.",
    ),
    item(
      "1.1 Arithmetic",
      "What is the difference between 7/8 inch and 5/16 inch?",
      ["1/2 inch", "9/16 inch", "2/3 inch"],
      1,
      "Convert 7/8 to 14/16 and subtract 5/16. The result is 9/16 inch.",
    ),
    item(
      "1.1 Arithmetic",
      "Which value is 3.6 × 10⁻⁴ written as an ordinary decimal?",
      ["0.00036", "0.0036", "0.000036"],
      0,
      "A negative power of ten moves the decimal point left. Moving it four places from 3.6 produces 0.00036.",
    ),
    item(
      "1.1 Arithmetic",
      "A dial reads −7°C before the temperature rises by 12°C and then falls by 3°C. What is the final reading?",
      ["−22°C", "8°C", "2°C"],
      2,
      "The rise brings the reading to −7 + 12 = 5°C. The final fall brings it to 5 − 3 = 2°C.",
    ),

    item(
      "1.2(a) Simple expressions",
      "Simplify 5p − 2q + 3p + 4q.",
      ["8p + 2q", "8p − 6q", "10pq"],
      0,
      "Collect terms containing p and terms containing q separately. Their coefficients are 5 + 3 = 8 and −2 + 4 = 2.",
    ),
    item(
      "1.2(a) Simple expressions",
      "If a = −2 and b = 3, what is the value of a² − 2b?",
      ["−10", "−2", "10"],
      1,
      "Square the complete value of a to get (−2)² = 4. Then subtract 2 × 3 = 6, giving −2.",
    ),
    item(
      "1.2(a) Simple expressions",
      "Which expression is equivalent to 3(2x − 5) − x?",
      ["5x − 5", "7x − 15", "5x − 15"],
      2,
      "Distribute the 3 to both terms to get 6x − 15. Subtracting x leaves 5x − 15.",
    ),
    item(
      "1.2(a) Simple expressions",
      "For nonzero x, simplify x⁷ divided by x³.",
      ["x⁴", "x¹⁰", "x²¹"],
      0,
      "Three factors of x cancel from the numerator and denominator. Four factors remain, giving x to the fourth power.",
    ),

    item(
      "1.2(b) Equations",
      "Solve 4x + 7 = 39.",
      ["11.5", "8", "7"],
      1,
      "Subtract 7 from both sides to obtain 4x = 32. Dividing by 4 gives x = 8.",
    ),
    item(
      "1.2(b) Equations",
      "What value of y satisfies 3(y − 2) = 21?",
      ["5", "7", "9"],
      2,
      "Divide by 3 to obtain y − 2 = 7, then add 2 to both sides.",
    ),
    item(
      "1.2(b) Equations",
      "Solve 5x − 4 = 2x + 11.",
      ["5", "3", "7"],
      0,
      "Subtract 2x and add 4 on both sides to obtain 3x = 15. Therefore x = 5.",
    ),
    item(
      "1.2(b) Equations",
      "If x/6 + 4 = 9, what is x?",
      ["5/6", "54", "30"],
      2,
      "Subtract 4 to obtain x/6 = 5. Multiply by 6 to obtain x = 30.",
    ),
    item(
      "1.2(b) Equations",
      "The relationship v = u + at holds with a nonzero. Which expression gives t?",
      ["(v + u)/a", "(v − u)/a", "v − u/a"],
      1,
      "First subtract u from both sides to obtain v − u = at. Dividing the whole difference by a isolates t.",
    ),
    item(
      "1.2(b) Equations",
      "A shaft turns through N revolutions in time t at constant speed n, where N = nt. If N = 1,260 and n = 420 revolutions per minute, what is t?",
      ["3 minutes", "180 minutes", "1/3 minute"],
      0,
      "Rearrange to t = N/n. The revolution units cancel and 1,260/420 = 3 minutes.",
    ),
    item(
      "1.2(b) Equations",
      "A rectangle has perimeter P = 2L + 2W. Which expression gives its width W?",
      ["P − 2L", "P/2 − L", "(P − L)/2"],
      1,
      "Divide the equation by 2 to get P/2 = L + W. Subtract L to obtain the width.",
    ),
    item(
      "1.2(b) Equations",
      "A length x is positive and satisfies x² = 1.44. What is x?",
      ["0.72", "0.12", "1.2"],
      2,
      "Take the positive square root of 1.44. Checking gives 1.2 × 1.2 = 1.44.",
    ),
    item(
      "1.2(b) Equations",
      "Two lengths add to 19 cm. The longer one is 5 cm longer than the shorter. What is the shorter length?",
      ["7 cm", "12 cm", "9.5 cm"],
      0,
      "Write the lengths as x and x + 5. Then 2x + 5 = 19 and x = 7 cm.",
    ),
    item(
      "1.2(b) Equations",
      "The equation 3/x = 0.75 holds. What is x?",
      ["0.25", "4", "2.25"],
      1,
      "Multiply by x to obtain 3 = 0.75x. Dividing 3 by three-quarters gives 4.",
    ),
    item(
      "1.2(b) Equations",
      "An instrument follows y = kx + b. If y = 14, x = 4 and b = 2, what is k?",
      ["4", "3.5", "3"],
      2,
      "Substitute the known values to obtain 14 = 4k + 2. Subtract 2 and divide by 4, giving k = 3.",
    ),
    item(
      "1.2(b) Equations",
      "Which pair satisfies both p + q = 11 and p − q = 3?",
      ["p = 7, q = 4", "p = 4, q = 7", "p = 8, q = 3"],
      0,
      "Adding the equations eliminates q and gives 2p = 14. So p = 7 and q = 11 − 7 = 4.",
    ),

    item(
      "1.3(a) Constructions",
      "From the two ends of a segment, equal-radius arcs intersect on both sides of it. What does the straight line through the two intersection points construct?",
      [
        "A tangent at one endpoint",
        "The perpendicular bisector of the segment",
        "A line parallel to the segment",
      ],
      1,
      "Both intersections are equally distant from the two endpoints. The line joining them is the perpendicular bisector and passes through the midpoint.",
    ),
    item(
      "1.3(a) Constructions",
      "A circle has centre O and a point T on its circumference. How is the tangent at T oriented?",
      ["Parallel to radius OT", "At 45° to OT", "At 90° to OT"],
      2,
      "Draw OT, then construct the perpendicular through T. That perpendicular is tangent to the circle at T.",
    ),
    item(
      "1.3(a) Constructions",
      "To construct an equilateral triangle on segment AB, which pair of arcs locates the third vertex?",
      [
        "Arcs centred on A and B, both with radius AB",
        "Arcs centred on A and B, both with radius AB/2",
        "Arcs centred on the midpoint and A, both with radius AB",
      ],
      0,
      "The third vertex must be one full side length from both A and B. An intersection of the two radius-AB arcs meets that requirement.",
    ),

    item(
      "1.3(b) Graphs",
      "On a graph with current on the horizontal axis and voltage on the vertical axis, a line passes through (1 A, 5 V) and (3 A, 13 V). What is its gradient?",
      ["4 V/A", "8 V/A", "0.25 V/A"],
      0,
      "Take the change in voltage divided by the change in current. The result is (13 − 5)/(3 − 1) = 4 V/A.",
    ),
    item(
      "1.3(b) Graphs",
      "A straight calibration line connects 20°C at 2 V and 80°C at 8 V. What temperature does a reading of 5 V indicate?",
      ["40°C", "60°C", "50°C"],
      2,
      "5 V is halfway between the two voltages. Linear interpolation gives the midpoint of 20°C and 80°C, which is 50°C.",
    ),
    item(
      "1.3(b) Graphs",
      "A line is described by y = 12 − 3x. At which point does it cross the horizontal x-axis?",
      ["(0, 12)", "(4, 0)", "(−4, 0)"],
      1,
      "On the x-axis, y is zero. Solving 0 = 12 − 3x gives x = 4.",
    ),
    item(
      "1.3(b) Graphs",
      "A circular chart shows four categories from 200 observations. One sector spans 72°. How many observations does it represent?",
      ["40", "72", "56"],
      0,
      "The sector is 72/360 = one fifth of the full circle. One fifth of 200 is 40.",
    ),

    item(
      "1.3(c) Trigonometry",
      "A 400 mm brace is inclined at 30° to a horizontal base. Given sin 30° = 0.5, how high is the upper end above the base?",
      ["800 mm", "346 mm", "200 mm"],
      2,
      "The brace is the hypotenuse and the height is opposite the angle. Height = 400 × sin 30° = 200 mm.",
    ),
    item(
      "1.3(c) Trigonometry",
      "A right triangle has an angle θ with adjacent side 120 mm and opposite side 90 mm. What is tan θ?",
      ["0.60", "0.75", "1.33"],
      1,
      "Tangent is opposite divided by adjacent. The ratio is 90/120 = 0.75.",
    ),
    item(
      "1.3(c) Trigonometry",
      "A 10 N force acts at 60° above the horizontal. Given cos 60° = 0.5, what is its horizontal component?",
      ["5 N", "8.66 N", "20 N"],
      0,
      "The horizontal component is adjacent to the given angle, so multiply the force by the cosine. The result is 10 × 0.5 = 5 N.",
    ),
  ];
})();
