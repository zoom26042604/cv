import { isDay, moon, moonPath } from "./sky";
import { recall, remember } from "./memory";
import { still } from "./still";

type Season = "spring" | "summer" | "autumn" | "winter";
const page = () => document.documentElement;

const looks: Record<Season, { colors: string[]; count: number; fall: number; sway: number }> = {
  spring: { colors: ["#ffb3c1", "#ff9fb0", "#ffe1e6"], count: 34, fall: 26, sway: 38 },
  summer: { colors: ["#ffe08a", "#ffc24a"], count: 26, fall: -7, sway: 24 },
  autumn: { colors: ["#e2602a", "#ffb45a", "#a83c1a", "#c98a2f"], count: 30, fall: 44, sway: 52 },
  winter: { colors: ["#ffffff", "#dcebf2", "#b9d3e2"], count: 90, fall: 40, sway: 22 },
};

const shapes: Record<Season, (pen: CanvasRenderingContext2D, size: number) => void> = {
  spring: (pen, size) => {
    pen.ellipse(0, 0, size, size * 0.55, 0, 0, Math.PI * 2);
  },
  summer: (pen, size) => {
    pen.arc(0, 0, size * 0.42, 0, Math.PI * 2);
  },
  autumn: (pen, size) => {
    pen.moveTo(-size, size * 0.7);
    pen.quadraticCurveTo(-size * 0.7, -size, size, -size);
    pen.quadraticCurveTo(size * 0.9, size * 0.8, -size, size * 0.7);
  },
  winter: (pen, size) => {
    for (let i = 0; i < 6; i += 1)
      pen.lineTo(Math.cos(i * 1.05) * size * 0.55, Math.sin(i * 1.05) * size * 0.55);
  },
};

export function changeSeasons() {
  const buttons = [...document.querySelectorAll<HTMLButtonElement>("[data-pick]")];
  const mark = () => {
    for (const button of buttons)
      button.setAttribute("aria-pressed", String(button.dataset.pick === page().dataset.season));
  };
  for (const button of buttons) {
    button.addEventListener("click", () => {
      const pick = button.dataset.pick as Season;
      page().dataset.season = pick;
      remember("season", pick === page().dataset.today ? null : pick);
      mark();
      dispatchEvent(new Event("stillness"));
    });
  }
  mark();
}

export function followTheSky() {
  const button = document.querySelector<HTMLButtonElement>("[data-light-switch]");
  const shine = document.querySelector<SVGPathElement>("[data-moon]");
  if (!button || !shine) return;
  const now = () => (isDay(new Date()) ? "day" : "night");
  const names = (button.dataset.phases ?? "").split("|");
  const mark = () => {
    const { angle, phase } = moon(new Date());
    shine.setAttribute("d", moonPath(angle, Number(shine.dataset.moon)));
    const night = page().dataset.light === "night";
    const label = night ? `${button.dataset.day} (${names[phase]})` : (button.dataset.night ?? "");
    button.setAttribute("aria-label", label);
    button.title = label;
  };
  button.addEventListener("click", () => {
    const light = page().dataset.light === "night" ? "day" : "night";
    page().dataset.light = light;
    remember("light", light === now() ? null : light);
    mark();
  });
  setInterval(() => {
    if (!recall("light")) {
      page().dataset.light = now();
      mark();
    }
  }, 60_000);
  mark();
}

export function letItFall() {
  const canvas = document.querySelector<HTMLCanvasElement>("[data-weather]");
  const scene = document.querySelector<HTMLElement>("[data-surface]");
  const pen = canvas?.getContext("2d");
  if (!canvas || !scene || !pen) return;
  let width = 0,
    height = 0,
    frame = 0,
    last = 0,
    visible = false,
    calm: DOMRect[] = [];
  const pieces = Array.from({ length: 90 }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: 4 + Math.random() * 6,
    phase: Math.random() * 6.28,
    speed: 0.6 + Math.random() * 0.8,
  }));

  const clear = (x: number, y: number) =>
    calm.reduce((least, { left, right, top, bottom }) => {
      const far = Math.hypot(Math.max(left - x, 0, x - right), Math.max(top - y, 0, y - bottom));
      return Math.min(least, Math.max(0, far - 8) / 40);
    }, 1);

  const draw = (step: number) => {
    const season = (page().dataset.season ?? "autumn") as Season;
    const { colors, count, fall, sway } = looks[season];
    const total = Math.round(count * Math.min(1, 0.35 + width / 1900));
    pen.clearRect(0, 0, width, height);
    pieces.slice(0, total).forEach((piece, i) => {
      piece.phase += step * piece.speed;
      piece.y = (piece.y + (fall * piece.speed * step) / height + 1) % 1;
      piece.x = (piece.x + (Math.sin(piece.phase) * sway * step) / width + 1) % 1;
      pen.save();
      pen.translate(piece.x * width, piece.y * height);
      pen.rotate(season === "winter" ? piece.phase * 0.4 : Math.sin(piece.phase) * 1.4 + i);
      const glow = season === "summer" ? 0.35 + 0.65 * Math.abs(Math.sin(piece.phase * 1.3)) : 1;
      pen.globalAlpha = glow * clear(piece.x * width, piece.y * height);
      pen.fillStyle = colors[i % colors.length];
      pen.beginPath();
      shapes[season](pen, piece.size);
      pen.fill();
      pen.restore();
    });
  };
  const paint = (now: number) => {
    draw(Math.min(0.05, (now - last) / 1000));
    last = now;
    frame = requestAnimationFrame(paint);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (!visible) return;
    if (still()) {
      draw(0);
      return;
    }
    last = performance.now();
    frame = requestAnimationFrame(paint);
  };
  new ResizeObserver(() => {
    const sharp = Math.min(devicePixelRatio, 2);
    ({ clientWidth: width, clientHeight: height } = scene);
    canvas.width = width * sharp;
    canvas.height = height * sharp;
    pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    const { left, top } = scene.getBoundingClientRect();
    calm = [...scene.querySelectorAll(".intro, .looking, .hello .actions")].map((words) => {
      const box = words.getBoundingClientRect();
      return new DOMRect(box.left - left, box.top - top, box.width, box.height);
    });
    update();
  }).observe(scene);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(scene);
  addEventListener("stillness", update);
}
