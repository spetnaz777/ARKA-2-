/* Every inner page. Content comes from src/content/*; nothing new is claimed.
   Each page opens on its own forest photo; space (the moon) is for the
   homepage, the legal pages and the 404. */
import { APPS, BUILDS, FLOW_RULES, buildBySlug } from "../content/builds";
import { ContactForm } from "../components/ContactForm";
import { LOCAL_PAGES, POSTS } from "../content/growth";
import { HOME_FAQ, HOME_OFFERS, HOME_STEPS, INDUSTRIES, PRINCIPLES, PROJECTS, SERVICES, SITE, projectBySlug, serviceBySlug } from "../content/site";
import { FAQ as HOME_FAQ_SHORT } from "../home/content";
import { CASE_GUIDES, aboutFaq, caseFaq, contactFaq, stepFaq, workFaq } from "../hx/faqsets";
import { PrivacyContent, TermsContent } from "../hx/legal";
import { Circuit } from "./Circuit";
import { Drawing, type SceneName } from "./Drawing";
import { Estimator } from "./Estimator";
import { Glass } from "./glass";
import { Band, Cards, Checks, Chips, Close, Faq, Hero, Page, Path, Points, Rows, Stage, Text } from "./kit";
import { AppBand, CaspianForest } from "./AppBand";
import { Shot, Shots } from "./Shots";
import { Wire } from "./Wire";

export const STEP_PAGES = [
  { slug: "free-strategy-call", ...HOME_STEPS[0] },
  { slug: "plan-and-quote", ...HOME_STEPS[1] },
  { slug: "build-and-launch", ...HOME_STEPS[2] },
  { slug: "support-and-improve", ...HOME_STEPS[3] },
];
const steps = STEP_PAGES.map((x) => ({ t: x.t, d: x.d, href: `/process/${x.slug}` }));
const SCENE: Record<string, SceneName> = { "ai-solutions": "flow", "web-development": "site", "digital-marketing": "search", "technology-consulting": "plan" };
const OFFER: SceneName[] = ["chat", "flow", "plan", "site"];

/* the drawing that fits a guide's subject */
const sceneFor = (slug: string, service: string): SceneName =>
  /receptionist|chatbot|customer|generative|llm/.test(slug) ? "chat"
  : /seo|marketing|social/.test(slug) ? "search"
  : /consult|strategy|readiness|implementation/.test(slug) ? "plan"
  : /automation|n8n|make|agents|api|crm/.test(slug) ? "flow"
  : /web|site|commerce/.test(slug) ? "site"
  : SCENE[service] ?? "flow";
const guides = (list: typeof LOCAL_PAGES) => list.map((l) => ({ name: l.short, href: `/${l.slug}` }));
const works = (list: typeof PROJECTS) => list.map((p) => ({ name: p.name, sub: p.summary, href: `/work/${p.slug}`, pic: p.slug }));

/* ── Services ───────────────────────────────────────────── */
export function ServicesIndex() {
  return (
    <Page>
      <Hero photo="services:outcome" title={["What ARKA builds", "for your business."]} intro="AI chatbots and automation that answer leads and remove busywork, AI strategy that shows where to start, and the websites and marketing they run on." crumbs={[["Home", "/"], ["Services", "/services"]]} />
      <Band mirror="services:outcome" cross={56} title="Four ways we put AI to work." lede="Pick one, or combine them.">
        <Cards label="Services" items={SERVICES.map((s) => ({ t: s.name, d: s.card, href: `/services/${s.slug}`, scene: SCENE[s.slug] }))} />
      </Band>
      <Stage scene="street" text="One system behind the front desk, the inbox and the website, so nothing waits for you." />
      <Band title="What you actually get." aside="plate" cross={58}>
        <Cards label="What you get" items={HOME_OFFERS.map((o, i) => ({ t: o.t, d: `${o.d} ${o.gets.join(". ")}.`, href: o.to, scene: OFFER[i] }))} />
      </Band>
      <Band title="Who we build for." split><Points items={INDUSTRIES.map((x) => ({ t: x.t, d: x.d, href: x.to }))} /></Band>
      <Band title="Services across Toronto & the GTA." fog="services:gta" lede={`${LOCAL_PAGES.length} plain guides, each on one job or one place.`}>
        <Chips items={guides(LOCAL_PAGES)} />
      </Band>
      <Close />
    </Page>
  );
}

