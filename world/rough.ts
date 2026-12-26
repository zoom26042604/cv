export function random(seed: string) {
  let state = 2166136261;
  for (const letter of seed) state = Math.imul(state ^ letter.charCodeAt(0), 16777619);
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Point = readonly [number, number];

const draw = (points: Point[]) => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;

export function cave(seed: string, width: number, height: number, inset: number) {
  const next = random(seed);
  const shake = (amount: number) => (next() - 0.5) * 2 * amount;
  const corners: Point[] = [
    [inset, height - inset],
    [inset, inset + 34],
    [inset + 40, inset],
    [width - inset - 52, inset],
    [width - inset, inset + 26],
    [width - inset, height - inset],
  ];
  const points: Point[] = [];
  corners.forEach(([x, y], i) => {
    const [toX, toY] = corners[(i + 1) % corners.length];
    const steps = Math.max(1, Math.round(Math.hypot(toX - x, toY - y) / 34));
    const floor = i === corners.length - 1;
    for (let step = 0; step < steps; step += 1) {
      const t = step / steps;
      const amount = floor ? 0.8 : 4.5;
      points.push([x + (toX - x) * t + shake(amount), y + (toY - y) * t + shake(amount)]);
    }
  });
  return draw(points);
}

export function ridge(seed: string, width: number, height: number, step: number) {
  const next = random(seed);
  const points: Point[] = [[0, height]];
  for (let x = 0; x < width; x += step * (0.5 + next())) points.push([x, height * (0.12 + next() * 0.62)]);
  points.push([width, height * 0.4], [width, height]);
  return draw(points);
}

export function stone(seed: string, size: number) {
  const next = random(seed);
  const sides = 5 + Math.floor(next() * 3);
  return draw(
    Array.from({ length: sides }, (_, i) => {
      const angle = ((i + next() * 0.5) / sides) * Math.PI * 2;
      const reach = size * (0.65 + next() * 0.35);
      return [Math.cos(angle) * reach * 1.35, Math.sin(angle) * reach] as const;
    }),
  );
}

export function scatter(seed: string, count: number) {
  const next = random(seed);
  return Array.from({ length: count }, (_, i) => ({
    id: `${seed}-${i}`,
    aside: i % 3 !== 0,
    x: i % 3 === 0 ? 20 + next() * 72 : next() < 0.5 ? next() * 6 : 93 + next() * 7,
    y: ((i + next()) / count) * 100,
    size: 7 + next() * 20,
    turn: next() * 360,
    kind: next(),
  }));
}
