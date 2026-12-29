/* Dark / white. The head script picks the theme before first paint; this switches it
   afterwards. The new theme opens as a circle from the switch, drawn from two still
   pictures of the page, so nothing on the page has to animate its own colours. */
export type Theme = "dark" | "light";
const KEY = "arka-theme";
const root = () => document.documentElement;

export const current = (): Theme => (root().getAttribute("data-t") === "light" ? "light" : "dark");

function paint(t: Theme) {
  root().setAttribute("data-t", t);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t === "light" ? "#f5f6f8" : "#000000");
  document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", t);
}

/** Fetch what the other theme needs while the finger is still down. */
export function warm() {
  new Image().src = "/media/moon-real-900.webp";
}

let running: ViewTransition | null = null;
export function flip(from: HTMLElement) {
  const next: Theme = current() === "dark" ? "light" : "dark";
  try { localStorage.setItem(KEY, next); } catch { /* private mode: still works for this page view */ }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return paint(next);
  const html = root();
  html.classList.add("t-swap");
  if (!document.startViewTransition) {
    // older phones: a short veil in the new colour
    const veil = document.createElement("div");
    veil.className = "t-veil";
    veil.style.background = next === "light" ? "#f5f6f8" : "#000";
    document.body.appendChild(veil);
    veil.animate({ opacity: [0, 1] }, { duration: 160, easing: "ease-out", fill: "forwards" }).finished.then(() => {
      paint(next);
      return veil.animate({ opacity: [1, 0] }, { duration: 380, easing: "ease-in-out", fill: "forwards" }).finished;
    }).finally(() => { veil.remove(); html.classList.remove("t-swap"); });
    return;
  }
  running?.skipTransition();
  const r = from.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const vt = document.startViewTransition(() => paint(next));
  running = vt;
  vt.ready.then(() => {
    html.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${Math.ceil(far)}px at ${x}px ${y}px)`] }, { duration: 680, easing: "cubic-bezier(.45, 0, .15, 1)", fill: "both", pseudoElement: "::view-transition-new(root)" });
  }).catch(() => {});
  vt.finished.finally(() => { if (running === vt) { running = null; html.classList.remove("t-swap"); } });
}

/** Keeps a page in step when the theme was changed somewhere else: another tab, or the page you swiped back from. */
export function follow() {
  const sync = () => {
    let t: string | null = null;
    try { t = localStorage.getItem(KEY); } catch { /* nothing saved */ }
    if ((t === "light" || t === "dark") && t !== current()) paint(t);
  };
  const back = (e: PageTransitionEvent) => { if (e.persisted) sync(); };
  const other = (e: StorageEvent) => { if (e.key === KEY) sync(); };
  window.addEventListener("pageshow", back);
  window.addEventListener("storage", other);
  return () => { window.removeEventListener("pageshow", back); window.removeEventListener("storage", other); };
}