export function ServiceDetail({ slug }: { slug: string }) {
  const s = serviceBySlug(slug)!;
  const local = LOCAL_PAGES.filter((l) => l.service === slug);
  const examples = s.exampleSlugs.map((x) => projectBySlug(x)).filter(Boolean) as typeof PROJECTS;
  return (
    <Page>
      <Hero photo={`svc:${slug}:payoff`} title={s.heroTitle} intro={s.intro} crumbs={[["Home", "/"], ["Services", "/services"], [s.short, `/services/${s.slug}`]]} />
      <Band mirror={`svc:${slug}:payoff`} cross={62} title="What gets in the way."><Points fog items={s.problems} /></Band>
      <Stage scene={SCENE[slug]} text={s.solution.lead} />
      <Band title="How ARKA fixes it." split><Checks items={s.solution.points} /></Band>
      <Band title="What we build." cross={50}><Cards label="What we build" items={s.capabilities} /></Band>
      <Band title="Where it pays off." cross={60} fog={`svc:${slug}:build`}><Points fog items={s.useCases} /></Band>
      <Band title="How the build runs." split aside="console"><Path steps={s.workflow} /></Band>
      {examples.length > 0 && <Band title="Related work."><Rows items={works(examples)} /></Band>}
      <Band title="Questions about this service." split aside="capsule"><Faq items={s.faq} /></Band>
      {local.length > 0 && <Band title="Go deeper."><Chips items={guides(local)} /></Band>}
      <Band title="Pairs well with." aside="plate" cross={66}><Cards label="Other services" items={SERVICES.filter((x) => x.slug !== slug).map((x) => ({ t: x.name, d: x.card, href: `/services/${x.slug}`, scene: SCENE[x.slug] }))} /></Band>
      <Close />
    </Page>
  );
}

/* ── Work ───────────────────────────────────────────────── */
export function WorkIndex() {
  return (
    <Page>
      <Hero photo="work" title={["Recent work,", "built and live."]} intro="Client websites you can visit, an automation system and three apps." crumbs={[["Home", "/"], ["Work", "/work"]]} />
      <Band mirror="work" title="Selected projects."><Shots /></Band>
      <Band title="Systems and apps." cross={58}><Cards label="Systems and apps" items={BUILDS.map((b) => ({ t: b.short, d: b.card, href: `/work/${b.slug}`, scene: b.slug === "n8n-outreach-system" ? "flow" : b.slug === "caspian-quote" ? "chat" : b.slug === "caspian-crm" ? "site" : "plan" }))} /></Band>
      <Band title="Industries in the portfolio." aside="plate"><Points items={PROJECTS.map((p) => ({ t: p.sector, d: `${p.name}, ${p.location}`, href: `/work/${p.slug}` }))} /></Band>
      <Band title="How every build runs." split aside="console"><Path steps={steps} /></Band>
      <Band title="Questions about our work." split aside="capsule"><Faq items={workFaq()} /></Band>
      <Close title="Your project could be next." />
    </Page>
  );
}

export function CaseStudyPage({ slug }: { slug: string }) {
  const p = projectBySlug(slug)!;
  const domain = p.url.replace(/^https?:\/\/(www\.)?/, "");
  return (
    <Page>
      <Hero photo={`case:${slug}`} title={[p.name]} intro={p.summary} note={`${p.sector}, ${p.location}`} crumbs={[["Home", "/"], ["Work", "/work"], [p.name, `/work/${p.slug}`]]} cta={false} />
      <Band mirror={`case:${slug}`} title="The project." lede={p.overview}>
        <Shot slug={slug} name={`Visit ${p.name}`} sub={domain} href={p.url} external alt={`The ${p.name} website, top of the homepage`} />
      </Band>
      <Band title="What the site had to do." lede={p.brief} split><Checks items={p.scope} /></Band>
      <Band title="What we built." aside="plate"><Points items={p.built} /></Band>
      <Band title="Services behind this build." cross={60}>
        <Cards label="Services behind this build" items={[
          ...["web-development", "digital-marketing"].map((k) => serviceBySlug(k)!).map((sv) => ({ t: sv.name, d: sv.card, href: `/services/${sv.slug}`, scene: SCENE[sv.slug] })),
          ...(CASE_GUIDES[slug] ?? []).map((g) => LOCAL_PAGES.find((l) => l.slug === g)!).filter(Boolean).map((l) => ({ t: l.short, d: l.eyebrow, href: `/${l.slug}`, scene: sceneFor(l.slug, l.service) })),
        ]} />
      </Band>
      <Band title={`Questions about a build like ${p.name}.`} split aside="capsule"><Faq items={caseFaq(slug)} /></Band>
      <Band title="Other projects."><Rows items={works(PROJECTS.filter((x) => x.slug !== slug))} /></Band>
      <Close title="Want something like this?" />
    </Page>
  );
}

