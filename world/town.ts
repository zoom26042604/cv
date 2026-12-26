import { broad } from "./land";
import { random } from "./rough";

const f = (value: number) => String(Math.round(value * 10) / 10);
const p = (name: string, d: string) => `<path class="${name}" d="${d}"/>`;
const box = (x: number, y: number, w: number, h: number) => `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`;
const arch = (x: number, y: number, w: number, h: number) =>
  `M${f(x)} ${f(y + h)}V${f(y + w / 2)}a${f(w / 2)} ${f(w / 2)} 0 0 1 ${f(w)} 0V${f(y + h)}Z`;
const next = random("quartier");
const floor = 396;

const bricks = (x: number, y: number, w: number, h: number, count: number) =>
  p(
    "mortar",
    Array.from(
      { length: count },
      () =>
        `M${f(x + 5 + next() * (w - 18))} ${f(y + 5 + Math.floor((next() * (h - 10)) / 5) * 5)}h${f(5 + next() * 6)}`,
    ).join(""),
  );
const tiles = (x: number, y: number, w: number, h: number, slant = 0) =>
  p(
    "tile-row",
    Array.from({ length: Math.floor(h / 5) }, (_, i) => {
      const at = y + 5 + i * 5;
      const inset = slant * (1 - (i + 1) / (h / 5));
      return `M${f(x + inset + 3)} ${f(at)}h${f(w - inset * 2 - 6)}`;
    }).join(""),
  );

function pane(
  x: number,
  y: number,
  w: number,
  h: number,
  options: { arch?: boolean; shutters?: string; flowers?: boolean; dark?: boolean; curtain?: boolean } = {},
) {
  const shell = options.arch ? arch : box;
  const cy = y + h * 0.42;
  return (
    (options.shutters
      ? p(
          `${options.shutters} thin`,
          box(x - w * 0.62, y - 1, w * 0.52, h + 2) + box(x + w * 1.1, y - 1, w * 0.52, h + 2),
        ) +
        p(
          "slat",
          Array.from(
            { length: Math.floor(h / 4) - 1 },
            (_, i) =>
              `M${f(x - w * 0.54)} ${f(y + 4 + i * 4)}h${f(w * 0.36)}M${f(x + w * 1.18)} ${f(y + 4 + i * 4)}h${f(w * 0.36)}`,
          ).join(""),
        )
      : "") +
    p("stonework", options.arch ? arch(x - 3, y - 3, w + 6, h + 3) : box(x - 3, y - 4, w + 6, 4)) +
    p("ink", shell(x - 1.4, y - 1.4, w + 2.8, h + 1.4)) +
    p(options.dark ? "pane out" : "pane", shell(x, y, w, h)) +
    (options.curtain
      ? p(
          "curtain",
          `M${f(x)} ${f(y)}h${f(w * 0.42)}Q${f(x + w * 0.34)} ${f(y + h * 0.6)} ${f(x)} ${f(y + h * 0.8)}ZM${f(x + w)} ${f(y)}h${f(-w * 0.42)}Q${f(x + w * 0.66)} ${f(y + h * 0.6)} ${f(x + w)} ${f(y + h * 0.8)}Z`,
        )
      : "") +
    p("glazing", `M${f(x + w / 2)} ${f(y)}V${f(y + h)}M${f(x)} ${f(cy)}h${f(w)}`) +
    p("stonework", box(x - 4, y + h, w + 8, 3.4)) +
    (options.flowers
      ? p("box", box(x - 3, y + h - 3, w + 6, 6)) +
        `<g class="posy">${Array.from({ length: 5 }, (_, i) => `<circle class="${i % 2 ? "posy-1" : "posy-2"}" cx="${f(x - 1 + (i * (w + 2)) / 4)}" cy="${f(y + h - 4 - (i % 2) * 2)}" r="2.7"/>`).join("")}</g>`
      : "")
  );
}
const chimney = (x: number, y: number, h: number) =>
  p("brick inked", box(x, y, 14, h)) +
  p("stonework", box(x - 2, y - 1, 18, 4)) +
  p("roof thin", box(x + 1, y - 9, 5, 9) + box(x + 8, y - 7, 5, 7));
