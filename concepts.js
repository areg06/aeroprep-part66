(() => {
  "use strict";

  const violet = "var(--cf-accent, #6749ae)";
  const ink = "var(--cf-ink, #3f4353)";
  const green = "var(--cf-green, #247563)";
  const number = (value, digits = 2) => Number(value.toFixed(digits)).toLocaleString("en-GB");

  function label(x, y, text, anchor = "middle", color = ink) {
    return (
      '<text x="' +
      x +
      '" y="' +
      y +
      '" text-anchor="' +
      anchor +
      '" fill="' +
      color +
      '">' +
      text +
      "</text>"
    );
  }
  function line(x1, y1, x2, y2, color = ink, width = 2) {
    return (
      '<line x1="' +
      x1 +
      '" y1="' +
      y1 +
      '" x2="' +
      x2 +
      '" y2="' +
      y2 +
      '" stroke="' +
      color +
      '" stroke-width="' +
      width +
      '" stroke-linecap="round"/>'
    );
  }
  function arrow(x1, y1, x2, y2, color = violet) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const head = 6;
    return (
      line(x1, y1, x2, y2, color, 2.5) +
      line(x2, y2, x2 - head * Math.cos(angle - 0.52), y2 - head * Math.sin(angle - 0.52), color, 2.5) +
      line(x2, y2, x2 - head * Math.cos(angle + 0.52), y2 - head * Math.sin(angle + 0.52), color, 2.5)
    );
  }
  function rect(x, y, width, height, fill, stroke = "none", radius = 0) {
    return (
      '<rect x="' +
      x +
      '" y="' +
      y +
      '" width="' +
      width +
      '" height="' +
      height +
      '" rx="' +
      radius +
      '" fill="' +
      fill +
      '" stroke="' +
      stroke +
      '"/>'
    );
  }
  function point(x, y, fill = violet) {
    return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + fill + '"/>';
  }
  function figureModel(drawing, result, detail) {
    return { drawing, result, detail };
  }

  const figures = {
    "1-0": {
      title: "A square measured in two units",
      label: "Side length",
      min: 1,
      max: 10,
      initial: 4,
      readout: (value) => number(value / 10) + " m",
      draw(tiles) {
        const side = tiles * 10;
        const top = 124 - side;
        let grid = rect(43, top, side, side, "var(--cf-tint, #e3d9f9)", violet);
        for (let i = 1; i < tiles; i++) {
          grid +=
            line(43 + 10 * i, top, 43 + 10 * i, 124, "var(--cf-edge, #a791cc)", 1) +
            line(43, top + i * 10, 43 + side, top + i * 10, "var(--cf-edge, #a791cc)", 1);
        }
        const metres = number(tiles / 10);
        const area = tiles * tiles;
        return figureModel(
          grid +
            label(43, 144, metres + " m per side", "start") +
            rect(192, 39, 20, 20, "var(--cf-tint, #e3d9f9)", violet) +
            label(223, 53, "One grid square", "start") +
            label(192, 84, "10 cm × 10 cm", "start", violet) +
            label(192, 105, "= 100 cm²", "start", violet),
          metres + " m × " + metres + " m = " + number(area / 100) + " m²",
          "There " +
            (area === 1 ? "is 1 grid square" : "are " + area + " grid squares") +
            " of 100 cm² each. The same panel covers " +
            number(area * 100) +
            " cm².",
        );
      },
    },
    "1-3": {
      title: "A point on a linear calibration graph",
      label: "Measured voltage",
      min: 2,
      max: 6,
      step: 0.25,
      initial: 4,
      readout: (value) => number(value) + " V",
      draw(v) {
        const x = 52 + (v - 2) * 62,
          y = 118 - (v - 2) * 20;
        let drawing = line(52, 22, 52, 118) + line(52, 118, 315, 118) + line(52, 118, 300, 38, green, 3);
        for (let i = 0; i <= 4; i++) {
          drawing +=
            label(52 + i * 62, 138, i + 2 + " V") + label(43, 122 - i * 20, (i + 2) * 10, "end");
        }
        drawing +=
          '<path d="M52 ' +
          y +
          " H" +
          x +
          ' V118" fill="none" stroke="' +
          violet +
          '" stroke-dasharray="4 3"/>' +
          point(x, y) +
          label(52, 17, "Indicated units", "start");
        return figureModel(
          drawing,
          number(v) + " V corresponds to " + number(v * 10) + " units",
          "The line joins 2 V at 20 units and 6 V at 60 units. Each additional volt along this interval represents ten indicated units.",
        );
      },
    },
    "2-1": {
      title: "The turning effect of a force",
      label: "Perpendicular distance",
      min: 0,
      max: 80,
      step: 5,
      initial: 30,
      readout: (value) => number(value / 100) + " m",
      draw(cm) {
        const x = 48 + cm * 3;
        return figureModel(
          rect(29, 77, 288, 8, "var(--cf-metal, #b9bdc9)", ink, 3) +
            '<path d="M48 85 l-12 21 h24 Z" fill="var(--cf-selected, #b8acd7)" stroke="' +
            violet +
            '"/>' +
            arrow(x, 30, x, 73, green) +
            label(x, 21, "80 N") +
            point(48, 81) +
            label(48, 123, "Pivot") +
            line(48, 138, x, 138, violet, 2) +
            line(48, 134, 48, 142, violet) +
            line(x, 134, x, 142, violet) +
            label(315, 153, "Arm " + number(cm / 100) + " m", "end", violet),
          "80 N × " + number(cm / 100) + " m = " + number(0.8 * cm) + " N·m",
          cm === 0
            ? "The line of action passes through the pivot. Its perpendicular distance and moment are both zero."
            : "The downward force acts to the right of the pivot and produces a clockwise moment. Moving it farther out increases the moment in direct proportion to the arm.",
        );
      },
    },
    "3-0": {
      title: "Current through a fixed resistance",
      label: "Supply voltage",
      min: 3,
      max: 24,
      step: 3,
      initial: 12,
      readout: (value) => value + " V",
      draw(v) {
        const a = v / 12;
        const circuit =
          '<path d="M62 62 V38 H148 M210 38 H283 V111 H62 V81" fill="none" stroke="' +
          ink +
          '" stroke-width="3"/>' +
          rect(148, 30, 62, 16, "var(--cf-tint, #e4dcf7)", violet, 2) +
          label(179, 23, "12 Ω") +
          line(45, 62, 79, 62, green, 3) +
          line(52, 80, 72, 80, green, 3) +
          label(36, 64, "+") +
          label(36, 85, "−") +
          label(92, 79, v + " V", "start", green) +
          arrow(83, 38, 126, 38, green) +
          rect(133, 69, 113, 11, "var(--cf-neutral, #ece9f4)", "none", 4) +
          rect(133, 69, (113 * a) / 2, 11, violet, "none", 4) +
          label(133, 98, number(a) + " A", "start", violet);
        return figureModel(
          circuit,
          "I = " + v + " V ÷ 12 Ω = " + number(a) + " A",
          "The ideal source maintains the displayed voltage across the resistor. The arrow follows conventional current from the positive terminal. Doubling the voltage doubles the current at this fixed resistance.",
        );
      },
    },
    "5-0": {
      title: "Four bits represent a number",
      label: "Decimal value",
      min: 0,
      max: 15,
      initial: 10,
      readout: (value) => String(value),
      draw(value) {
        const positions = [8, 4, 2, 1];
        let drawing = "";
        const ones = [];
        positions.forEach((weight, i) => {
          const set = Boolean(value & weight),
            x = 22 + i * 82;
          drawing +=
            label(x + 32, 39, "Weight " + weight) +
            rect(
              x,
              49,
              64,
              44,
              set ? "var(--cf-tint, #e2d8f5)" : "var(--cf-neutral, #f1f1f5)",
              set ? violet : "var(--cf-edge, #a2a4af)",
              6,
            ) +
            label(x + 32, 76, set ? "1" : "0", "middle", set ? violet : ink);
          if (set) ones.push(weight);
        });
        return figureModel(
          drawing + label(177, 126, "Most significant bit on the left"),
          value.toString(2).padStart(4, "0") + "₂ = " + value + "₁₀",
          "Each 1 contributes its place value. " +
            (ones.length
              ? "The selected weights give " + ones.join(" + ") + " = " + value + "."
              : "All four positions hold 0, so their sum is zero."),
        );
      },
    },
    "8-1": {
      title: "Lift increases with the square of airspeed",
      label: "Airspeed",
      min: 20,
      max: 50,
      step: 5,
      initial: 30,
      readout: (value) => value + " m/s",
      draw(v) {
        const lift = 0.5 * 1.2 * v * v * 10 * 0.5;
        const top = 105 - 78 * (v / 50) ** 2;
        const wing =
          '<path d="M93 105 Q123 76 178 90 Q216 99 255 110 Q168 108 102 114 Q91 114 93 105Z" fill="var(--cf-selected, #cbbce9)" stroke="' +
          violet +
          '" stroke-width="2"/>';
        return figureModel(
          wing +
            arrow(160, 104, 160, top, green) +
            label(170, top + 2, number(lift / 1000) + " kN", "start", green) +
            arrow(18, 105, 80, 105, ink) +
            label(20, 127, "Airflow", "start") +
            label(206, 138, "Fixed wing area and lift coefficient"),
          "L = ½ × 1.2 × " + v + "² × 10 × 0.5 = " + number(lift) + " N",
          "This teaching model holds air density at 1.2 kg/m³, wing area at 10 m² and lift coefficient at 0.5. With those quantities fixed, doubling the airspeed gives four times the lift.",
        );
      },
    },
    "15-0": {
      title: "Energy through a simple turbojet",
      label: "Engine section",
      options: ["Compressor", "Combustor", "Turbine", "Nozzle"],
      initial: 0,
      draw(stage) {
        const names = ["Compressor", "Combustor", "Turbine", "Nozzle"];
        const stages = [
          [
            "Shaft work raises air pressure",
            "The compressor receives mechanical work through the shaft. The air leaves it at higher total pressure and total temperature.",
          ],
          [
            "Fuel releases heat into the flow",
            "Combustion raises the gas temperature. A real combustor also incurs a small loss of total pressure.",
          ],
          [
            "Expanding gas delivers shaft work",
            "The turbine extracts part of the flow’s energy. Its shaft carries work back to the compressor.",
          ],
          [
            "The nozzle accelerates the jet",
            "The remaining pressure difference drives expansion and acceleration through the nozzle. The resulting jet contributes to thrust.",
          ],
        ];
        const parts = [
          "M20 52 L97 64 L97 93 L20 106 Z",
          "M100 63 Q136 35 178 56 L178 100 Q136 120 100 94 Z",
          "M181 58 L252 43 L252 111 L181 100 Z",
          "M255 43 L329 62 L329 96 L255 111 Z",
        ];
        let drawing = parts
          .map(
            (path, i) =>
              '<path d="' +
              path +
              '" fill="' +
              (i === stage ? "var(--cf-selected, #ccbbea)" : "var(--cf-neutral, #e7eaf0)") +
              '" stroke="' +
              (i === stage ? violet : "var(--cf-edge, #858b9a)") +
              '" stroke-width="2"/>',
          )
          .join("");
        drawing += line(34, 79, 243, 79, ink, 3);
        [41, 55, 69, 83, 199, 216, 233].forEach((x) => {
          drawing += line(x - 3, 64, x + 4, 92, ink, 2);
        });
        drawing +=
          '<path d="M129 93 Q117 78 137 66 Q140 79 153 62 Q163 83 149 93Z" fill="var(--cf-heat, #bf734e)"/>' +
          arrow(267, 79, 340, 79, green) +
          label(21, 25, "Gas flow →", "start") +
          label(175, 140, names[stage], "middle", violet);
        return figureModel(drawing, stages[stage][0], stages[stage][1]);
      },
    },
    "16-0": {
      title: "A four-stroke cylinder cycle",
      label: "Stroke",
      options: ["Intake", "Compression", "Power", "Exhaust"],
      initial: 0,
      draw(stage) {
        const intake = stage === 0,
          exhaust = stage === 3,
          down = stage % 2 === 0;
        const colors = [
          "var(--cf-mint, #d6eee8)",
          "var(--cf-tint, #ddd4ef)",
          "var(--cf-warm, #f5d8c5)",
          "var(--cf-neutral, #e3e5eb)",
        ];
        const captions = [
          [
            "The descending piston draws in a fresh charge",
            "The intake valve is open during this idealised stroke. Increasing cylinder volume allows the incoming charge to enter.",
          ],
          [
            "The rising piston compresses the charge",
            "Both valves are closed. The shrinking volume raises pressure and temperature as the crankshaft supplies work.",
          ],
          [
            "Expanding gas pushes the piston down",
            "Combustion raises the gas pressure near the top of the cycle. Both valves remain closed in this idealised power stroke as the gas expands and delivers work.",
          ],
          [
            "The rising piston expels exhaust gas",
            "The exhaust valve is open as cylinder volume decreases. Completing this stroke brings total crank rotation to two revolutions.",
          ],
        ];
        const drawing =
          rect(44, 32, 94, 52, colors[stage]) +
          '<path d="M43 120 V32 H140 V120" fill="none" stroke="' +
          ink +
          '" stroke-width="3"/>' +
          rect(44, 84, 95, 13, "var(--cf-metal, #b9bdc8)", ink, 2) +
          line(92, 98, 92, 129, ink, 5) +
          rect(57, 29, 22, 6, intake ? "var(--cf-mint, #d6eee8)" : ink) +
          rect(104, 29, 22, 6, exhaust ? "var(--cf-neutral, #e3e5eb)" : ink) +
          (intake ? arrow(68, 13, 68, 55, green) : exhaust ? arrow(115, 55, 115, 12, green) : "") +
          arrow(157, down ? 65 : 99, 157, down ? 99 : 65, violet) +
          label(184, 48, "Intake valve  ·  " + (intake ? "open" : "closed"), "start") +
          label(184, 74, "Exhaust valve  ·  " + (exhaust ? "open" : "closed"), "start") +
          label(184, 103, "Piston  ·  " + (down ? "descending" : "rising"), "start", violet);
        return figureModel(drawing, captions[stage][0], captions[stage][1]);
      },
    },
    "18-1": {
      title: "Energy accumulates over time",
      label: "Time at 24 kW",
      min: 5,
      max: 60,
      step: 5,
      initial: 15,
      readout: (value) => value + " min",
      draw(minutes) {
        const energy = (24 * minutes) / 60;
        let drawing =
          label(28, 33, "Energy delivered", "start") +
          rect(28, 52, 292, 30, "var(--cf-neutral, #ece9f3)", "none", 5) +
          rect(28, 52, (292 * minutes) / 60, 30, "var(--cf-selected, #ad98d3)", "none", 5);
        for (let i = 0; i <= 4; i++) {
          const x = 28 + i * 73;
          drawing += line(x, 86, x, 91, ink, 1) + label(x, 111, i * 6 + "");
        }
        return figureModel(
          drawing + label(174, 137, "Energy (kWh)"),
          "24 kW × " + minutes + "/60 h = " + number(energy) + " kWh",
          "The power delivered stays constant. Lengthening the interval increases the energy by the same proportion. The shaded part shows the energy delivered within the selected time.",
        );
      },
    },
  };

  const stageSvg = (drawing) =>
    '<svg class="concept-canvas" viewBox="0 0 350 158" aria-hidden="true" focusable="false">' +
    drawing +
    "</svg>";
  function modelMarkup(model) {
    return (
      stageSvg(model.drawing) +
      '<strong class="concept-result">' +
      model.result +
      '</strong><p class="concept-detail">' +
      model.detail +
      "</p>"
    );
  }
  function controls(spec) {
    if (spec.options) {
      return (
        '<div class="concept-switches" role="group" aria-label="' +
        spec.label +
        '">' +
        spec.options
          .map(
            (name, i) =>
              '<button type="button" data-concept-step="' +
              i +
              '" aria-pressed="' +
              (i === spec.initial) +
              '">' +
              name +
              "</button>",
          )
          .join("") +
        "</div>"
      );
    }
    return (
      '<label class="concept-range"><span>' +
      spec.label +
      "</span><output>" +
      spec.readout(spec.initial) +
      "</output>" +
      '<input type="range" min="' +
      spec.min +
      '" max="' +
      spec.max +
      '" step="' +
      (spec.step || 1) +
      '" value="' +
      spec.initial +
      '" aria-label="' +
      spec.label +
      '" aria-valuetext="' +
      spec.readout(spec.initial) +
      '"></label>'
    );
  }
  window.conceptFigure = function conceptFigure(moduleId, index) {
    const key = moduleId + "-" + index,
      spec = figures[key];
    if (!spec) return "";
    return (
      '<figure class="concept-figure" data-concept="' +
      key +
      '"><figcaption>' +
      spec.title +
      '</figcaption><div class="concept-view" aria-live="polite" aria-atomic="true">' +
      modelMarkup(spec.draw(spec.initial)) +
      "</div>" +
      controls(spec) +
      "</figure>"
    );
  };
  document.addEventListener("input", (event) => {
    const input = event.target.closest(".concept-figure .concept-range input");
    if (!input) return;
    const figure = input.closest(".concept-figure"),
      spec = figures[figure.dataset.concept],
      value = Number(input.value);
    const readout = spec.readout(value);
    input.setAttribute("aria-valuetext", readout);
    figure.querySelector("output").textContent = readout;
    figure.querySelector(".concept-view").innerHTML = modelMarkup(spec.draw(value));
  });
  document.addEventListener("click", (event) => {
    const button = event.target.closest(".concept-figure [data-concept-step]");
    if (!button) return;
    const figure = button.closest(".concept-figure"),
      spec = figures[figure.dataset.concept];
    figure
      .querySelectorAll("[data-concept-step]")
      .forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    figure.querySelector(".concept-view").innerHTML = modelMarkup(
      spec.draw(Number(button.dataset.conceptStep)),
    );
  });
})();