/* ── Process ────────────────────────────────────────────── */
/** Systems and apps: the n8n outreach system and the three apps. */
export function BuildPage({ slug }: { slug: string }) {
  const b = buildBySlug(slug)!;
  const n8n = slug === "n8n-outreach-system";
  const crm = slug === "caspian-crm";
  const service = serviceBySlug(n8n ? "ai-solutions" : "web-development")!;
  const read = LOCAL_PAGES.filter((l) => (n8n ? ["n8n-make-automation-agency", "n8n-workflow-automation-toronto", "crm-automation-toronto"] : crm ? ["crm-automation-toronto", "custom-software-development-toronto", "web-app-development-toronto"] : ["custom-software-development-toronto", "web-app-development-toronto", "saas-web-app-toronto"]).includes(l.slug));
  return (
    <Page>
      <Hero title={[b.name]} intro={b.intro} crumbs={[["Home", "/"], ["Work", "/work"], [b.short, `/work/${slug}`]]} />
      {n8n ? <Circuit title="Seven workflows, one system." lede="Each one has a single job and passes its work to the next. Pick one to see what it does." more={false} /> : slug.startsWith("caspian") ? <CaspianForest><AppBand app={APPS.find((a) => a.slug === slug)!} page /></CaspianForest> : <AppBand app={APPS.find((a) => a.slug === slug)!} page />}
      {n8n && <Band title="How it stays in line." aside="plate"><Points items={FLOW_RULES} /></Band>}
      <Band title="How every build runs." split aside="console"><Path steps={steps} /></Band>
      <Band title="Related services."><Cards label="Related services" items={[
        { t: service.name, d: service.card, href: `/services/${service.slug}`, scene: SCENE[service.slug] },
        ...read.map((l) => ({ t: l.short, d: l.eyebrow, href: `/${l.slug}`, scene: sceneFor(l.slug, l.service) })),
      ]} /></Band>
      <Band title="Other projects."><Rows items={[...BUILDS.filter((x) => x.slug !== slug).map((x) => ({ name: x.short, sub: x.card, href: `/work/${x.slug}` })), ...works(PROJECTS)]} /></Band>
      <Close title={n8n ? "What would you hand over?" : "Have an app in mind?"} />
    </Page>
  );
}

export function ProcessIndex() {
  return (
    <Page>
      <Hero photo="process" title={["How it works,", "from first call to launch."]} intro="A clear path: a free call, a written plan and quote, a tested build, then support. You own everything we deliver." crumbs={[["Home", "/"], ["Process", "/process"]]} />
      <Band mirror="process" cross={50} title="Four steps, in order." split aside="console"><Path glass steps={steps} /></Band>
      <Stage scene="plan" text="You see the plan and the price in writing before any work starts." />
      <Band title="What each build looks like." cross={60}><Cards label="Builds by service" items={SERVICES.map((s) => ({ t: s.name, d: `${s.workflow.map((w) => w.t).join(", then ")}.`, href: `/services/${s.slug}`, scene: SCENE[s.slug] }))} /></Band>
      <Band title="Common process questions." split aside="capsule"><Faq items={HOME_FAQ} /></Band>
      <Close title="Start with step one." />
    </Page>
  );
}