const cornice = (x: number, y: number, w: number) =>
  p("stonework thin", box(x - 5, y, w + 10, 6)) +
  p("shade-1", box(x, y + 6, w, 4)) +
  p("dent", Array.from({ length: Math.floor(w / 9) }, (_, i) => box(x + 3 + i * 9, y + 6, 4, 4)).join(""));
const snowRow = (x: number, y: number, w: number, deep = 7) => {
  const count = Math.max(2, Math.round(w / 15));
  let d = `M${f(x)} ${f(y + 3)}Q${f(x)} ${f(y - deep)} ${f(x + 9)} ${f(y - deep)}H${f(x + w - 9)}Q${f(x + w)} ${f(y - deep)} ${f(x + w)} ${f(y + 3)}`;
  for (let i = count - 1; i >= 0; i--)
    d += `Q${f(x + ((i + 0.5) * w) / count)} ${f(y + (i % 2 ? 1 : 9))} ${f(x + (i * w) / count)} ${f(y + 3)}`;
  return p("snow", `${d}Z`);
};
const gableSnow = (x: number, y: number, half: number, drop: number) =>
  p(
    "snow",
    `M${f(x)} ${f(y - 9)}L${f(x + half + 7)} ${f(y + drop - 1)}Q${f(x + half + 1)} ${f(y + drop + 7)} ${f(x + half - 9)} ${f(y + drop - 7)}Q${f(x + half * 0.6)} ${f(y + drop * 0.74)} ${f(x + half * 0.42)} ${f(y + drop * 0.42)}Q${f(x + half * 0.2)} ${f(y + drop * 0.36)} ${f(x)} ${f(y + 9)}Q${f(x - half * 0.24)} ${f(y + drop * 0.44)} ${f(x - half * 0.44)} ${f(y + drop * 0.44)}Q${f(x - half * 0.62)} ${f(y + drop * 0.82)} ${f(x - half + 9)} ${f(y + drop - 7)}Q${f(x - half - 1)} ${f(y + drop + 7)} ${f(x - half - 7)} ${f(y + drop - 1)}Z`,
  );
const door = (x: number, y: number, w: number, h: number, tone: string) =>
  p("stonework", arch(x - 5, y - 5, w + 10, h + 5)) +
  p("ink", arch(x - 1.5, y - 1.5, w + 3, h + 1.5)) +
  p(tone, arch(x, y, w, h)) +
  p("glazing", `M${f(x + w / 2)} ${f(y)}V${f(y + h)}`) +
  p(
    "panel-line",
    box(x + 3, y + h * 0.5, w / 2 - 6, h * 0.18) +
      box(x + w / 2 + 3, y + h * 0.5, w / 2 - 6, h * 0.18) +
      box(x + 3, y + h * 0.74, w / 2 - 6, h * 0.18) +
      box(x + w / 2 + 3, y + h * 0.74, w / 2 - 6, h * 0.18),
  ) +
  `<circle class="knob" cx="${f(x + w / 2 + 3.5)}" cy="${f(y + h * 0.62)}" r="1.6"/>` +
  p("stonework", box(x - 6, y + h - 4, w + 12, 4));
const balcony = (x: number, y: number, w: number) =>
  p("stonework", box(x - 3, y, w + 6, 4)) +
  p(
    "rail-line",
    `M${f(x)} ${f(y - 16)}h${f(w)}M${f(x)} ${f(y - 2)}h${f(w)}` +
      Array.from({ length: Math.floor(w / 7) + 1 }, (_, i) => `M${f(x + i * 7)} ${f(y - 16)}v16`).join("") +
      Array.from(
        { length: Math.floor(w / 14) },
        (_, i) => `M${f(x + 3.5 + i * 14)} ${f(y - 9)}a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0`,
      ).join(""),
  );
