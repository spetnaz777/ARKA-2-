/* ARKA homepage (Dec 2026 rebuild). Visual direction: ARKA-Approved-Designs.pdf.
   Copy: src/home/content.ts. Material: materials.css. Theme: html[data-t]. */
import React, { useEffect, useRef } from "react";
import "./tokens.css";
import "./materials.css";
import "./home.css";
import { ShowreelButton } from "../components/Showreel";
import { Nav, scrollToHash } from "./Nav";
import { CLOSING, CONTACT_URL, EMAIL, FAQ, FOOTER_LINKS, HERO, LEGAL, PHONE, PHONE_HREF, PROCESS, SECTORS, SERVICES, WORK } from "./content";
import type { ServiceVisual } from "./content";
import { Arrow, Barcode, BarsVisual, ChatVisual, Moon, PageFrame, RadarLens, RadarVisual, RecessedA, Slashes, StackVisual } from "./visuals";

const VISUAL: Record<ServiceVisual, () => React.ReactElement> = { chat: ChatVisual, stack: StackVisual, radar: RadarVisual, bars: BarsVisual };
const SHAPES = ["sA", "sB", "sC", "sD"];

/* One pointer listener for the whole page: the plate under the pointer gets
   its specular highlight moved to the pointer position. */
function useSpecular(root: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let ev: PointerEvent | null = null;
    let lit: HTMLElement | null = null;
    const apply = () => {
      raf = 0;
      if (!ev) return;
      const p = (ev.target as HTMLElement).closest<HTMLElement>(".pl.spec");
      if (lit && lit !== p) lit.classList.remove("is-lit");
      lit = p;
      if (!p) return;
      const r = p.getBoundingClientRect();
      p.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      p.style.setProperty("--my", `${ev.clientY - r.top}px`);
      p.classList.add("is-lit");
    };
    const move = (e: PointerEvent) => {
      ev = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const leave = () => lit?.classList.remove("is-lit");
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, [root]);
}

function Marker({ n, label, sub }: { n: string; label: string; sub?: string }) {
  return (
    <div className="mk" aria-hidden="true">
      <span className="mk__n">{n}</span>
      <span className="mono mk__l">// {label}</span>
      <svg className="mk__line" viewBox="0 0 120 30" width="120" height="30">
        <path className="ln" d="M0 6 H84 L104 26 H120" />
        <circle className="nodf" cx="0" cy="6" r="2" />
      </svg>
      {sub && <span className="mono mk__v">{sub}</span>}
    </div>
  );
}

