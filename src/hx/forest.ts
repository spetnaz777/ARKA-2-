/* Every foggy-forest band on the site has its own photograph: this list
   gives each band a fixed slot, so no image is used twice anywhere.
   Photos: public/media/forest/fNN-{1920,3840}.avif (+1920 webp), sources in
   public/media/forest/SOURCES.txt (Unsplash, free licence). */
import { PROJECTS, SERVICES } from "../content/site";

export const FOREST_COUNT = 70;
const STEPS = ["free-strategy-call", "plan-and-quote", "build-and-launch", "support-and-improve"];

const BASE_KEYS: string[] = [
  "home:unit", "home:path", "home:faq",
  "services:gta", "services:outcome",
  ...SERVICES.flatMap((s) => [`svc:${s.slug}:build`, `svc:${s.slug}:payoff`]),
  "work", ...PROJECTS.map((p) => `case:${p.slug}`),
  "process", ...STEPS.map((s) => `step:${s}`),
  "faq", "about", "contact", "journal",
];
let keys = BASE_KEYS;

/* The GTA landing-page bands come last. Their copy (src/content/growth) lives
   in the inner-page chunk, which adds them here when it loads (src/hx/routes),
   so the homepage numbers its own bands without downloading that copy. The
   order, and so every band's photo, is the same as one flat list. */
export function addLocalForests(slugs: string[]) {
  keys = [...BASE_KEYS, ...slugs.map((s) => `local:${s}`)];
}

export function forestNo(key: string) {
  const i = keys.indexOf(key);
  if (i >= 0 && i < FOREST_COUNT) return i + 1;
  let h = 0;
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return (h % FOREST_COUNT) + 1;
}