const garland = (x: number, y: number, w: number) => {
  const middle = w * 0.5;
  const height = (at: number) => {
    const side = (at % middle) / middle;
    return y + 40 * side * (1 - side);
  };
  const flags = (spots: number[]) =>
    spots.map((spot) => box(x + w * spot - 3.5, height(w * spot), 7, 9)).join("");
  return `<g class="garland"><path d="M${x} ${y}Q${x + middle / 2} ${y + 20} ${x + middle} ${y}Q${x + middle * 1.5} ${y + 20} ${x + w} ${y}"/>${p("g1", flags([0.14, 0.62]))}${p("g2", flags([0.36, 0.86]))}</g>`;
};
const lantern = (x: number) =>
  `<g class="lamp">${p("pool", `M${x - 34} ${floor}L${x - 8} 312H${x + 8}L${x + 34} ${floor}Z`)}${p("ink", `M${x - 3} ${floor}V318H${x + 3}V${floor}ZM${x - 8} ${floor - 5}H${x + 8}V${floor}H${x - 8}ZM${x - 5} 348H${x + 5}V353H${x - 5}ZM${x - 12} 318L${x - 9} 294H${x + 9}L${x + 12} 318ZM${x - 14} 295L${x} 281L${x + 14} 295ZM${x - 2} 274H${x + 2}V284H${x - 2}Z`)}${p("glass", `M${x - 8} 314L${x - 6} 298H${x + 6}L${x + 8} 314Z`)}</g>`;

