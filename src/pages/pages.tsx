import React from "react";
import { PRINCIPLES, PROCESS, PROJECTS, SERVICES, SITE, STUDIO_FACTS, projectBySlug, serviceBySlug, type Service } from "../content/site";
import { Button, FAQ, Reveal } from "../components/ui";
import { Icon } from "../components/graphics";
import { ContactBanner } from "../components/layout";
import { ContactForm } from "../components/ContactForm";
import { Link } from "../lib/router";
import {
  Arrow, CineHero, Eyebrow, Hud, Kinetic, Marquee, Photo, ScrubFrame, ScrubText, StepRail, StickySwap, TiltCard, useProgress,
  type PhotoKey,
} from "../components/v8";
import { BrowserPreview, PhonePreview, SiteShot, VisitLink, domainOf } from "../components/SitePreview";
import { LOCAL_PAGES, POSTS, SERVICE_READING, localBySlug, postBySlug, type Post } from "../content/growth";
import "./v8.css";
import { DetailOpening, OrbitOpening, WarpOpening } from "../components/openings";
import { LiquidBackdrop } from "../components/LiquidBackdrop";

/* ── Imagery + accent per service / project ──────────────── */
type Look = { hero: PhotoKey; heroAlt: string; a: PhotoKey; aAlt: string; b: PhotoKey; bAlt: string; c: PhotoKey; acc: string; acc2: string };
const LOOK: Record<Service["graphic"], Look> = {
  ai: {
    hero: "ai-datacentre", heroAlt: "An engineer working on a laptop in a blue-lit data centre aisle",
    a: "ai-robot", aAlt: "A humanoid service robot with a tablet",
    b: "ai-network", bAlt: "Connected glowing blocks forming a network",
    c: "ai-3d",
    acc: "#4fd6ff", acc2: "#7c6cff",
  },
  web: {
    hero: "web-code", heroAlt: "Colour-highlighted source code on a laptop screen",
    a: "web-team", aAlt: "A team building software together on laptops",
    b: "web-desk", bAlt: "A developer's desk with code on a laptop and a monitor",
    c: "web-laptop",
    acc: "#a78bff", acc2: "#4fd6ff",
  },
  marketing: {
    hero: "mkt-analytics", heroAlt: "An analytics dashboard with colourful charts on a laptop",
    a: "mkt-growth", aAlt: "A hand-drawn rising growth chart on paper beside a pen and ruler",
    b: "mkt-dashboard", bAlt: "Marketing performance charts on a laptop",
    c: "mkt-team",
    acc: "#ff7aa8", acc2: "#ffb547",
  },
  consulting: {
    hero: "con-circuit", heroAlt: "A glowing blue circuit board schematic on a screen",
    a: "con-blueprint", aAlt: "Blue system architecture wireframes",
    b: "con-network", bAlt: "Network cables patched into a switch",
    c: "con-strategy",
    acc: "#5b8cff", acc2: "#4fd6ff",
  },
};

const CASE: Record<string, { acc: string; sky: PhotoKey; skyAlt: string }> = {
  "royal-caspian": { acc: "#e8c37a", sky: "orbit-night", skyAlt: "City lights across a continent at night, seen from orbit" },
  "healexa-clinic": { acc: "#ff8a5b", sky: "aurora", skyAlt: "Green aurora borealis over a dark forest" },
  "mehri-noshad": { acc: "#ffa86b", sky: "night-sky", skyAlt: "A star-filled night sky over a mountain ridge at dusk" },
  "six-side-marketing": { acc: "#ff5fd2", sky: "nebula", skyAlt: "A colourful nebula bubble in deep space, imaged by the Hubble Space Telescope" },
  "noctavius-aviation": { acc: "#ffb36b", sky: "launch", skyAlt: "A rocket lifting off on a column of smoke and fire" },
};

// Monochrome only (brand rule): silver accent + steel, whatever colour an item used to carry.
const accVars = (_acc?: string, _acc2?: string) => ({ ["--acc" as string]: "#e6e9ee", ["--acc2" as string]: "#868c97" }) as React.CSSProperties;

/* Section heading block */
function Head({ n, label, title, accent, lead, id, center = false }: { n?: string; label: string; title: string; accent?: string; lead?: string; id?: string; center?: boolean }) {
  return (
    <Reveal className={`x-head ${center ? "x-head--center" : ""}`}>
      <Eyebrow n={n} label={label} />
      <h2 className="x-h2" id={id}>
        {title}
        {accent && <> <span className="x-grad">{accent}</span></>}
      </h2>
      {lead && <p className="x-lead">{lead}</p>}
    </Reveal>
  );
}

function Page({ children, style, className = "" }: { children: React.ReactNode; style?: React.CSSProperties; className?: string }) {
  return (
    <div className={`v8 ${className}`} data-tone="dark" style={style}>
      <LiquidBackdrop />
      <div className="v8__stars" aria-hidden="true" />
      {children}
    </div>
  );
}