export function ProcessStep({ slug }: { slug: string }) {
  const i = STEP_PAGES.findIndex((s) => s.slug === slug);
  const s = STEP_PAGES[i];
  const next = STEP_PAGES[i + 1];
  return (
    <Page>
      <Hero photo={`step:${slug}`} title={[`${s.t}.`, "Here is what happens."]} intro={s.d} crumbs={[["Home", "/"], ["Process", "/process"], [s.t, `/process/${s.slug}`]]} />
      <Band mirror={`step:${slug}`} cross={62} title={`${s.t}, service by service.`}>
        <Points fog items={SERVICES.map((sv) => {
          const w = sv.workflow[Math.min(i, sv.workflow.length - 1)];
          return { t: sv.name, d: `${w.t}. ${w.d}`, href: `/services/${sv.slug}` };
        })} />
      </Band>
      <Band title="The full path." split aside="console"><Path steps={steps} /></Band>
      <Band title="Questions at this step." split aside="capsule"><Faq items={stepFaq(s.slug)} /></Band>
      {next && <Band title="Next step."><Rows items={[{ name: next.t, sub: next.d, href: `/process/${next.slug}` }]} /></Band>}
      <Close />
    </Page>
  );
}

/* ── Questions ──────────────────────────────────────────── */
export function FaqIndex() {
  return (
    <Page>
      <Hero photo="faq" title={["Questions,", "answered plainly."]} intro="Cost, timing, tools and ownership, plus questions about each service." crumbs={[["Home", "/"], ["Questions", "/faq"]]} />
      <Band mirror="faq" cross={52} title="The basics." split><Faq items={HOME_FAQ_SHORT} /></Band>
      <Band title="Working with ARKA." split aside="capsule"><Faq items={HOME_FAQ} /></Band>
      {SERVICES.map((s) => <Band key={s.slug} title={`${s.name}.`} split><Faq items={s.faq} /></Band>)}
      <Close title="Still have a question?" sub="Ask it on a free strategy call. You get a straight answer and a clear next step." />
    </Page>
  );
}

/* ── About, contact, legal, journal ─────────────────────── */
export function AboutPage() {
  return (
    <Page>
      <Hero photo="about" title={["The ARKA", "studio."]} intro="An AI consulting company. We help businesses find where AI pays off, then build it, along with the software, sites and growth systems it runs on." crumbs={[["Home", "/"], ["About", "/about"]]} />
      <Band mirror="about" cross={56} title="Founder-led, AI-powered." split>
        <Text glass>
          <p>ARKA is a founder-led AI consulting company based in the Greater Toronto Area, working with clients worldwide. We help businesses work out where AI pays off, then design and build it, along with the websites and marketing systems around it, and we stay close to every project from first call to launch.</p>
          <p>We combine hands-on experience running a real service business with AI-accelerated production. That means you work directly with the person building your system, and you get senior-level work without the overhead of a traditional agency.</p>
        </Text>
      </Band>
      <Stage scene="street" text="You work directly with the person building your system." />
      <Band title="How we operate." aside="plate"><Points items={PRINCIPLES} /></Band>
      <Band title="The studio in short." split><Checks items={["More than five sites launched", "AI-powered delivery", "One to one with the founder", "Based in the GTA, working worldwide"]} /></Band>
      <Band title="From idea to growth." split aside="console"><Path steps={steps} /></Band>
      <Band title="About ARKA." split aside="capsule"><Faq items={aboutFaq()} /></Band>
      <Close />
    </Page>
  );
}

export function ContactPage() {
  return (
    <Page>
      <Hero photo="contact" title={["Let’s build", "what’s next."]} intro="Tell us what you’re working on. We’ll set up a free strategy call, then send a clear scope and quote." crumbs={[["Home", "/"], ["Contact", "/contact"]]} cta={false} />
      <Estimator photo="contact" mirror />
      <section className="n-band n-dark n-contact-band" data-sec="" aria-labelledby="form-h">
        <div className="n-bg" data-scene=""><Wire jog={[24, 70]} cross={44} /></div>
        <div className="n-wrap n-contact">
          <Glass className="n-form"><h2 id="form-h">Or just write to us.</h2><ContactForm /></Glass>
          <div>
            <div className="n-reach">
              <p>Call or text. It’s the fastest way to book a free strategy call.</p>
              <a href={SITE.phoneHref}>{SITE.phone}</a>
              <p>For detailed briefs or partnership enquiries, email us.</p>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </div>
            <div className="n-gap"><Checks items={["We read every enquiry and reply by email.", "A free strategy call, no pitch.", "A clear scope and quote after the call.", `Based in the ${SITE.location}. Remote-first, with clients worldwide.`]} /></div>
          </div>
        </div>
      </section>
      <Band title="After you send it." split aside="console"><Path steps={steps} /></Band>
      <Band title="Before you reach out." split aside="capsule"><Faq items={contactFaq()} /></Band>
    </Page>
  );
}

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const title = kind === "privacy" ? "Privacy Policy" : "Terms of Use";
  return (
    <Page>
      <Hero title={[title]} intro="Draft, last updated November 2026." crumbs={[["Home", "/"], [title, `/${kind}`]]} cta={false} />
      <section className="n-band" data-sec=""><div className="n-bg" data-scene=""><Wire /></div><div className="n-wrap">
        <Text>
          <p>Effective December 27, 2026. Questions: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
          {kind === "privacy" ? <PrivacyContent /> : <TermsContent />}
        </Text>
      </div></section>
    </Page>
  );
}

