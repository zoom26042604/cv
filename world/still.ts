import { remember } from "./memory";

const page = () => document.documentElement;
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export const still = () => reduced() || page().dataset.still !== undefined;

function apply() {
  const stopped = page().dataset.still !== undefined;
  document.querySelector("[data-pause]")?.setAttribute("aria-pressed", String(stopped));
  dispatchEvent(new Event("stillness"));
}

export function watchPause() {
  document.querySelector("[data-pause]")?.addEventListener("click", () => {
    if (page().dataset.still === undefined) {
      page().dataset.still = "";
      remember("still", "1");
    } else {
      delete page().dataset.still;
      remember("still", null);
    }
    apply();
  });
  if (page().dataset.still !== undefined) apply();
}
