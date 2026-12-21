import React, { useEffect, useReducer, useRef } from "react";
import { RouterProvider, useRouter } from "./lib/router";
import { useGlass } from "./components/fx";

// The route chunks' stylesheets, imported here so they keep the place they
// had in the single CSS bundle when the routes were static imports: before
// index.css and the other global sheets (main.tsx). Order decides the cascade
// (and which "Anurati" @font-face wins).
import "./home/tokens.css";
import "./home/materials.css";
import "./home/home.css";
import "./hx/hx.css";

/* Route chunks. The homepage and the inner pages are separate bundles, so a
   phone opening the homepage doesn't download (or parse) every inner page and
   its ~190 KB of landing-page copy, and an inner page doesn't carry the
   homepage. The chunk for the current URL is loaded before hydration
   (main.tsx; the prerendered HTML modulepreloads it, so there is no waterfall)
   and before any client-side navigation, so rendering stays synchronous. */
type HomeMod = typeof import("./home/HomeV2");
type PagesMod = typeof import("./hx/routes");
const chunks: { home?: HomeMod; pages?: PagesMod } = {};
const inflight: { home?: Promise<void>; pages?: Promise<void> } = {};

export function loadRoute(path: string): Promise<void> {
  if (path === "/") {
    if (chunks.home) return Promise.resolve();
    return (inflight.home ??= import("./home/HomeV2").then((m) => {
      chunks.home = m;
    }));
  }
  if (chunks.pages) return Promise.resolve();
  return (inflight.pages ??= import("./hx/routes").then((m) => {
    chunks.pages = m;
  }));
}
export const loadAllRoutes = () => Promise.all([loadRoute("/"), loadRoute("/404")]);

export function resolve(path: string): { el: React.ReactNode; found: boolean } | null {
  if (path === "/") return chunks.home ? { el: <chunks.home.default />, found: true } : null;
  return chunks.pages ? chunks.pages.resolvePage(path) : null;
}

/* Keeps <title>, description, canonical and OG tags in sync after client
   navigation (the initial HTML for every route is prerendered with them). */
function useHeadSync(path: string, found: boolean) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    // route metadata is only needed after a client-side navigation, so it
    // loads then instead of shipping with every first page view
    let live = true;
    import("./lib/seo").then(({ canonical, metaFor }) => {
      if (!live) return;
      const m = found ? metaFor(path) : metaFor("/404");
      document.title = m.title;
      const set = (sel: string, attr: string, val: string) => document.head.querySelector(sel)?.setAttribute(attr, val);
      set('meta[name="description"]', "content", m.description);
      set('meta[property="og:title"]', "content", m.title);
      set('meta[property="og:description"]', "content", m.description);
      set('meta[property="og:url"]', "content", canonical(path));
      set('meta[name="twitter:title"]', "content", m.title);
      set('meta[name="twitter:description"]', "content", m.description);
      set('link[rel="canonical"]', "href", canonical(path));
      set('link[rel="alternate"][hreflang="en-CA"]', "href", canonical(path));
      set('link[rel="alternate"][hreflang="x-default"]', "href", canonical(path));
      if (m.ogImage) {
        set('meta[property="og:image"]', "content", m.ogImage);
        set('meta[name="twitter:image"]', "content", m.ogImage);
      }
    });
    // move focus to the new page heading for screen-reader and keyboard users
    const h1 = document.querySelector<HTMLElement>("main h1");
    if (h1) {
      h1.setAttribute("tabindex", "-1");
      h1.focus({ preventScroll: true });
    }
    return () => {
      live = false;
    };
  }, [path, found]);
}

function Shell() {
  const { path } = useRouter();
  const [, rerender] = useReducer((n: number) => n + 1, 0);
  const page = resolve(path);
  // safety net: if the route's chunk isn't loaded yet, fetch it and render again
  useEffect(() => {
    if (!page) loadRoute(path).then(rerender, rerender);
  }, [page, path]);
  useHeadSync(path, page?.found ?? true);
  useGlass();
  // every page carries its own header, main and footer (src/hx); the entry
  // gate is plain HTML outside React (src/gate/gate.html)
  return (
    <>
      <div className="site site--hx">
        <a href="#main" className="skip-link">Skip to content</a>
        {page?.el}
      </div>
    </>
  );
}

export default function App({ url }: { url: string }) {
  return (
    <RouterProvider initialPath={url} prepare={loadRoute}>
      <Shell />
    </RouterProvider>
  );
}
