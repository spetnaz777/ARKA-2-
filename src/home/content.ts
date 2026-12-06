/* ARKA homepage copy, in one place.
   Source of truth: ARKA Website Design Spec (Dec 2026) + arka-homepage.html
   reference, and verified business data in src/content/site.ts.
   Nothing here is invented. Items still waiting on the owner are listed in
   HOME_TODO at the bottom and are not rendered as fact. */
import { PROJECTS, SITE } from "../content/site";

export const CONTACT_URL = "/contact";
export const PHONE = SITE.phone; // (437) 242-7471
export const PHONE_HREF = SITE.phoneHref; // tel:+14372427471
export const EMAIL = SITE.email; // arka.secops@gmail.com (owner's only ARKA inbox)

export const NAV = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
] as const;

export const HERO = {
  tagline: "AI Consulting & Automation",
  place: "Toronto",
  h1a: "Put AI to work",
  h1b: "in your business.",
  sub: "Chatbots, automation, strategy and websites for growing businesses.",
  primary: "Book a free strategy call",
  secondary: "See what we do",
};

export type ServiceVisual = "chat" | "stack" | "radar" | "bars";
export const SERVICES = [
  { code: "01 // AI-RCPT", visual: "chat" as ServiceVisual, title: "AI receptionists", line: "Answers, qualifies and books. 24/7." },
  { code: "02 // AUTO-FLOW", visual: "stack" as ServiceVisual, title: "Automation", line: "Your tools, wired to run themselves." },
  { code: "03 // STRATEGY", visual: "radar" as ServiceVisual, title: "AI strategy", line: "Where AI pays off. Plan and quote." },
  { code: "04 // WEB-GROWTH", visual: "bars" as ServiceVisual, title: "Websites & growth", line: "Mobile-first sites, built for search." },
];

export const SECTORS = ["Clinics & health", "Real estate", "Professional services", "Home services", "Restaurants & retail", "Small businesses"];

/* Verified names, categories and one-line summaries from site.ts. Each row
   links to the existing case-study route /work/<slug>. */
export const WORK = PROJECTS.map((p, i) => ({
  n: String(i + 1).padStart(2, "0"),
  name: p.name,
  category: p.category,
  summary: p.summary,
  href: `/work/${p.slug}`,
}));

/* Chapter 02: the unit (3D robot bay). Copy restates verified services. */
export const UNIT = {
  status: "Unit-01 // AI-Ops · Online",
  h2a: "Meet the unit",
  h2b: "that never clocks out.",
  body: "AI receptionists that answer, qualify and book. Automations that keep your tools in sync. Designed, connected and tested by ARKA in Toronto.",
  readouts: [
    { k: "Answers", v: "24/7, every lead" },
    { k: "Books", v: "Straight to your calendar" },
    { k: "Syncs", v: "Inbox, CRM, sheets" },
  ],
  cta: "Put AI to work",
  more: "See what we build",
};

export const PROCESS = [
  { n: "01", t: "Free call", d: "We learn how you run." },
  { n: "02", t: "Plan & quote", d: "In writing, before any work." },
  { n: "03", t: "Build & launch", d: "Tested and connected." },
  { n: "04", t: "Support", d: "Monitored and improved." },
];

export const FAQ = [
  { q: "What does ARKA do?", a: "We set up AI chatbots and receptionists, automate repetitive work, advise on AI strategy, and build the websites and marketing that bring customers in." },
  { q: "Who do you work with?", a: "Small and growing businesses: clinics, real estate, professional and home services, restaurants and retail. Based in the GTA, working worldwide." },
  { q: "How much does it cost?", a: "Every project is scoped and quoted after a free strategy call. You get the price before any work starts." },
  // TODO(owner): approve this answer (written for the redesign, see HOME_TODO).
  { q: "Do I need technical skills?", a: "No. We build, connect and test everything, and walk you through how it works." },
  { q: "Which AI tools do you use?", a: "Claude, OpenAI and Google Gemini, n8n and Make for automation, and custom code where off-the-shelf tools fall short." },
  { q: "Who owns what you build?", a: "You do. The code, workflows and integrations are yours." },
];

export const CLOSING = {
  label: "Free strategy call",
  h2: "Let’s build your AI advantage.",
  sub: "Every project is scoped and quoted after a free strategy call.",
};

export const FOOTER_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
export const LEGAL = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

/* Waiting on the owner. Not rendered as fact anywhere. */
export const HOME_TODO = [
  "Project rows link to the existing /work/<slug> case studies; confirm or supply other URLs.",
  "FAQ 'Do I need technical skills?' answer: written for the redesign, needs approval.",
  "Contact email is arka.secops@gmail.com; switch when a domain inbox exists.",
  "Privacy and Terms pages are still drafts.",
  "Dune Rise font licence: file was already in the repo; confirm the licence before relying on it.",
];
