import { random } from "./rough";

const round = (value: number) => Math.round(value * 10) / 10;

export function plume(x: number, y: number, time: number, tall = 92): string {
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i <= 16; i++) {
    const h = i / 16;
    const drift =
      Math.sin(h * 7.4 - time * 1.9) * (2 + h * 13) + Math.sin(h * 3.1 - time * 0.8) * h * 9 + h * h * 12;
    const wide = 2.6 + Math.sin(Math.PI * Math.min(1, h * 0.86 + 0.1)) * 6.2 * (1 - h * 0.25);
    const half = h > 0.8 ? wide * Math.max(0.04, (1 - h) / 0.2) : wide;
    left.push(`${round(x + drift - half)} ${round(y - h * tall)}`);
    right.unshift(`${round(x + drift + half)} ${round(y - h * tall)}`);
  }
  return `M${left.join("L")}L${right.join("L")}Z`;
}

export function bank(seed: string, width: number, height: number, step: number, rough: number) {
  const next = random(seed);
  const points: [number, number][] = [];
  for (let x = -step; x <= width + step; x += step * (0.7 + next() * 0.6))
    points.push([round(x), round(rough * next())]);
  const curve = points
    .slice(1)
    .map(([x, y], i) => {
      const [px, py] = points[i];
      return `Q${px} ${py} ${round((px + x) / 2)} ${round((py + y) / 2)}`;
    })
    .join("");
  return `M${-step} ${height}V${points[0][1]}${curve}L${width + step} ${height}Z`;
}
