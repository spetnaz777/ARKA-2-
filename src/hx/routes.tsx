/* Every route except the homepage. This module (with the page copy in
   src/content) is its own chunk, so the homepage never downloads it. */
import React from "react";
import { AboutPage, BuildPage, CaseStudyPage, ContactPage, FaqIndex, JournalIndex, LegalPage, LocalPageHx, NotFoundHx, ProcessIndex, ProcessStep, STEP_PAGES, ServiceDetail, ServicesIndex, WorkIndex } from "../night/pages";
import { BUILDS } from "../content/builds";
import { LOCAL_PAGES } from "../content/growth";
import { PROJECTS, SERVICES } from "../content/site";
import { addLocalForests } from "./forest";

addLocalForests(LOCAL_PAGES.map((l) => l.slug));

export function resolvePage(path: string): { el: React.ReactNode; found: boolean } {
  if (path === "/services") return { el: <ServicesIndex />, found: true };
  const svc = path.match(/^\/services\/([a-z-]+)$/);
  if (svc && SERVICES.some((s) => s.slug === svc[1])) return { el: <ServiceDetail slug={svc[1]} />, found: true };
  if (path === "/work") return { el: <WorkIndex />, found: true };
  const cs = path.match(/^\/work\/([a-z0-9-]+)$/);
  if (cs && PROJECTS.some((p) => p.slug === cs[1])) return { el: <CaseStudyPage slug={cs[1]} />, found: true };
  if (cs && BUILDS.some((b) => b.slug === cs[1])) return { el: <BuildPage slug={cs[1]} />, found: true };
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