const post = (p: (typeof POSTS)[number]) => ({ name: p.title, sub: p.description, href: `/blog/${p.slug}` });
export function JournalIndex() {
  const topics = Array.from(new Set(POSTS.map((p) => p.topic)));
  const latest = [...POSTS].sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 6);
  return (
    <Page>
      <Hero photo="journal" title={["The ARKA", "journal."]} intro="Plain guides on AI, automation, websites and search for growing businesses." crumbs={[["Home", "/"], ["Journal", "/blog"]]} />
      <Band mirror="journal" cross={60} title="Latest notes."><Cards label="Latest notes" items={latest.map((p) => ({ t: p.title, d: p.description, href: `/blog/${p.slug}` }))} /></Band>
      {topics.map((t) => <Band key={t} title={`${t}.`} split><Rows items={POSTS.filter((p) => p.topic === t).map(post)} /></Band>)}
      <Close />
    </Page>
  );
}

/* ── Guides (GTA and by industry) ───────────────────────── */
export function LocalPageHx({ slug }: { slug: string }) {
  const l = LOCAL_PAGES.find((x) => x.slug === slug)!;
  const svc = serviceBySlug(l.service);
  const projects = l.projects.map((x) => projectBySlug(x)).filter(Boolean) as typeof PROJECTS;
  const reading = l.reading.map((r) => POSTS.find((p) => p.slug === r)).filter(Boolean) as typeof POSTS;
  // The next eight guides after this one, wrapping round, so every guide gets
  // the same number of links (taking the first few each time starved the rest).
  const group = LOCAL_PAGES.filter((x) => x.service === l.service);
  const at = group.indexOf(l);
  const siblings = [...group.slice(at + 1), ...group.slice(0, at)].slice(0, 8);
  return (
    <Page>
      <Hero photo={`local:${slug}`} title={l.title} intro={l.intro} note={l.eyebrow} crumbs={[["Home", "/"], ["Services", "/services"], [l.short, `/${l.slug}`]]} />
      <Band mirror={`local:${slug}`} cross={58} title="The short answer." split>
        <Text glass>{l.answer.map((a) => <p key={a.slice(0, 24)}>{a}</p>)}</Text>
        <div className="n-scene n-words"><Drawing scene={sceneFor(slug, l.service)} /></div>
      </Band>
      <Band title="What we build." cross={54}><Cards label="What we build" items={l.build} /></Band>
      {l.slug.startsWith("n8n-") && <Circuit />}
      <Band title="Why local matters." aside="plate"><Points items={l.local} /></Band>
      {projects.length > 0 && <Band title="Related work."><Rows items={works(projects)} /></Band>}
      <Band title="Questions." split aside="capsule"><Faq items={l.faq} /></Band>
      {(reading.length > 0 || svc) && (
        <Band title="Read next." split><Rows items={[...(svc ? [{ name: svc.name, sub: svc.card, href: `/services/${svc.slug}` }] : []), ...reading.map(post)]} /></Band>
      )}
      {siblings.length > 0 && <Band title="Related guides."><Chips items={guides(siblings)} /></Band>}
      <Close />
    </Page>
  );
}

export function NotFoundHx() {
  return (
    <Page>
      <Hero title={["This page drifted", "out of orbit."]} intro="The link may be old." crumbs={[["Home", "/"], ["Not found", "/404"]]} />
      <Band title="Try one of these.">
        <Rows items={[
          { name: "Home", sub: "Start from the top", href: "/" },
          { name: "Services", sub: "What ARKA builds", href: "/services" },
          { name: "Work", sub: "Recent client builds", href: "/work" },
          { name: "Contact", sub: "Book a free strategy call", href: "/contact" },
        ]} />
      </Band>
    </Page>
  );
}