/* ── Services overview ───────────────────────────────────── */
export function ServicesOverview() {
  return (
    <Page style={accVars("#4fd6ff", "#a78bff")}>
      <OrbitOpening
        n="02"
        eyebrow="Services"
        title="What ARKA can"
        accent="do for you."
        intro="AI chatbots and automation that answer leads and remove busywork, AI strategy that shows where to start, and the websites, marketing and IT they run on. Pick one, or combine them."
      >
        <div className="x-hero__ctas">
          <Button to="/contact" variant="primary">Book a free strategy call</Button>
          <a href="#svc-list" className="x-ghost lg lg--pill">See the four services <Arrow dir="r" size={16} /></a>
        </div>
      </OrbitOpening>

      <Marquee items={SERVICES.flatMap((s) => s.capabilities.slice(0, 3).map((c) => c.t))} />

      <section className="x-sec" id="svc-list" aria-labelledby="svc-h">
        <div className="container">
          <Head n="A" label="Disciplines" title="Four services," accent="one goal: growth." id="svc-h" lead="Each service stands on its own. Combined, they form one system: AI handles the workload, the website captures demand, marketing feeds it, and the architecture keeps it secure." />
          <ul className="x-svc-grid" role="list">
            {SERVICES.map((s, i) => {
              const L = LOOK[s.graphic];
              return (
                <Reveal as="li" key={s.slug} delay={i * 80}>
                  <TiltCard as={Link} to={`/services/${s.slug}`} className="x-svc-card lg lg--card" style={accVars(L.acc, L.acc2)}>
                    <Photo k={L.hero} alt="" className="x-svc-card__img" sizes="(max-width: 899px) 100vw, 50vw" />
                    <span className="x-svc-card__shade" aria-hidden="true" />
                    <span className="x-svc-card__n">{s.n}</span>
                    <span className="x-svc-card__body">
                      <span className="x-svc-card__icon"><Icon name={s.icon} size={22} /></span>
                      <span className="x-svc-card__t">{s.name}</span>
                      <span className="x-svc-card__d">{s.card}</span>
                      <span className="x-svc-card__go">Explore <Arrow size={16} /></span>
                    </span>
                  </TiltCard>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="x-sec" aria-labelledby="caps-ov-h">
        <div className="container">
          <Head n="B" label="Capabilities" title="What is included" accent="in each service." id="caps-ov-h" />
          <StickySwap
            chapters={SERVICES.map((s) => {
              const L = LOOK[s.graphic];
              return {
                photo: L.c,
                alt: "",
                accent: L.acc,
                content: (
                  <>
                    <p className="x-swap__n">{s.n} — {s.short}</p>
                    <h3 className="x-h3">{s.heroTitle[0]} <span className="x-grad">{s.heroTitle[1]}</span></h3>
                    <p className="x-body">{s.intro}</p>
                    <ul className="x-chips" role="list">
                      {s.capabilities.map((c) => <li key={c.t}>{c.t}</li>)}
                    </ul>
                    <Link to={`/services/${s.slug}`} className="x-ghost lg lg--pill">Explore {s.short} <Arrow dir="r" size={16} /></Link>
                  </>
                ),
              };
            })}
          />
        </div>
      </section>

      <section className="x-sec" aria-labelledby="gta-ov-h">
        <div className="container">
          <Head n="—" label="Toronto & GTA" title="Working in" accent="the GTA." id="gta-ov-h" lead="ARKA is based in the Greater Toronto Area and works with businesses across Toronto, Mississauga, Vaughan, Markham and beyond, as well as clients worldwide." />
          <LocalCards slugs={LOCAL_PAGES.map((l) => l.slug)} />
        </div>
      </section>

      <ScrubFrame photo="launch" alt="A rocket lifting off on a column of smoke and fire" caption="SYS.05 · LAUNCH SEQUENCE">
        <Kinetic as="h2" text="One clear workflow" accent="across every service." className="x-frame__title" />
      </ScrubFrame>

      <section className="x-sec" aria-labelledby="proc-ov-h">
        <div className="container">
          <Head n="C" label="Process" title="How we" accent="work." id="proc-ov-h" lead="The same clear workflow across every service." />
          <StepRail steps={PROCESS} />
        </div>
      </section>
      <ContactBanner />
    </Page>
  );
}

/* ── Service detail template ─────────────────────────────── */
export function ServicePage({ slug }: { slug: string }) {
  const s = serviceBySlug(slug)!;
  const L = LOOK[s.graphic];
  const examples = s.exampleSlugs.map(projectBySlug).filter(Boolean) as typeof PROJECTS;
  const stickyRef = useProgress<HTMLElement>("sticky");
  return (
    <Page style={accVars(L.acc, L.acc2)} className={`v8--${s.graphic}`}>
      <DetailOpening
        photo={L.hero}
        alt={L.heroAlt}
        n={s.n}
        eyebrow={s.name}
        title={s.heroTitle[0]}
        accent={s.heroTitle[1]}
        intro={s.intro}
        crumbs={[["Home", "/"], ["Services", "/services"], [s.name]]}
        readout={`FIG.${s.n} · ${s.short.toUpperCase()}`}
      >
        <div className="x-hero__ctas">
          <Button to="/contact" variant="primary">Book a free strategy call</Button>
          <a href="#problems-h" className="x-ghost lg lg--pill">How it works <Arrow dir="r" size={16} /></a>
        </div>
      </DetailOpening>

      <Marquee items={s.capabilities.map((c) => c.t)} />

      {/* Problem: sticky photo stage on desktop */}
      <section ref={stickyRef} className="x-sec x-problem" aria-labelledby="problems-h">
        <div className="container x-problem__grid">
          <div className="x-problem__stage">
            <div className="x-problem__sticky">
              <Head n="A" label="The problem" title="Problems" accent="this solves." id="problems-h" />
              <div className="x-problem__photo">
                <Photo k={L.a} alt={L.aAlt} sizes="(max-width: 999px) 100vw, 45vw" />
                <Hud readout={`DIAG.${s.n} · ${s.problems.length} BLOCKERS`} />
              </div>
            </div>
          </div>
          <ol className="x-problem__list" role="list">
            {s.problems.map((p, i) => (
              <Reveal as="li" key={p.t} className="x-problem__item" delay={i * 40}>
                <span className="x-problem__n">0{i + 1}</span>
                <h3 className="x-h3">{p.t}</h3>
                <p className="x-body">{p.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Solution: scroll-lit statement */}
      <section className="x-sec x-solution" aria-labelledby="solution-h">
        <div className="container">
          <Eyebrow n="B" label="The solution" />
          <h2 id="solution-h" className="sr-only">How ARKA solves it.</h2>
          <ScrubText text={s.solution.lead} className="x-statement" />
          <ul className="x-ticks" role="list">
            {s.solution.points.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 60}>
                <span className="x-ticks__i" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                {p}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Capabilities bento */}
      <section className="x-sec" aria-labelledby="caps-h">
        <div className="container">
          <Head n="C" label="Capabilities" title="What you" accent="get." id="caps-h" />
          <ul className="x-bento" role="list">
            <Reveal as="li" className="x-bento__feature">
              <TiltCard className="x-bento__photo">
                <Photo k={L.b} alt={L.bAlt} sizes="(max-width: 899px) 100vw, 40vw" />
                <span className="x-bento__shade" aria-hidden="true" />
                <span className="x-bento__cap">
                  <span className="x-mono">{s.capabilities.length} capabilities</span>
                  <span className="x-bento__big">{s.short}</span>
                </span>
              </TiltCard>
            </Reveal>
            {s.capabilities.map((c, i) => (
              <Reveal as="li" key={c.t} delay={i * 50}>
                <TiltCard className="x-card lg lg--card">
                  <span className="x-card__n">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="x-h4">{c.t}</h3>
                  <p className="x-body">{c.d}</p>
                </TiltCard>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ScrubFrame photo={L.c} alt="" caption={`FIG.${s.n}.B · ${s.short.toUpperCase()}`}>
        <Kinetic as="p" text={s.heroTitle[0]} accent={s.heroTitle[1]} className="x-frame__title" />
      </ScrubFrame>

      {/* Use cases */}
      <section className="x-sec" aria-labelledby="uses-h">
        <div className="container x-split">
          <Head n="D" label="Use cases" title="How businesses" accent="use it." id="uses-h" />
          <dl className="x-uses">
            {s.useCases.map((u, i) => (
              <Reveal key={u.t} className="x-uses__item" delay={i * 50}>
                <dt><span className="x-uses__i">{String(i + 1).padStart(2, "0")}</span>{u.t}</dt>
                <dd>{u.d}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="x-sec" aria-labelledby="flow-h">
        <div className="container">
          <Head n="E" label="Workflow" title="How it" accent="works." id="flow-h" />
          <StepRail steps={s.workflow} />
        </div>
      </section>

      <section className="x-sec" aria-labelledby="ex-h">
        <div className="container">
          <Head n="F" label="Real examples" title="Work in" accent="this area." id="ex-h" />
          {examples.length ? (
            <ul className="x-proj-grid" role="list">
              {examples.map((p, i) => <Reveal as="li" key={p.slug} delay={i * 60}><ProjectCard p={p} /></Reveal>)}
            </ul>
          ) : (
            <Reveal className="x-note">
              <p>
                Client work in this area is published once clients approve it. Our public builds are on the{" "}
                <Link to="/work">Work</Link> page, and we’re happy to walk through relevant examples on a call.
              </p>
              <Button to="/work" variant="outline" arrow="r">See our work</Button>
            </Reveal>
          )}
        </div>
      </section>

      <section className="x-sec" aria-labelledby="faq-h">
        <div className="container x-split">
          <Head n="G" label="FAQ" title="Common" accent="questions." id="faq-h" />
          <div className="x-faq"><FAQ items={s.faq} /></div>
        </div>
      </section>

      <section className="x-sec" aria-labelledby="read-h">
        <div className="container">
          <Head n="H" label="Further reading" title="Guides from" accent="the Journal." id="read-h" />
          <PostCards slugs={SERVICE_READING[s.slug] ?? []} />
          {LOCAL_PAGES.some((l) => l.service === s.slug) && (
            <p className="x-lead">
              Working in Toronto or the GTA? See{" "}
              {LOCAL_PAGES.filter((l) => l.service === s.slug).map((l, i, a) => (
                <React.Fragment key={l.slug}>
                  <Link to={`/${l.slug}`}>{l.short.replace(/ (Toronto|GTA)$/, " in $1")}</Link>
                  {i < a.length - 1 ? " and " : "."}
                </React.Fragment>
              ))}
            </p>
          )}
        </div>
      </section>

      <ServiceNav current={s.slug} />
      <ContactBanner />
    </Page>
  );
}

function ServiceNav({ current }: { current: string }) {
  const others = SERVICES.filter((s) => s.slug !== current);
  return (
    <section className="x-sec x-sec--tight" aria-label="Other services">
      <div className="container">
        <Eyebrow label="Other services" />
        <ul className="x-other" role="list">
          {others.map((s) => {
            const L = LOOK[s.graphic];
            return (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="x-other__link" style={accVars(L.acc, L.acc2)}>
                  <Photo k={L.hero} alt="" className="x-other__img" sizes="(max-width: 899px) 100vw, 33vw" />
                  <span className="x-other__shade" aria-hidden="true" />
                  <span className="x-other__n">{s.n}</span>
                  <span className="x-other__t">{s.short}</span>
                  <Arrow size={18} />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ── Work ────────────────────────────────────────────────── */
export function ProjectCard({ p }: { p: (typeof PROJECTS)[number] }) {
  const c = CASE[p.slug];
  return (
    <article className="x-proj" style={accVars(c?.acc ?? "#4fd6ff")}>
      <BrowserPreview p={p} sizes="(max-width: 899px) 100vw, 46vw" className="x-proj__shot" />
      <div className="x-proj__body">
        <span className="x-proj__chip">{p.category}</span>
        <Link to={`/work/${p.slug}`} className="x-proj__t">{p.name}</Link>
        <span className="x-proj__d">{p.summary}</span>
        <span className="x-proj__actions">
          <Link to={`/work/${p.slug}`} className="x-ghost lg lg--pill">Case study <Arrow dir="r" size={16} /></Link>
          <VisitLink p={p} />
        </span>
      </div>
    </article>
  );
}

function WorkRow({ p, i }: { p: (typeof PROJECTS)[number]; i: number }) {
  const c = CASE[p.slug];
  return (
    <li className={`x-row ${i % 2 ? "x-row--flip" : ""}`} style={accVars(c.acc)}>
      <div className="x-row__link">
        <Reveal className="x-row__media">
          <BrowserPreview p={p} sizes="(max-width: 899px) 100vw, 58vw" eager={i === 0} />
        </Reveal>
        <span className="x-row__text">
          <span className="x-row__n">{String(i + 1).padStart(2, "0")}</span>
          <span className="x-row__chip">{p.category}</span>
          <h2 className="x-row__t"><Link to={`/work/${p.slug}`}>{p.name}</Link></h2>
          <span className="x-row__d">{p.summary}</span>
          <span className="x-row__meta">
            <span>{p.sector}</span>
            <span>{p.location}</span>
          </span>
          <span className="x-row__actions">
            <Link to={`/work/${p.slug}`} className="x-ghost lg lg--pill">View case study <Arrow dir="r" size={16} /></Link>
            <VisitLink p={p} />
          </span>
        </span>
      </div>
    </li>
  );
}

export function Work() {
  return (
    <Page style={accVars("#a78bff", "#ff7aa8")}>
      <WarpOpening
        n="03"
        eyebrow="Work"
        title="Selected"
        accent="Work."
        intro="Websites and digital platforms ARKA has designed and built for real businesses across Toronto, the GTA and Ontario. We don’t publish client performance figures without their approval."
      />
      <Marquee items={PROJECTS.map((p) => p.name)} />
      <section className="x-sec" aria-label="Projects">
        <div className="container">
          <ol className="x-rows" role="list">
            {PROJECTS.map((p, i) => <WorkRow key={p.slug} p={p} i={i} />)}
          </ol>
        </div>
      </section>
      <ContactBanner />
    </Page>
  );
}

/* ── Case study template ─────────────────────────────────── */
export function CaseStudy({ slug }: { slug: string }) {
  const p = projectBySlug(slug)!;
  const idx = PROJECTS.findIndex((x) => x.slug === slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const c = CASE[p.slug];
  const nc = CASE[next.slug];
  return (
    <Page style={accVars(c.acc, "#a78bff")}>
      <DetailOpening
        photo={c.sky}
        alt={c.skyAlt}
        n={String(idx + 1).padStart(2, "0")}
        eyebrow={p.category}
        title={p.name}
        intro={p.summary}
        crumbs={[["Home", "/"], ["Work", "/work"], [p.name]]}
        readout={`CASE.${String(idx + 1).padStart(2, "0")} · ${p.location.toUpperCase()}`}
      >
        <div className="x-hero__ctas">
          <a className="btn btn--primary lg lg--pill lg--solid" href={p.url} target="_blank" rel="noopener noreferrer">
            <span className="btn__label">Visit live site</span>
            <span className="btn__arrow"><Icon name="arrow-ur" size={16} /></span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <span className="x-hero__domain">{domainOf(p.url)}</span>
        </div>
      </DetailOpening>

      <section className="x-sec x-showcase" aria-label={`${p.name} live website preview`}>
        <div className="container">
          <Reveal className="sp-stage">
            <BrowserPreview p={p} sizes="(max-width: 760px) 100vw, 1100px" eager />
            <PhonePreview p={p} />
          </Reveal>
          <p className="x-showcase__cap">
            <span>Live site · {domainOf(p.url)}</span>
            <span className="hide-mobile">Hover to scroll · click to open</span>
          </p>
        </div>
      </section>

      <section className="x-sec x-sec--tight" aria-label="Project facts">
        <div className="container">
          <dl className="x-facts">
            <Reveal><dt>Client</dt><dd>{p.name}</dd></Reveal>
            <Reveal delay={60}><dt>Sector</dt><dd>{p.sector}</dd></Reveal>
            <Reveal delay={120}><dt>Location</dt><dd>{p.location}</dd></Reveal>
            <Reveal delay={180}><dt>Live site</dt><dd><a href={p.url} target="_blank" rel="noopener noreferrer">{p.url.replace(/^https?:\/\//, "")}<span className="sr-only"> (opens in a new tab)</span></a></dd></Reveal>
          </dl>
        </div>
      </section>

      <section className="x-sec" aria-labelledby="ov-h">
        <div className="container">
          <Eyebrow n="A" label="Overview" />
          <h2 id="ov-h" className="sr-only">Overview</h2>
          <ScrubText text={p.overview} className="x-statement" />
        </div>
      </section>

      <section className="x-sec" aria-labelledby="scope-h">
        <div className="container x-split">
          <Head n="B" label="What we delivered" title="Scope of" accent="the build." id="scope-h" />
          <ul className="x-scope" role="list">
            {p.scope.map((x, i) => (
              <Reveal as="li" key={x} delay={i * 60}>
                <TiltCard className="x-card x-card--row lg lg--card">
                  <span className="x-card__n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="x-h4">{x}</span>
                </TiltCard>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="x-sec" aria-labelledby="res-h">
        <div className="container x-split">
          <Head n="C" label="Results" title="Shared with" accent="permission." id="res-h" />
          <Reveal className="x-note">
            <p>Performance figures for this project are shared with the client’s permission only. Ask us about it on a call.</p>
            <p>
              Built under our <Link to="/services/web-development">Web &amp; Software Development</Link> service
              {p.location.includes("Toronto") ? <> — see also <Link to="/web-design-toronto">web design in Toronto</Link>.</> : "."}
            </p>
            <Button to="/contact" variant="outline" arrow="r">Book a call</Button>
          </Reveal>
        </div>
      </section>

      <section className="x-next" aria-label="Next project" style={accVars(nc.acc)}>
        <Link to={`/work/${next.slug}`} className="x-next__link">
          <SiteShot p={next} className="x-next__img" />
          <span className="x-next__shade" aria-hidden="true" />
          <span className="container x-next__inner">
            <span className="x-eyebrow"><span className="x-eyebrow__bar" aria-hidden="true" />Next project</span>
            <span className="x-next__t">{next.name} <Arrow dir="r" size={36} /></span>
            <span className="x-next__d">{next.summary}</span>
          </span>
        </Link>
      </section>
      <ContactBanner />
    </Page>
  );
}

/* ── About ───────────────────────────────────────────────── */
export function About() {
  return (
    <Page style={accVars("#4fd6ff", "#a78bff")}>
      <DetailOpening
        photo="forest-mist"
        alt="Fog drifting between tall trees in a dark forest"
        readout="SECTOR · FOREST // ARKA"
        n="04"
        eyebrow="About"
        title="The ARKA"
        accent="Studio."
        intro="An AI consulting company. We help businesses find where AI pays off, then build it — along with the software, sites and growth systems it runs on."
      />

      <section className="x-sec x-sec--tight" aria-label="Studio facts">
        <div className="container">
          <dl className="x-stats">
            {STUDIO_FACTS.map((f, i) => (
              <Reveal key={f.l} delay={i * 70}>
                <TiltCard className="x-stat">
                  <dt className="x-stat__v">{f.v}</dt>
                  <dd className="x-stat__l">{f.l}</dd>
                </TiltCard>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="x-sec" aria-labelledby="who-h">
        <div className="container x-story">
          <div className="x-story__text">
            <Head n="A" label="Who we are" title="Founder-led," accent="AI-powered." id="who-h" />
            <Reveal className="x-prose">
              <p>
                ARKA is a founder-led AI consulting company based in the Greater Toronto Area, working with clients worldwide.
                We help businesses work out where AI pays off, then design and build it, along with the websites and marketing
                systems around it, and we stay close to every project from first call to launch.
              </p>
              <p>
                We combine hands-on experience running a real service business with AI-accelerated production. That means
                you work directly with the person building your system, and you get senior-level work without the overhead of
                a traditional agency.
              </p>
            </Reveal>
          </div>
          <Reveal className="x-story__media">
            <TiltCard className="x-story__photo">
              <Photo k="nebula" alt="A colourful nebula bubble in deep space, imaged by the Hubble Space Telescope" sizes="(max-width: 999px) 100vw, 45vw" />
              <Hud readout="NGC 7635 · HUBBLE" />
            </TiltCard>
          </Reveal>
        </div>
      </section>

      <section className="x-sec" aria-labelledby="pr-h">
        <div className="container">
          <Head n="B" label="Principles" title="How we" accent="operate." id="pr-h" />
          <ul className="x-principles" role="list">
            {PRINCIPLES.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 70}>
                <TiltCard className="x-card x-card--tall lg lg--card">
                  <span className="x-card__n">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="x-h4">{p.t}</h3>
                  <p className="x-body">{p.d}</p>
                </TiltCard>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ScrubFrame photo="launch" alt="A rocket lifting off on a column of smoke and fire" caption="SYS.C · IDEA → GROWTH">
        <Kinetic as="h2" text="From idea" accent="to growth." className="x-frame__title" />
      </ScrubFrame>

      <section className="x-sec" aria-labelledby="proc-h">
        <div className="container">
          <Head n="C" label="Process" title="Our" accent="Process." id="proc-h" lead="A clear, focused workflow from idea to growth." />
          <StepRail steps={PROCESS} />
        </div>
      </section>
      <ContactBanner />
    </Page>
  );
}

/* ── Contact ─────────────────────────────────────────────── */
export function Contact() {
  return (
    <Page style={accVars("#5cffb0", "#4fd6ff")} className="v8--contact">
      <DetailOpening
        photo="forest-fog"
        alt="Morning fog over a forested valley"
        readout="CHANNEL · OPEN // ARKA"
        n="06"
        eyebrow="Contact"
        title="Let’s Build"
        accent="What’s Next."
        intro="Tell us what you’re working on. We’ll set up a free strategy call, then send a clear scope and quote."
      />
      <section className="x-sec x-contact" aria-label="Contact form">
        <div className="container x-contact__grid">
          <Reveal className="x-contact__form">
            <Hud readout="FORM · SECURE" />
            <ContactForm />
          </Reveal>
          <aside className="x-contact__side" aria-label="Other ways to reach ARKA">
            <Reveal className="x-card lg lg--card">
              <p className="x-mono">Phone</p>
              <a className="x-contact__big" href={SITE.phoneHref}>{SITE.phone}</a>
              <p className="x-body">Call or text. Fastest way to book a free strategy call.</p>
            </Reveal>
            <Reveal className="x-card lg lg--card">
              <p className="x-mono">Email</p>
              <a className="x-contact__big" href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <p className="x-body">For detailed briefs or partnership enquiries.</p>
            </Reveal>
            <Reveal className="x-card x-contact__based lg lg--card" delay={60}>
              <Photo k="orbit-night" alt="" className="x-contact__bg" sizes="420px" />
              <span className="x-contact__bgshade" aria-hidden="true" />
              <p className="x-mono">Based</p>
              <p className="x-contact__big">{SITE.location}</p>
              <p className="x-body">Remote-first — clients worldwide, every time zone.</p>
            </Reveal>
            <Reveal className="x-card lg lg--card" delay={120}>
              <p className="x-mono">What to expect</p>
              <ol className="x-expect">
                <li>We read every enquiry and reply by email.</li>
                <li>A free strategy call — no pitch.</li>
                <li>A clear scope and quote after the call.</li>
              </ol>
            </Reveal>
          </aside>
        </div>
      </section>
    </Page>
  );
}

/* ── Legal (drafts) ──────────────────────────────────────── */
function DraftNotice() {
  return (
    <div className="draft-notice x-draft" role="note">
      <strong>Draft — pending legal review.</strong> This page is a working draft and has not been reviewed by a lawyer.
      It is not final legal terms. Questions: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
    </div>
  );
}

function LegalShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Page style={accVars("#a78bff", "#4fd6ff")}>
      <CineHero photo="night-sky" alt="A star-filled night sky over a mountain ridge at dusk" n="—" eyebrow="Legal" title={title} intro="Draft. Last updated November 2026." readout="DOC · DRAFT" size="compact" />
      <section className="x-sec x-sec--tight">
        <div className="container">
          <div className="x-legal">
            <DraftNotice />
            {children}
          </div>
        </div>
      </section>
    </Page>
  );
}

export function PrivacyContent() {
  return (
    <>
      <h2>What we collect</h2>
      <p>When you use the contact form we receive the details you enter: your name, email address, company (optional), the services you’re interested in, your project details and, if you choose, a budget range and timeline. We also receive standard technical information your browser sends with any request (such as IP address and user agent), which our hosting provider processes to deliver and protect the site.</p>
      <h2>How we use it</h2>
      <p>We use contact-form information only to respond to your enquiry and to discuss a potential project with you. We don’t sell it, and we don’t add you to marketing lists without your separate consent.</p>
      <h2>Service providers</h2>
      <p>The site is hosted on Vercel. Contact-form messages are delivered to our inbox by an email delivery provider. These providers process data on our behalf to run the site and deliver messages.</p>
      <h2>Cookies and analytics</h2>
      <p>This site does not set advertising or analytics cookies. If that changes, this policy will be updated first.</p>
      <h2>Retention</h2>
      <p>We keep enquiry emails for as long as needed to respond and to maintain a record of our business correspondence, then delete them.</p>
      <h2>Your choices</h2>
      <p>You can ask us to access, correct or delete the information you sent us by emailing <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </>
  );
}
export function Privacy() {
  return <LegalShell title="Privacy Policy"><PrivacyContent /></LegalShell>;
}

export function TermsContent() {
  return (
    <>
      <h2>Using this site</h2>
      <p>This website provides information about ARKA and its services. You may browse it for your own information. Please don’t misuse it, attempt to disrupt it, or submit unlawful or misleading content through its forms.</p>
      <h2>No offer or advice</h2>
      <p>Content on this site is general information, not professional advice and not a binding offer. Any engagement is governed by a separate written agreement.</p>
      <h2>Intellectual property</h2>
      <p>The ARKA name, logo, design and content of this site belong to ARKA unless stated otherwise. Client names and projects are shown as examples of our work.</p>
      <h2>External links</h2>
      <p>Links to client and third-party sites are provided for reference. We aren’t responsible for their content or practices.</p>
      <h2>Liability</h2>
      <p>The site is provided “as is”. To the extent permitted by law, ARKA isn’t liable for losses arising from use of the site.</p>
      <h2>Contact</h2>
      <p>Questions about these terms: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </>
  );
}
export function Terms() {
  return <LegalShell title="Terms of Use"><TermsContent /></LegalShell>;
}

/* ── Journal + GTA landing pages ─────────────────────────── */
/* An index, not a wall of cards: one hairline row per entry. */
function IndexList({ items }: { items: { key: string; kicker: string; title: string; text: string; href: string; internal: boolean }[] }) {
  return (
    <ol className="ix" role="list">
      {items.map((it, i) => {
        const body = (
          <>
            <span className="ix__n">{String(i + 1).padStart(2, "0")}</span>
            <span className="ix__k">{it.kicker}</span>
            <h3 className="ix__t">{it.title}</h3>
            <p className="ix__d">{it.text}</p>
            <span className="ix__go" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
            </span>
          </>
        );
        return (
          <Reveal as="li" key={it.key} className="ix__row" delay={Math.min(i, 6) * 50}>
            {it.internal ? <Link className="ix__a" to={it.href}>{body}</Link> : <a className="ix__a" href={it.href}>{body}</a>}
          </Reveal>
        );
      })}
    </ol>
  );
}

export function PostCards({ slugs }: { slugs: string[] }) {
  const posts = slugs.map(postBySlug).filter(Boolean) as Post[];
  return (
    <IndexList
      items={posts.map((p) => ({ key: p.slug, kicker: p.topic, title: p.title, text: p.description, href: `/blog/${p.slug}`, internal: false }))}
    />
  );
}

function LocalCards({ slugs }: { slugs: string[] }) {
  const pages = slugs.map(localBySlug).filter(Boolean) as typeof LOCAL_PAGES;
  return (
    <IndexList
      items={pages.map((l) => ({
        key: l.slug, kicker: l.eyebrow.split(" · ")[0], title: l.metaTitle.replace(/ \| ARKA$/, ""), text: l.intro, href: `/${l.slug}`, internal: true,
      }))}
    />
  );
}

export function LocalLanding({ slug }: { slug: string }) {
  const l = localBySlug(slug)!;
  const svc = serviceBySlug(l.service)!;
  const projects = l.projects.map(projectBySlug).filter(Boolean) as typeof PROJECTS;
  return (
    <Page style={accVars()}>
      <CineHero
        photo={l.photo}
        alt={l.photoAlt}
        n={svc.n}
        eyebrow={l.eyebrow}
        title={l.title[0]}
        accent={l.title[1]}
        intro={l.intro}
        crumbs={[["Home", "/"], ["Services", "/services"], [svc.name, `/services/${svc.slug}`], [l.short]]}
        readout="LOC · 43.65°N 79.38°W · GTA"
      >
        <div className="x-hero__ctas">
          <Button to="/contact" variant="primary">Book a Free Strategy Call</Button>
          <Link to={`/services/${svc.slug}`} className="x-ghost lg lg--pill">{svc.name} <Arrow dir="r" size={16} /></Link>
        </div>
      </CineHero>

      <Marquee items={l.build.map((b) => b.t)} />

      <section className="x-sec" aria-labelledby="loc-ov-h">
        <div className="container x-split">
          <Head n="A" label="Overview" title="What we" accent="do for you." id="loc-ov-h" />
          <Reveal className="x-prose">
            {l.answer.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
          </Reveal>
        </div>
      </section>

      <section className="x-sec" aria-labelledby="loc-build-h">
        <div className="container">
          <Head n="B" label="What we build" title="What you" accent="get." id="loc-build-h" />
          <ul className="x-principles" role="list">
            {l.build.map((b, i) => (
              <Reveal as="li" key={b.t} delay={i * 60}>
                <TiltCard className="x-card x-card--tall lg lg--card">
                  <span className="x-card__n">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="x-h4">{b.t}</h3>
                  <p className="x-body">{b.d}</p>
                </TiltCard>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="x-sec" aria-labelledby="loc-local-h">
        <div className="container x-split">
          <Head n="C" label="Local considerations" title="Built for" accent="Ontario." id="loc-local-h" />
          <dl className="x-uses">
            {l.local.map((u, i) => (
              <Reveal key={u.t} className="x-uses__item" delay={i * 50}>
                <dt><span className="x-uses__i">{String(i + 1).padStart(2, "0")}</span>{u.t}</dt>
                <dd>{u.d}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="x-sec" aria-labelledby="loc-work-h">
        <div className="container">
          <Head n="D" label="Real examples" title="Work in" accent="the GTA." id="loc-work-h" />
          {projects.length ? (
            <ul className="x-proj-grid" role="list">
              {projects.map((p, i) => <Reveal as="li" key={p.slug} delay={i * 60}><ProjectCard p={p} /></Reveal>)}
            </ul>
          ) : (
            <Reveal className="x-note">
              <p>
                Client work in this area is published once clients approve it. Our public builds for GTA businesses are on the{" "}
                <Link to="/work">Work</Link> page, and we’re happy to walk through relevant examples on a call.
              </p>
              <Button to="/work" variant="outline" arrow="r">See our work</Button>
            </Reveal>
          )}
        </div>
      </section>

      <section className="x-sec" aria-labelledby="loc-flow-h">
        <div className="container">
          <Head n="E" label="Workflow" title="How a project" accent="runs." id="loc-flow-h" />
          <StepRail steps={svc.workflow} />
        </div>
      </section>

      <section className="x-sec" aria-labelledby="loc-faq-h">
        <div className="container x-split">
          <Head n="F" label="FAQ" title="Common" accent="questions." id="loc-faq-h" />
          <div className="x-faq"><FAQ items={l.faq} /></div>
        </div>
      </section>

      <section className="x-sec" aria-labelledby="loc-read-h">
        <div className="container">
          <Head n="G" label="Further reading" title="Guides from" accent="the Journal." id="loc-read-h" />
          <PostCards slugs={l.reading} />
        </div>
      </section>
      <ContactBanner />
    </Page>
  );
}

export function Journal() {
  return (
    <Page style={accVars()}>
      <CineHero
        photo="night-sky"
        alt="A star-filled night sky over a mountain ridge at dusk"
        n="05"
        eyebrow="Journal"
        title="The ARKA"
        accent="Journal."
        intro="Practical guides on AI automation, websites, software and digital marketing for growing businesses, written by the people who build the systems."
        crumbs={[["Home", "/"], ["Journal"]]}
        readout={`LOG · ${String(POSTS.length).padStart(2, "0")} ENTRIES`}
        size="mid"
      />
      <section className="x-sec" aria-labelledby="journal-h">
        <div className="container">
          <Head n="A" label="All articles" title="Guides &" accent="breakdowns." id="journal-h" />
          <PostCards slugs={POSTS.map((p) => p.slug)} />
        </div>
      </section>
      <section className="x-sec" aria-labelledby="journal-svc-h">
        <div className="container">
          <Head n="B" label="Services" title="Put it" accent="to work." id="journal-svc-h" lead="Every guide maps to a service ARKA delivers for businesses in Toronto, the GTA and worldwide." />
          <ul className="x-chips" role="list">
            {SERVICES.map((sv) => <li key={sv.slug}><Link to={`/services/${sv.slug}`}>{sv.name}</Link></li>)}
          </ul>
        </div>
      </section>
      <ContactBanner />
    </Page>
  );
}

/* ── 404 ─────────────────────────────────────────────────── */
export function NotFound() {
  return (
    <Page style={accVars("#ff7aa8", "#a78bff")}>
      <CineHero photo="nebula" alt="" n="404" eyebrow="Not found" title="Signal" accent="lost." intro="The page you were looking for doesn’t exist or has moved." readout="ERR.404 · NO CARRIER" size="mid">
        <div className="x-hero__ctas">
          <Button to="/" variant="primary">Back to Home</Button>
          <Link to="/services" className="x-ghost lg lg--pill">Our Services <Arrow dir="r" size={16} /></Link>
        </div>
      </CineHero>
    </Page>
  );
}
