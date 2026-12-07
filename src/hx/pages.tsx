/* Every inner page of arkalegion.com, in the homepage design. Content comes
   from the existing verified data (src/content/*); nothing new is claimed. */
import { HOME_FAQ, HOME_OFFERS, HOME_STEPS, INDUSTRIES, PRINCIPLES, PROJECTS, SERVICES, SITE, STUDIO_FACTS, projectBySlug, serviceBySlug } from "../content/site";
import { LOCAL_PAGES, POSTS } from "../content/growth";
import { FAQ as HOME_FAQ_SHORT } from "../home/content";
import { ContactForm } from "../components/ContactForm";
import { CASE_GUIDES, aboutFaq, caseFaq, contactFaq, stepFaq, workFaq } from "./faqsets";
import { PrivacyContent, TermsContent } from "../pages/pages";
import { Bullets, Chapter, Closing, FaqList, Forest, HxPage, InnerHero, Plates, Prose, Rows, Steps, Wrap } from "./blocks";

const pad = (i: number) => String(i + 1).padStart(2, "0");
const svcCode = ["AI-OPS", "WEB-DEV", "GROWTH", "CONSULT"];

/* ── Process: one page per step ─────────────────────────── */
export const STEP_PAGES = [
  { slug: "free-strategy-call", ...HOME_STEPS[0] },
  { slug: "plan-and-quote", ...HOME_STEPS[1] },
  { slug: "build-and-launch", ...HOME_STEPS[2] },
  { slug: "support-and-improve", ...HOME_STEPS[3] },
];

/* ── Services ───────────────────────────────────────────── */
export function ServicesIndex() {
  return (
    <HxPage>
      <InnerHero eyebrow="Services // 04 systems" title={["What ARKA builds", "for your business."]} intro="AI chatbots and automation that answer leads and remove busywork, AI strategy that shows where to start, and the websites and marketing they run on." crumbs={[["Home", "/"], ["Services", "/services"]]} />
      <Wrap>
        <Chapter n="01" label="Systems" title="Four ways we put AI to work." tags={["Pick one", "Or combine them"]}>
          <Plates items={SERVICES.map((s, i) => ({ code: `${s.n} // ${svcCode[i]}`, t: s.name, d: s.card, href: `/services/${s.slug}` }))} />
        </Chapter>
      </Wrap>
      <Forest id="services:outcome" word="OUTCOME">
        <Chapter n="02" label="Outcomes" title="What you actually get.">
          <Plates cols={2} items={HOME_OFFERS.map((o) => ({ code: `${o.n} // ${o.id.toUpperCase()}`, t: o.t, d: o.d, meta: o.gets.join(" · "), href: o.to }))} />
        </Chapter>
      </Forest>
      <Wrap>
        <Chapter n="03" label="Sectors" title="Who we build for.">
          <Rows items={INDUSTRIES.map((x) => ({ name: x.t, sub: x.d, href: x.to }))} />
        </Chapter>
      </Wrap>
      <Forest id="services:gta" word="GTA">
        <Chapter n="04" label="Locations" title="Services across Toronto & the GTA." tags={[`${LOCAL_PAGES.length} guides`]}>
          <Rows items={LOCAL_PAGES.map((l) => ({ name: l.short, sub: l.eyebrow, href: `/${l.slug}` }))} />
        </Chapter>
      </Forest>
      <Closing />
    </HxPage>
  );
}