function cottage() {
  const [x, w, top] = [22, 104, 232];
  const beams = `M${x} 262H${x + w}M${x} 318H${x + w}M${x + 4} 232V${floor}M${x + w - 4} 232V${floor}M${x + w / 2} 176V${floor}M${x + 4} 318L${x + 26} 262M${x + w - 4} 318L${x + w - 26} 262M${x + 6} 236H${x + w - 6}M${x + 20} 236L${x + w / 2} 196L${x + w - 20} 236`;
  return (
    p("plaster-1 inked", `M${x} ${floor}V${top}L${x + w / 2} 166L${x + w} ${top}V${floor}Z`) +
    p("shade-1", `M${x} ${floor}V${top}L${x + 14} ${top - 18}V${floor}Z`) +
    p("beam-line", beams) +
    chimney(x + 74, 164, 36) +
    p(
      "roof inked",
      `M${x - 14} ${top + 5}L${x + w / 2} 152L${x + w + 14} ${top + 5}L${x + w + 4} ${top + 14}L${x + w / 2} 174L${x - 4} ${top + 14}Z`,
    ) +
    p(
      "tile-row",
      `M${x - 4} ${top + 2}L${x + w / 2} 160L${x + w + 4} ${top + 2}M${x - 6} ${top + 9}L${x + w / 2} 167L${x + w + 6} ${top + 9}`,
    ) +
    pane(x + 43, 200, 18, 24, { arch: true }) +
    pane(x + 24, 274, 16, 30, { shutters: "blue", flowers: true, curtain: true }) +
    pane(x + 65, 274, 16, 30, { shutters: "blue", flowers: true }) +
    pane(x + 16, 336, 26, 28, { curtain: true }) +
    door(x + 66, 332, 26, 64, "green-door") +
    gableSnow(x + w / 2, 154, w / 2 + 6, 80)
  );
}
function cafe() {
  const [x, w] = [148, 158];
  const cols = [x + 20, x + 56, x + 92, x + 126];
  const stripes = Array.from({ length: 9 }, (_, i) =>
    p(
      i % 2 ? "cream thin" : "red thin",
      `M${f(x + 3 + i * 17)} 316h17l${i < 4 ? -3 : 3} 24a8.5 8.5 0 0 1 -17 0Z`,
    ),
  ).join("");
  return (
    chimney(x + 14, 150, 40) +
    chimney(x + 128, 146, 44) +
    p("roof inked", `M${x - 6} 206L${x + 14} 172H${x + w - 14}L${x + w + 6} 206Z`) +
    tiles(x - 4, 172, w + 8, 34, 18) +
    [x + 42, x + 102]
      .map(
        (at) =>
          p("stonework thin", `M${at - 4} 204V184L${at + 9} 172L${at + 22} 184V204Z`) +
          p("pane", box(at + 3, 186, 12, 16)) +
          p("glazing", `M${at + 9} 186v16`) +
          p("snow", `M${at - 7} 186L${at + 9} 169L${at + 25} 186L${at + 9} 178Z`),
      )
      .join("") +
    p("brick-2 inked", box(x, 206, w, floor - 206)) +
    bricks(x, 212, w, 100, 70) +
    p("shade-1", box(x, 206, 10, 110)) +
    cornice(x, 204, w) +
    p(
      "stonework",
      [0, 1, 2, 3, 4, 5]
        .map(
          (i) =>
            box(x, 222 + i * 16, i % 2 ? 8 : 12, 9) +
            box(x + w - (i % 2 ? 8 : 12), 222 + i * 16, i % 2 ? 8 : 12, 9),
        )
        .join(""),
    ) +
    cols
      .map(
        (at, i) =>
          pane(at, 224, 14, 26, { shutters: "blue", curtain: i % 2 === 0, dark: i === 1 }) +
          pane(at, 270, 14, 28, { shutters: "blue", curtain: i % 2 === 1, dark: i === 3 }),
      )
      .join("") +
    balcony(x + 12, 300, w - 24) +
    p("stonework thin", box(x - 2, 308, w + 4, 6)) +
    p("wood", box(x + 4, 338, w - 8, floor - 338)) +
    [x + 12, x + 100]
      .map(
        (at) =>
          p("ink", box(at, 344, 46, 36)) +
          p("pane", box(at + 2, 346, 42, 32)) +
          p("glazing", `M${at + 23} 346v32M${at + 2} 358h42`),
      )
      .join("") +
    door(x + 68, 344, 22, 52, "blue") +
    stripes +
    p("ink", box(x + 1, 312, w - 2, 5)) +
    snowRow(x - 8, 172 + 32, w + 16, 6) +
    snowRow(x + 12, 172, w - 24, 8) +
    garland(x, 214, w) +
    [x + 28, x + 128]
      .map(
        (at) =>
          p("ink", `M${at - 12} 376h24v4h-24ZM${at - 1.5} 380h3v16h-3ZM${at - 9} ${floor - 3}h18v3h-18Z`) +
          p("red", `M${at - 5} 376v-6h7v6Z`),
      )
      .join("")
  );
}
function basilica() {
  const c = 440;
  const tiers = [
    { y: 214, half: 47, h: 34 },
    { y: 177, half: 41, h: 34 },
    { y: 140, half: 35, h: 34 },
    { y: 107, half: 29, h: 30 },
    { y: 77, half: 23, h: 27 },
  ];
  const tier = ({ y, half, h }: (typeof tiers)[number], n: number) => {
    const inner = half * 0.44;
    const wide = inner * 0.72;
    const holes = [-inner * 0.5, inner * 0.5]
      .map((at) =>
        n < 3
          ? arch(c + at - wide / 2, y + 8, wide, h - 11)
          : `M${f(c + at - wide / 2)} ${f(y + h - 3)}V${f(y + 15)}L${f(c + at)} ${f(y + 6)}L${f(c + at + wide / 2)} ${f(y + 15)}V${f(y + h - 3)}Z`,
      )
      .join("");
    const side = (half - inner) * 0.36;
    const flank = [-1, 1]
      .map((s) =>
        [0.3, 0.72]
          .map((t) => arch(c + s * (inner + (half - inner) * t) - side / 2, y + 9, side, h - 12))
          .join(""),
      )
      .join("");
    return (
      p("brick inked", box(c - half, y, half * 2, h)) +
      p("brick-2", box(c - inner, y, inner * 2, h)) +
      p("shade-1", box(c - half, y, half - inner, h)) +
      bricks(c - half, y, half * 2, h, 9) +
      p("stonework", `M${f(c - inner - 1.4)} ${y}h2.8v${h}h-2.8ZM${f(c + inner - 1.4)} ${y}h2.8v${h}h-2.8Z`) +
      p("ink", holes + flank) +
      p(
        "bell",
        n === 1 || n === 2
          ? [-inner * 0.5, inner * 0.5]
              .map((at) => `M${f(c + at - 3.4)} ${y + h - 6}q0 -11 3.4 -12q3.4 1 3.4 12Z`)
              .join("")
          : "",
      ) +
      p("stonework thin", box(c - half - 4, y - 4, half * 2 + 8, 5)) +
      p(
        "dent",
        Array.from({ length: Math.floor(half / 4) }, (_, i) => box(c - half + 2 + i * 8, y + 1, 3.4, 3)).join(
          "",
        ),
      ) +
      (n < 4
        ? ""
        : p(
            "rail-line",
            `M${c - 25} 70h50` + Array.from({ length: 9 }, (_, i) => `M${c - 24 + i * 6} 70v5`).join(""),
          ))
    );
  };
  const chapel = (x: number, w: number, y: number) =>
    p("brick-2 inked", `M${x} ${floor}V${y}H${x + w}V${floor}Z`) +
    p("shade-1", box(x, y, w * 0.24, floor - y)) +
    bricks(x, y, w, floor - y, 9) +
    p(
      "roof inked",
      `M${x - 5} ${y + 3}Q${x + w * 0.2} ${y - 13} ${x + w / 2} ${y - 22}Q${x + w * 0.8} ${y - 13} ${x + w + 5} ${y + 3}Z`,
    ) +
    p(
      "tile-row",
      `M${x + w / 2} ${y - 21}V${y + 1}M${x + w / 2} ${y - 20}Q${x + w * 0.28} ${y - 11} ${x + w * 0.2} ${y + 1}M${x + w / 2} ${y - 20}Q${x + w * 0.72} ${y - 11} ${x + w * 0.8} ${y + 1}`,
    ) +
    p("stonework", box(x - 3, y + 3, w + 6, 4)) +
    pane(x + w / 2 - 6, y + 19, 12, 28, { arch: true }) +
    p(
      "snow",
      `M${x - 6} ${y + 2}Q${x + w * 0.2} ${y - 17} ${x + w / 2} ${y - 27}Q${x + w * 0.8} ${y - 17} ${x + w + 6} ${y + 2}Q${x + w * 0.8} ${y - 6} ${x + w * 0.66} ${y - 5}Q${x + w * 0.5} ${y - 15} ${x + w * 0.34} ${y - 5}Q${x + w * 0.2} ${y - 7} ${x - 6} ${y + 2}Z`,
    );
  return (
    p("spire inked", `M${c - 21} 73L${c} -6L${c + 21} 73Z`) +
    p("spire-2", `M${c - 7} 73L${c} -6L${c + 21} 73Z`) +
    p(
      "tile-row",
      [20, 34, 48, 61].map((y) => `M${f(c - (y + 6) * 0.26)} ${y}H${f(c + (y + 6) * 0.26)}`).join(""),
    ) +
    p("gold-line", `M${c} -6V-30M${c - 6} -22H${c + 6}`) +
    `<circle class="gold-ball" cx="${c}" cy="-8" r="4"/>` +
    p("snow", `M${c - 8} 24L${c} -8L${c + 8} 24Q${c + 3} 18 ${c} 26Q${c - 4} 18 ${c - 8} 24Z`) +
    tiers
      .slice()
      .reverse()
      .map((t, i) => tier(t, 4 - i))
      .join("") +
    p("roof inked", `M${c - 118} 288L${c - 92} 250H${c + 92}L${c + 118} 288Z`) +
    tiles(c - 114, 250, 228, 38, 22) +
    p("brick inked", box(c - 108, 288, 216, floor - 288)) +
    bricks(c - 108, 292, 216, 40, 56) +
    p("stonework thin", box(c - 112, 286, 224, 6)) +
    p("dent", Array.from({ length: 25 }, (_, i) => box(c - 104 + i * 8.6, 292, 4, 4)).join("")) +
    [-92, -64, -36, -8, 20, 48, 76].map((dx) => pane(c + dx, 302, 15, 24, { arch: true })).join("") +
    snowRow(c - 118, 250 + 34, 236, 6) +
    snowRow(c - 92, 250, 184, 8) +
    p("roof inked", `M${c - 96} 352L${c - 78} 334H${c + 78}L${c + 96} 352Z`) +
    p("brick inked", box(c - 90, 352, 180, floor - 352)) +
    chapel(c - 104, 42, 346) +
    chapel(c + 62, 42, 346) +
    chapel(c - 58, 46, 338) +
    chapel(c + 12, 46, 338) +
    p("stonework inked", `M${c - 14} ${floor}V352L${c} 338L${c + 14} 352V${floor}Z`) +
    door(c - 9, 356, 18, 40, "wood")
  );
}
function hall() {
  const [x, w, top] = [578, 172, 232];
  const bays = [0, 1, 2, 3, 4, 5].map((i) => x + 13 + i * 26);
  return (
    p("brick-2 inked", box(x, top, w, floor - top)) +
    bricks(x, top, w, 90, 50) +
    p("shade-1", box(x, top, 9, floor - top)) +
    p(
      "stonework",
      [...bays, x + 169].map((at) => box(at - 7, top + 8, 5, 88)).join("") + box(x - 2, 326, w + 4, 6),
    ) +
    cornice(x, top - 4, w) +
    p(
      "rail-line stone",
      `M${x} ${top - 16}h${w}` +
        Array.from({ length: 25 }, (_, i) => `M${x + 2 + i * 7} ${top - 16}v12`).join(""),
    ) +
    p(
      "brick inked",
      `M${x + 52} ${top - 4}V${top - 22}L${x + w / 2} ${top - 50}L${x + w - 52} ${top - 22}V${top - 4}Z`,
    ) +
    p(
      "stonework",
      `M${x + 46} ${top - 21}L${x + w / 2} ${top - 55}L${x + w - 46} ${top - 21}L${x + w - 52} ${top - 16}L${x + w / 2} ${top - 46}L${x + 52} ${top - 16}Z`,
    ) +
    `<circle class="ink" cx="${x + w / 2}" cy="${top - 23}" r="13"/><circle class="clock" cx="${x + w / 2}" cy="${top - 23}" r="10.5"/>` +
    p("glazing", `M${x + w / 2} ${top - 23}v-7.5M${x + w / 2} ${top - 23}l5.4 3.2`) +
    p("ink", box(x + w / 2 - 1.5, top - 92, 3, 40)) +
    `<g class="flag">${p("red thin", `M${x + w / 2 + 2} ${top - 91}Q${x + w / 2 + 14} ${top - 96} ${x + w / 2 + 25} ${top - 90}T${x + w / 2 + 44} ${top - 90}V${top - 72}Q${x + w / 2 + 34} ${top - 68} ${x + w / 2 + 24} ${top - 73}T${x + w / 2 + 2} ${top - 73}Z`)}</g>` +
    bays
      .map(
        (at, i) =>
          pane(at, top + 18, 14, 22, { dark: i === 4 }) +
          pane(at, top + 56, 14, 30, { arch: true, curtain: i % 3 === 0, dark: i === 1 }),
      )
      .join("") +
    bays
      .map(
        (at, i) =>
          p("stonework", arch(at - 5, 338, 24, floor - 338)) +
          p("ink", arch(at - 2, 341, 18, floor - 341)) +
          (i % 2 ? "" : p("pane", arch(at + 1, 350, 12, floor - 354))),
      )
      .join("") +
    balcony(x + 58, 327, 56) +
    snowRow(x - 6, top - 4, w + 12, 6) +
    p(
      "snow",
      `M${x + 44} ${top - 20}L${x + w / 2} ${top - 60}L${x + w - 44} ${top - 20}L${x + w / 2} ${top - 48}Z`,
    ) +
    garland(x, top + 101, w)
  );
}
function mirande() {
  const [x, w] = [770, 90];
  return (
    chimney(x + 60, 128, 40) +
    p("roof inked", `M${x - 10} 176L${x + 8} 148H${x + w - 8}L${x + w + 10} 176Z`) +
    tiles(x - 8, 148, w + 16, 28, 16) +
    p("brick inked", box(x, 176, w, floor - 176)) +
    bricks(x, 210, w, 180, 70) +
    p("shade-1", box(x, 176, 9, floor - 176)) +
    p("stonework", box(x, 204, w, 4)) +
    [0, 1, 2, 3, 4]
      .map(
        (i) =>
          p("stonework", arch(x + 5 + i * 16.6, 180, 14, 24)) + p("ink", arch(x + 7 + i * 16.6, 182, 10, 22)),
      )
      .join("") +
    [222, 272]
      .map((y, r) =>
        [0, 1]
          .map((i) =>
            pane(x + 18 + i * 38, y, 15, 30, {
              shutters: "green-door",
              flowers: r === 1,
              dark: r === 0 && i === 1,
              curtain: i === 0,
            }),
          )
          .join(""),
      )
      .join("") +
    p("rail-line", `M${x + 2} 262Q${x + 45} 270 ${x + w - 2} 261`) +
    p("cream thin", `M${x + 10} 264l14 1v13l-13 -1Z`) +
    p("red thin", `M${x + 30} 266h12l3 5h-3v11h-12v-11h-3Z`) +
    p("blue thin", `M${x + 58} 266l12 -1l1 15h-4l-1 -9l-2 9h-5Z`) +
    door(x + 12, 334, 26, 62, "red") +
    pane(x + 54, 336, 22, 30, { curtain: true, flowers: true }) +
    snowRow(x - 11, 173, w + 22, 6) +
    snowRow(x + 8, 148, w - 16, 8)
  );
}
const bike = (x: number) =>
  `<g class="bike"><circle cx="${x}" cy="386" r="9"/><circle cx="${x + 27}" cy="386" r="9"/><path d="M${x} 386L${x + 8} 372H${x + 21}L${x + 13} 386HM${x}"/></g>`
    .replace(`H M${x}`, "")
    .replace(
      `HM${x}`,
      `H${x}M${x + 13} 386L${x + 6} 368M${x + 2} 368H${x + 10}M${x + 27} 386L${x + 20} 366H${x + 26}`,
    );

const [church, timbered, terrace, capitol, tall] = [basilica(), cottage(), cafe(), hall(), mirande()];
const outskirts =
  timbered +
  terrace +
  tall +
  bike(827) +
  broad("platane", 938, floor, 190, 128) +
  p(
    "ink",
    "M960 380H1003V385H960ZM962 366H1001V371H962ZM962 373H1001V377H962ZM966 385H970V396H966ZM993 385H997V396H993Z",
  ) +
  lantern(878) +
  lantern(1014);
export const town = `${church}<g class="outskirts">${outskirts}</g><g class="capitol">${capitol}</g>${lantern(321)}${lantern(563)}`;
export const townBox = "0 -34 1030 430";
