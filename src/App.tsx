import React, { useEffect, useRef } from "react";
import { RouterProvider, useRouter } from "./lib/router";
import { canonical, metaFor } from "./lib/seo";
import { Gate } from "./components/Gate";
import { useGlass, useSmoothScroll, useTouchScrollFlag } from "./components/fx";
import HomeV2 from "./home/HomeV2";
import { AboutPage, CaseStudyPage, ContactPage, FaqIndex, JournalIndex, LegalPage, LocalPageHx, NotFoundHx, ProcessIndex, ProcessStep, STEP_PAGES, ServiceDetail, ServicesIndex, WorkIndex } from "./hx/pages";
import { LOCAL_PAGES } from "./content/growth";
import { PROJECTS, SERVICES } from "./content/site";

export function resolve(path: string): { el: React.ReactNode; found: boolean } {
  if (path === "/") return { el: <HomeV2 />, found: true };
  if (path === "/services") return { el: <ServicesIndex />, found: true };
  const svc = path.match(/^\/services\/([a-z-]+)$/);
  if (svc && SERVICES.some((s) => s.slug === svc[1])) return { el: <ServiceDetail slug={svc[1]} />, found: true };
  if (path === "/work") return { el: <WorkIndex />, found: true };
  const cs = path.match(/^\/work\/([a-z-]+)$/);
  if (cs && PROJECTS.some((p) => p.slug === cs[1])) return { el: <CaseStudyPage slug={cs[1]} />, found: true };
  if (path === "/process") return { el: <ProcessIndex />, found: true };
  const st = path.match(/^\/process\/([a-z-]+)$/);
  if (st && STEP_PAGES.some((s) => s.slug === st[1])) return { el: <ProcessStep slug={st[1]} />, found: true };
  if (path === "/faq") return { el: <FaqIndex />, found: true };
  if (path === "/about") return { el: <AboutPage />, found: true };
  if (path === "/contact") return { el: <ContactPage />, found: true };
  if (path === "/privacy") return { el: <LegalPage kind="privacy" />, found: true };
  if (path === "/terms") return { el: <LegalPage kind="terms" />, found: true };
  if (path === "/blog") return { el: <JournalIndex />, found: true };
  const loc = LOCAL_PAGES.find((l) => `/${l.slug}` === path);
  if (loc) return { el: <LocalPageHx slug={loc.slug} />, found: true };
  return { el: <NotFoundHx />, found: false };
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
    // move focus to the new page heading for screen-reader and keyboard users
    const h1 = document.querySelector<HTMLElement>("main h1");
    if (h1) {
      h1.setAttribute("tabindex", "-1");
      h1.focus({ preventScroll: true });
    }
  }, [path, found]);
}

function Shell() {
  const { path } = useRouter();
  const { el, found } = resolve(path);
  useHeadSync(path, found);
  useGlass();
  useSmoothScroll();
  useTouchScrollFlag();
  // every page carries its own header, main and footer (src/hx)
  return (
    <>
      <Gate />
      <div className="site site--hx">
        <a href="#main" className="skip-link">Skip to content</a>
        {el}
      </div>
    </>
  );
}

export default function App({ url }: { url: string }) {
  return (
    <RouterProvider initialPath={url}>
      <Shell />
    </RouterProvider>
  );
}