export function ServiceDetail({ slug }: { slug: string }) {
  const s = serviceBySlug(slug)!;
  const local = LOCAL_PAGES.filter((l) => l.service === slug);
  const examples = s.exampleSlugs.map((x) => projectBySlug(x)).filter(Boolean) as typeof PROJECTS;
  return (
    <HxPage>
      <InnerHero eyebrow={`Service ${s.n} // ${s.short}`} title={[s.heroTitle[0], s.heroTitle[1]]} intro={s.intro} crumbs={[["Home", "/"], ["Services", "/services"], [s.short, `/services/${s.slug}`]]} />
      <Wrap>
        <Chapter n="01" label="Problem" title="What gets in the way.">
          <Plates items={s.problems.map((p, i) => ({ code: `${pad(i)} // ISSUE`, t: p.t, d: p.d }))} />
        </Chapter>
        <Chapter n="02" label="Solution" title="How ARKA fixes it.">
          <Prose><p className="prose__lead">{s.solution.lead}</p></Prose>
          <Bullets title="Included" items={s.solution.points} />
        </Chapter>
        <Chapter n="03" label="Capabilities" title="What we build.">
          <Plates cols={3} items={s.capabilities.map((c, i) => ({ code: `${pad(i)} // CAP`, t: c.t, d: c.d }))} />
        </Chapter>
      </Wrap>
      <Forest id={`svc:${slug}:payoff`} word="PAYOFF">
        <Chapter n="04" label="Use cases" title="Where it pays off.">
          <Plates items={s.useCases.map((c, i) => ({ code: `${pad(i)} // CASE`, t: c.t, d: c.d }))} />
        </Chapter>
      </Forest>
      <Forest id={`svc:${slug}:build`} word="BUILD">
        <Chapter n="05" label="Workflow" title="How the build runs.">
          <Steps steps={s.workflow} />
        </Chapter>
        <Chapter n="06" label="Questions" title="Questions about this service.">
          <FaqList items={s.faq} />
        </Chapter>
      </Forest>
      <Wrap>
        {examples.length > 0 && (
          <Chapter n="07" label="Proof" title="Related work.">
            <Rows items={examples.map((p) => ({ name: p.name, sub: p.summary, tag: p.category, href: `/work/${p.slug}` }))} />
          </Chapter>
        )}
        {local.length > 0 && (
          <Chapter n="08" label="Guides" title="Go deeper.">
            <Rows items={local.map((l) => ({ name: l.short, sub: l.eyebrow, href: `/${l.slug}` }))} />
          </Chapter>
        )}
        <Chapter n="09" label="Other services" title="Pairs well with.">
          <Plates cols={3} items={SERVICES.filter((x) => x.slug !== slug).map((x) => ({ code: x.n, t: x.name, d: x.card, href: `/services/${x.slug}` }))} />
        </Chapter>
      </Wrap>
      <Closing />
    </HxPage>
  );
}

/* ── Work ───────────────────────────────────────────────── */
export function WorkIndex() {
  return (
    <HxPage>
      <InnerHero eyebrow="Work // Proof" title={["Recent work,", "built and live."]} intro="Real ARKA client builds. Each one is a live site you can visit." crumbs={[["Home", "/"], ["Work", "/work"]]} />
      <Wrap>
        <Chapter n="01" label="Projects" title="Selected projects." tags={[`${PROJECTS.length} live builds`]}>
          <div className="work">
            <Rows items={PROJECTS.map((p) => ({ name: p.name, sub: p.summary, tag: p.category, href: `/work/${p.slug}` }))} />
            <div className="pl sB work__moon hm" aria-hidden="true">
              <span className="work__moonimg" />
              <span className="work__moonshade" />
              <span className="mono work__moonl">LRO // Lunar terminator</span>
            </div>
          </div>
        </Chapter>
      </Wrap>
      <Forest id="work" word="PROOF">
        <Chapter n="02" label="Sectors" title="Industries in the portfolio.">
          <Plates cols={3} items={PROJECTS.map((p) => ({ code: p.category, t: p.sector, d: `${p.name} · ${p.location}`, href: `/work/${p.slug}` }))} />
        </Chapter>
      </Forest>
      <Wrap>
        <Chapter n="03" label="Method" title="How every build runs.">
          <Steps steps={STEP_PAGES.map((x) => ({ t: x.t, d: x.d, href: `/process/${x.slug}` }))} />
        </Chapter>
        <Chapter n="04" label="Questions" title="Questions about our work.">
          <FaqList items={workFaq()} />
        </Chapter>
      </Wrap>
      <Closing title="Your project could be next." />
    </HxPage>
  );
}

