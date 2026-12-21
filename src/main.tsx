import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App, { loadRoute } from "./App";
import { normalize } from "./lib/router";
import "./index.css";
import "./polish.css";
import "./mobile.css";
import "./redesign.css";
import "./clarity.css";

// The entry gate (src/gate/gate.html) opens itself from its own inline script,
// which runs long before this module. If that script never ran (blocked by a
// stale CSP hash, say), the gate would sit there with a dead button: take it
// away so nobody is ever locked out of the site.
const gate = document.getElementById("agate") as HTMLDialogElement | null;
if (gate && !gate.open) {
  gate.remove();
  document.documentElement.classList.remove("gate-open", "intro-pending");
  document.documentElement.classList.add("gate-done");
}

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App url={window.location.pathname} />
  </StrictMode>
);

// Every route ships prerendered HTML; hydrate it. Fall back to a fresh render
// if the page was served without markup (e.g. the dev server). The page's own
// route chunk is loaded first (it is modulepreloaded from the HTML), so the
// first render matches the markup.
const start = () => {
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
};
loadRoute(normalize(window.location.pathname)).then(start, start);

// The other route set (homepage <-> inner pages) is listed by the prerender in
// <meta name="arka-prefetch">. Download it, without running it, once the page
// has loaded and the main thread is idle, so it never competes with the first
// paint; skipped on data-saver and 2G connections.
const prefetchOtherRoutes = () => {
  const list = document.querySelector<HTMLMetaElement>('meta[name="arka-prefetch"]')?.content.split(" ").filter(Boolean) ?? [];
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (!list.length || conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? "")) return;
  for (const href of list) {
    const l = document.createElement("link");
    l.rel = "prefetch";
    l.as = "script";
    l.crossOrigin = "";
    l.href = href;
    document.head.appendChild(l);
  }
};
const whenIdle = () => {
  const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
  if (w.requestIdleCallback) w.requestIdleCallback(prefetchOtherRoutes, { timeout: 4000 });
  else window.setTimeout(prefetchOtherRoutes, 1500);
};
if (document.readyState === "complete") whenIdle();
else window.addEventListener("load", whenIdle, { once: true });