function SectionHead({ id, title, tags }: { id: string; title: string; tags?: string[] }) {
  return (
    <div className="shead">
      <h2 id={id}>{title}</h2>
      {tags && (
        <span className="mono shead__tags hm" aria-hidden="true">
          {tags.map((t, i) => (
            <React.Fragment key={t}>{i > 0 && <i> / </i>}{t}</React.Fragment>
          ))}
        </span>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="hh" aria-labelledby="hero-h">
      <svg className="dc hh__stars" aria-hidden="true" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMin slice">
        <g fill="var(--star)">
          {[[84, 132, 0.9, 0.5], [212, 58, 1.1, 0.6], [402, 96, 1, 0.45], [688, 70, 1.2, 0.5], [884, 40, 1, 0.5], [1046, 112, 1.1, 0.55], [1226, 64, 1, 0.5], [140, 340, 0.9, 0.4], [1320, 300, 0.9, 0.4], [560, 250, 0.8, 0.35], [960, 230, 0.8, 0.35]].map(([x, y, r, o]) => (
            <circle key={`${x}`} cx={x} cy={y} r={r} opacity={o} />
          ))}
          <circle className="twinkle" cx="1102" cy="196" r="1.5" />
          <circle className="twinkle" cx="262" cy="170" r="1.4" style={{ animationDelay: "2s" }} />
          <circle className="twinkle" cx="760" cy="150" r="1.2" style={{ animationDelay: "4s" }} />
        </g>
      </svg>
      <Moon />
      <span className="hh__veil" aria-hidden="true" />

      {/* instruments */}
      <div className="hh__radar hm" aria-hidden="true"><RadarLens /><span className="mono">SYS // Online</span></div>
      <span className="mono hh__coord hm" aria-hidden="true">43.65° N · 79.38° W</span>
      <div className="hh__tube" aria-hidden="true">
        <span className="mono hh__ver hm">ARKA // V1.0</span>
        <span className="tube"><span className="bar blink" /><span className="knob" /></span>
      </div>
      <Slashes className="hh__slash hm" />
      <div className="hh__code hm" aria-hidden="true"><Barcode w={62} h={16} /><span className="hh__codeline" /></div>

      <div className="hh__mark">
        <p className="dune hh__word rise" role="img" aria-label="ARKA">ARKA</p>
        <p className="mono hh__tag">{HERO.tagline}<span className="tsep"> · </span><br className="mob" />{HERO.place}</p>
      </div>

      <div className="hh__copy">
        <h1 id="hero-h">Put <b>AI</b> to work<br /><span>in your business.</span></h1>
        <p className="hh__sub">{HERO.sub}</p>
        <div className="brow">
          <a className="hb hb--primary" href={CONTACT_URL}>{HERO.primary}<Arrow size={16} /></a>
          <a className="hb hb--glass glass-live" href="#services" onClick={scrollToHash}>{HERO.secondary}</a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="hs" aria-labelledby="services-h">
      <span id="services" className="anchor" />
      <Marker n="01" label="Services" sub="ARKALEGION" />
      <div className="hs__body">
        <SectionHead id="services-h" title="What we build." tags={["AI systems", "Tools", "Automation", "Growth"]} />
        <div className="svc">
          {SERVICES.map((s, i) => {
            const V = VISUAL[s.visual];
            return (
              <a key={s.title} className={`pl spec svc__card ${SHAPES[i]}`} href={CONTACT_URL} aria-label={`${s.title}: ${s.line} Book a free strategy call`}>
                <span className="mono svc__code">{s.code}</span>
                <div className={`svc__vis svc__vis--${s.visual}`}><V /></div>
                <div className="svc__txt">
                  <h3>{s.title}</h3>
                  <p>{s.line}</p>
                </div>
                <span className="svc__arw"><Arrow /></span>
              </a>
            );
          })}
        </div>
        <div className="pl sO sectors" style={{ "--c": "12px" } as React.CSSProperties}>
          <span className="mono sectors__l">Sectors <i>//</i></span>
          <div className="sectors__track">
            <ul className="sectors__row marq" aria-label="Sectors we work with">
              {[...SECTORS, ...SECTORS].map((s, i) => (
                <li key={i} aria-hidden={i >= SECTORS.length || undefined}>{s}<i aria-hidden="true">/</i></li>
              ))}
            </ul>
          </div>
          <span className="sectors__dots" aria-hidden="true"><i /><i /><i className="on" /></span>
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="hs" aria-labelledby="work-h">
      <span id="work" className="anchor" />
      <Marker n="02" label="Work" />
      <div className="hs__body">
        <div className="shead">
          <h2 id="work-h">Recent work.</h2>
          <ShowreelButton className="filmlink" />
        </div>
        <div className="work">
          <div className="pl sO spec work__table" style={{ "--c": "16px" } as React.CSSProperties}>
            <ol>
              {WORK.map((w) => (
                <li key={w.n}>
                  <a className="work__row" href={w.href}>
                    <span className="mono work__n">{w.n}</span>
                    <span className="work__sl" aria-hidden="true">//</span>
                    <span className="work__name">{w.name}</span>
                    <span className="work__sum">{w.summary}</span>
                    <span className="mono work__cat">{w.category}</span>
                    <Arrow />
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <div className="pl sB work__moon hm" aria-hidden="true">
            <picture><source type="image/avif" srcSet="/media/moon-real-900.avif" /><img src="/media/moon-real-900.webp" alt="" width="900" height="900" loading="lazy" decoding="async" /></picture>
            <span className="work__moonshade" />
            <span className="mono work__moonl">LRO // Lunar limb</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="hs" aria-labelledby="process-h">
      <span id="process" className="anchor" />
      <Marker n="03" label="Process" />
      <div className="hs__body">
        <SectionHead id="process-h" title="How it works." tags={["Plan and price", "Before any build"]} />
        <div className="proc">
          <svg className="dc proc__trace hm" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 1000 4">
            <path className="ln" d="M0 2 H1000" />
            <path className="ln flow" d="M0 2 H1000" style={{ stroke: "var(--fg)", strokeOpacity: 0.8 }} />
          </svg>
          <svg className="dc proc__vtrace mob" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 4 1000">
            <path className="ln" d="M2 0 V1000" />
            <path className="ln flow" d="M2 0 V1000" style={{ stroke: "var(--fg)", strokeOpacity: 0.8 }} />
          </svg>
          <ol className="proc__list">
            {PROCESS.map((p, i) => (
              <li key={p.n} className={`pl sO spec proc__step${i === 0 ? " is-first" : ""}`} style={{ "--c": "16px" } as React.CSSProperties}>
                <span className="dune proc__n">{p.n}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
                <span className="proc__node" aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="hs" aria-labelledby="faq-h">
      <span id="faq" className="anchor" />
      <Marker n="04" label="FAQ" />
      <div className="hs__body">
        <SectionHead id="faq-h" title="Questions." tags={["The basics", "Ask us on a free call"]} />
        <div className="pl sC spec hfaq">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>
                <span>{f.q}</span>
                <svg className="px" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section id="contact" className="closing" aria-labelledby="cta-h">
      <div className="pl sA spec hcta">
        <span className="hcta__horizon" aria-hidden="true" />
        <Slashes className="hcta__slash" />
        <RecessedA className="hcta__a hm" />
        <span className="tube hcta__tube" aria-hidden="true"><span className="bar blink" /><span className="knob" /></span>
        <span className="mono hcta__seq hm" aria-hidden="true">ARKA // Start sequence</span>
        <div className="hcta__copy">
          <span className="mono">{CLOSING.label}</span>
          <h2 id="cta-h">{CLOSING.h2}</h2>
          <p>{CLOSING.sub}</p>
          <div className="brow">
            <a className="hb hb--primary" href={CONTACT_URL}>{HERO.primary}<Arrow size={16} /></a>
            <ShowreelButton className="filmlink filmlink--text" />
          </div>
        </div>
        <span className="hcta__dots" aria-hidden="true">· · · ·</span>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="hfoot">
      <div className="hfoot__row">
        <a className="dune hfoot__mark" href="#top" onClick={scrollToHash} aria-label="ARKA, back to top">ARKA</a>
        <span className="mono hfoot__tag">AI Consulting &amp; Automation · Toronto</span>
        <a className="hfoot__tel" href={PHONE_HREF}>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
          {PHONE}
        </a>
        <span className="hfoot__div hm" aria-hidden="true" />
        <nav className="hfoot__legal" aria-label="Footer">
          <a className="nl" href="/blog">Journal</a>
          {LEGAL.map((l) => <a key={l.href} className="nl" href={l.href}>{l.label}</a>)}
        </nav>
        <Barcode w={72} h={16} className="hfoot__code hm" />
      </div>
      <div className="hfoot__row hfoot__row--sub">
        <span className="mono">© 2026 ARKA · GTA-based · Worldwide</span>
        <nav className="hfoot__nav" aria-label="Site">
          {FOOTER_LINKS.map((l) => <a key={l.href} className="nl" href={l.href}>{l.label}</a>)}
          <a className="nl" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </nav>
      </div>
    </footer>
  );
}

export default function HomeV2() {
  const root = useRef<HTMLDivElement>(null);
  useSpecular(root);
  return (
    <div className="hx" ref={root}>
      <PageFrame />
      <Nav />
      <main id="main">
        <Hero />
        <div className="wrap">
          <Services />
          <Work />
          <Process />
          <Faq />
        </div>
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