export function CaseStudyPage({ slug }: { slug: string }) {
  const p = projectBySlug(slug)!;
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  const others = PROJECTS.filter((x) => x.slug !== slug);
  return (
    <HxPage>
      <InnerHero eyebrow={`PRJ-${pad(i)} // ${p.category}`} title={[p.name, p.sector]} intro={p.summary} crumbs={[["Home", "/"], ["Work", "/work"], [p.name, `/work/${p.slug}`]]} cta={false} />
      <Wrap>
        <Chapter n="01" label="Overview" title="The project.">
          {p.image && (
            <div className="pl sD shot">
              <img src={p.image} alt={`${p.name} website, desktop view`} width={1600} height={1000} loading="lazy" decoding="async" />
            </div>
          )}
          <Prose><p className="prose__lead">{p.overview}</p></Prose>
          <Plates cols={3} items={[
            { code: "Sector", t: p.sector },
            { code: "Location", t: p.location },
            { code: "Type", t: p.category },
          ]} />
        </Chapter>
      </Wrap>
      <Forest id={`case:${slug}`} word="LIVE">
        <Chapter n="02" label="Scope" title="What we delivered.">
          <Bullets title="Scope" items={p.scope} />
          <Rows items={[{ n: "↗", name: `Visit ${p.name}`, sub: p.url.replace(/^https?:\/\//, ""), href: p.url, external: true }]} />
        </Chapter>
      </Forest>
      <Wrap>
        <Chapter n="03" label="Services" title="Services behind this build.">
          <Plates cols={3} items={[
            ...["web-development", "digital-marketing"].map((k) => serviceBySlug(k)).filter(Boolean).map((sv) => ({ code: `${sv!.n} // SERVICE`, t: sv!.name, d: sv!.card, href: `/services/${sv!.slug}` })),
            ...(CASE_GUIDES[slug] ?? []).map((g) => LOCAL_PAGES.find((l) => l.slug === g)).filter(Boolean).map((l) => ({ code: l!.eyebrow, t: l!.short, href: `/${l!.slug}` })),
          ]} />
        </Chapter>
        <Chapter n="04" label="Method" title="How the build ran.">
          <Steps steps={STEP_PAGES.map((x) => ({ t: x.t, d: x.d, href: `/process/${x.slug}` }))} />
        </Chapter>
        <Chapter n="05" label="Questions" title={`Questions about a build like ${p.name}.`}>
          <FaqList items={caseFaq(slug)} />
        </Chapter>
        <Chapter n="06" label="More work" title="Other projects.">
          <Rows items={others.map((o) => ({ name: o.name, sub: o.summary, tag: o.category, href: `/work/${o.slug}` }))} />
        </Chapter>
      </Wrap>
      <Closing title="Want something like this?" />
    </HxPage>
  );
}

/* ── Process (tab) ──────────────────────────────────────── */
export function ProcessIndex() {
  return (
    <HxPage>
      <InnerHero eyebrow="Process // 04 steps" title={["How it works,", "from first call to launch."]} intro="A clear path: a free call, a written plan and quote, a tested build, then support. You own everything we deliver." crumbs={[["Home", "/"], ["Process", "/process"]]} />
      <Forest id="process" word="PATH">
        <Chapter n="01" label="The path" title="Four steps, in order.">
          <Steps steps={STEP_PAGES.map((s) => ({ t: s.t, d: s.d, href: `/process/${s.slug}` }))} />
        </Chapter>
        <Chapter n="02" label="Per service" title="What each build looks like.">
          <Plates items={SERVICES.map((s) => ({ code: `${s.n} // ${s.short}`, t: s.name, d: s.workflow.map((w) => w.t).join(" → "), href: `/services/${s.slug}` }))} />
        </Chapter>
      </Forest>
      <Wrap>
        <Chapter n="03" label="Questions" title="Common process questions.">
          <FaqList items={HOME_FAQ} />
        </Chapter>
      </Wrap>
      <Closing title="Start with step one." />
    </HxPage>
  );
}

export function ProcessStep({ slug }: { slug: string }) {
  const i = STEP_PAGES.findIndex((s) => s.slug === slug);
  const s = STEP_PAGES[i];
  const next = STEP_PAGES[i + 1];
  return (
    <HxPage>
      <InnerHero eyebrow={`Step ${pad(i)} of 04 // Process`} title={[s.t + ".", "Here is what happens."]} intro={s.d} crumbs={[["Home", "/"], ["Process", "/process"], [s.t, `/process/${s.slug}`]]} />
      <Forest id={`step:${slug}`} word="STEP">
        <Chapter n={pad(i)} label="Where you are" title="The full path.">
          <Steps steps={STEP_PAGES.map((x) => ({ t: x.t, d: x.d, href: `/process/${x.slug}` }))} />
        </Chapter>
        <Chapter n="—" label="By service" title={`${s.t}, service by service.`}>
          <Plates items={SERVICES.map((sv) => {
            const w = sv.workflow[Math.min(i, sv.workflow.length - 1)];
            return { code: `${sv.n} // ${sv.short}`, t: w.t, d: w.d, href: `/services/${sv.slug}` };
          })} />
        </Chapter>
      </Forest>
      <Wrap>
        <Chapter n="?" label="Questions" title="Questions at this step.">
          <FaqList items={stepFaq(s.slug)} />
        </Chapter>
        {next && (
          <Chapter n="→" label="Next" title="Next step.">
            <Rows items={[{ n: pad(i + 1), name: next.t, sub: next.d, href: `/process/${next.slug}` }]} />
          </Chapter>
        )}
      </Wrap>
      <Closing />
    </HxPage>
  );
}

/* ── FAQ (tab) ──────────────────────────────────────────── */
export function FaqIndex() {
  return (
    <HxPage>
      <InnerHero eyebrow="FAQ // Plain answers" title={["Questions,", "answered plainly."]} intro="Cost, timing, tools and ownership, plus questions about each service." crumbs={[["Home", "/"], ["FAQ", "/faq"]]} />
      <Forest id="faq" word="ASK">
        <Chapter n="01" label="The basics" title="The basics.">
          <FaqList items={HOME_FAQ_SHORT} />
        </Chapter>
        <Chapter n="02" label="Working with us" title="Working with ARKA.">
          <FaqList items={HOME_FAQ} />
        </Chapter>
      </Forest>
      <Wrap>
        {SERVICES.map((s, i) => (
          <Chapter key={s.slug} n={pad(i + 2)} label={s.short} title={s.name + "."}>
            <FaqList items={s.faq} />
          </Chapter>
        ))}
      </Wrap>
      <Closing title="Still have a question?" sub="Ask it on a free strategy call. You get a straight answer and a clear next step." />
    </HxPage>
  );
}

/* ── About / Contact / Legal / Journal ──────────────────── */
export function AboutPage() {
  return (
    <HxPage>
      <InnerHero eyebrow="About // The studio" title={["The ARKA", "studio."]} intro="An AI consulting company. We help businesses find where AI pays off, then build it, along with the software, sites and growth systems it runs on." crumbs={[["Home", "/"], ["About", "/about"]]} />
      <Wrap>
        <Chapter n="01" label="Who we are" title="Founder-led, AI-powered.">
          <Prose>
            <p>ARKA is a founder-led AI consulting company based in the Greater Toronto Area, working with clients worldwide. We help businesses work out where AI pays off, then design and build it, along with the websites and marketing systems around it, and we stay close to every project from first call to launch.</p>
            <p>We combine hands-on experience running a real service business with AI-accelerated production. That means you work directly with the person building your system, and you get senior-level work without the overhead of a traditional agency.</p>
          </Prose>
          <Plates cols={4} items={STUDIO_FACTS.map((f) => ({ code: f.l, t: f.v }))} />
        </Chapter>
      </Wrap>
      <Forest id="about" word="ROOTS">
        <Chapter n="02" label="Principles" title="How we operate.">
          <Plates items={PRINCIPLES.map((p, i) => ({ code: `${pad(i)} // RULE`, t: p.t, d: p.d }))} />
        </Chapter>
        <Chapter n="03" label="Process" title="From idea to growth.">
          <Steps steps={STEP_PAGES.map((x) => ({ t: x.t, d: x.d, href: `/process/${x.slug}` }))} />
        </Chapter>
      </Forest>
      <Wrap>
        <Chapter n="04" label="Questions" title="About ARKA.">
          <FaqList items={aboutFaq()} />
        </Chapter>
      </Wrap>
      <Closing />
    </HxPage>
  );
}

export function ContactPage() {
  return (
    <HxPage>
      <InnerHero eyebrow="Contact // Channel open" title={["Let’s build", "what’s next."]} intro="Tell us what you’re working on. We’ll set up a free strategy call, then send a clear scope and quote." crumbs={[["Home", "/"], ["Contact", "/contact"]]} cta={false} />
      <Forest id="contact" word="SIGNAL">
        <section className="hs" aria-labelledby="form-h">
          <div className="mk" aria-hidden="true"><span className="mk__n">01</span><span className="mono mk__l">// Transmit</span></div>
          <div className="hs__body">
            <div className="cgrid">
              <div className="pl sA cform-plate">
                <h2 id="form-h" className="cform-plate__h">Send a message.</h2>
                <ContactForm />
              </div>
              <div className="cside">
                <Plates cols={2} items={[
                  { code: "Phone", t: SITE.phone, d: "Call or text. Fastest way to book a free strategy call.", href: SITE.phoneHref },
                  { code: "Email", t: SITE.email, d: "For detailed briefs or partnership enquiries.", href: `mailto:${SITE.email}` },
                ]} />
                <Bullets title="What to expect" items={["We read every enquiry and reply by email.", "A free strategy call, no pitch.", "A clear scope and quote after the call."]} />
                <Plates cols={2} items={[{ code: "Based", t: SITE.location, d: "Remote-first, clients worldwide." }]} />
              </div>
            </div>
          </div>
        </section>
      </Forest>
      <Wrap>
        <Chapter n="02" label="What happens next" title="After you send it.">
          <Steps steps={STEP_PAGES.map((x) => ({ t: x.t, d: x.d, href: `/process/${x.slug}` }))} />
        </Chapter>
        <Chapter n="03" label="Questions" title="Before you reach out.">
          <FaqList items={contactFaq()} />
        </Chapter>
      </Wrap>
    </HxPage>
  );
}

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const title = kind === "privacy" ? "Privacy Policy" : "Terms of Use";
  return (
    <HxPage>
      <InnerHero eyebrow="Legal // Draft" title={[title, "Draft, last updated November 2026."]} crumbs={[["Home", "/"], [title, `/${kind}`]]} cta={false} />
      <Wrap>
        <Chapter n="§" label="Document" title={title}>
          <Prose>
            <p className="prose__note"><strong>Draft, pending legal review.</strong> This page has not been reviewed by a lawyer and is not final legal terms. Questions: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
            {kind === "privacy" ? <PrivacyContent /> : <TermsContent />}
          </Prose>
        </Chapter>
      </Wrap>
    </HxPage>
  );
}

export function JournalIndex() {
  const topics = Array.from(new Set(POSTS.map((p) => p.topic)));
  return (
    <HxPage>
      <InnerHero eyebrow="Journal // Field notes" title={["The ARKA", "journal."]} intro="Plain guides on AI, automation, websites and search for growing businesses." crumbs={[["Home", "/"], ["Journal", "/blog"]]} />
      <Forest id="journal" word="READ">
        <Chapter n="00" label="Latest" title="Latest notes.">
          <Rows items={[...POSTS].sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 6).map((p) => ({ name: p.title, sub: p.description, tag: p.updated, href: `/blog/${p.slug}` }))} />
        </Chapter>
      </Forest>
      <Wrap>
        {topics.map((t, i) => (
          <Chapter key={t} n={pad(i)} label={t} title={t + "."}>
            <Rows items={POSTS.filter((p) => p.topic === t).map((p) => ({ name: p.title, sub: p.description, tag: p.updated, href: `/blog/${p.slug}` }))} />
          </Chapter>
        ))}
      </Wrap>
      <Closing />
    </HxPage>
  );
}

/* ── GTA landing pages ──────────────────────────────────── */
export function LocalPageHx({ slug }: { slug: string }) {
  const l = LOCAL_PAGES.find((x) => x.slug === slug)!;
  const svc = serviceBySlug(l.service);
  const projects = l.projects.map((x) => projectBySlug(x)).filter(Boolean) as typeof PROJECTS;
  const reading = l.reading.map((r) => POSTS.find((p) => p.slug === r)).filter(Boolean) as typeof POSTS;
  const siblings = LOCAL_PAGES.filter((x) => x.service === l.service && x.slug !== slug).slice(0, 6);
  return (
    <HxPage>
      <InnerHero eyebrow={l.eyebrow} title={[l.title[0], l.title[1]]} intro={l.intro} crumbs={[["Home", "/"], ["Services", "/services"], [l.short, `/${l.slug}`]]} />
      <Wrap>
        <Chapter n="01" label="Overview" title="The short answer.">
          <Prose>{l.answer.map((a) => <p key={a.slice(0, 24)}>{a}</p>)}</Prose>
        </Chapter>
        <Chapter n="02" label="Build" title="What we build.">
          <Plates items={l.build.map((b, i) => ({ code: `${pad(i)} // BUILD`, t: b.t, d: b.d }))} />
        </Chapter>
      </Wrap>
      <Forest id={`local:${slug}`} word="LOCAL">
        <Chapter n="03" label="Local" title="Why local matters.">
          <Plates cols={3} items={l.local.map((b, i) => ({ code: `${pad(i)} // GTA`, t: b.t, d: b.d }))} />
        </Chapter>
        <Chapter n="04" label="Questions" title="Questions.">
          <FaqList items={l.faq} />
        </Chapter>
      </Forest>
      <Wrap>
        {projects.length > 0 && (
          <Chapter n="05" label="Proof" title="Related work.">
            <Rows items={projects.map((p) => ({ name: p.name, sub: p.summary, tag: p.category, href: `/work/${p.slug}` }))} />
          </Chapter>
        )}
        {(reading.length > 0 || svc) && (
          <Chapter n="06" label="Reading" title="Read next.">
            <Rows items={[
              ...(svc ? [{ name: svc.name, sub: svc.card, tag: "Service", href: `/services/${svc.slug}` }] : []),
              ...reading.map((p) => ({ name: p.title, sub: p.description, tag: p.topic, href: `/blog/${p.slug}` })),
            ]} />
          </Chapter>
        )}
        {siblings.length > 0 && (
          <Chapter n="07" label="Related" title="Related guides.">
            <Plates cols={3} items={siblings.map((x) => ({ code: x.eyebrow, t: x.short, href: `/${x.slug}` }))} />
          </Chapter>
        )}
      </Wrap>
      <Closing />
    </HxPage>
  );
}

export function NotFoundHx() {
  return (
    <HxPage>
      <InnerHero eyebrow="404 // Signal lost" title={["This page drifted", "out of orbit."]} intro="The link may be old, or the page has moved." crumbs={[["Home", "/"], ["404", "/404"]]} />
      <Wrap>
        <Chapter n="↺" label="Return" title="Try one of these.">
          <Rows items={[
            { name: "Home", sub: "Start from the top", href: "/" },
            { name: "Services", sub: "What ARKA builds", href: "/services" },
            { name: "Work", sub: "Recent client builds", href: "/work" },
            { name: "Contact", sub: "Book a free strategy call", href: "/contact" },
          ]} />
        </Chapter>
      </Wrap>
    </HxPage>
  );
}
