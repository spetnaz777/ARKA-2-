import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { HOME_FAQ, HOME_OFFERS, HOME_PROBLEMS, HOME_STEPS, INDUSTRIES, PROJECTS } from "../content/site";
import { Reveal } from "../components/ui";
import { Link } from "../lib/router";
import { LazyVideo } from "../components/media";
import { ShowreelButton } from "../components/Showreel";
import PixelFlowField from "../components/ui/pixel-flow-field";
import { PortfolioGallery } from "../components/ui/portfolio-gallery";

const BlackHole = lazy(() => import("../components/ui/blackhole-hero-section"));
const LogosSection = lazy(() => import("../components/ui/logos-section"));

/* ════════════════════════════════════════════════════════════
   Home · v17 "clarity". Within one screen a visitor should know what ARKA
   does, who it is for and what to do next. The order answers the visitor's
   questions in turn: what is this → what can you do for me → is this my
   problem → is it for my kind of business → how does it work → proof →
   questions → call.
   ════════════════════════════════════════════════════════════ */

const PIXEL_COLORS = ["rgba(255,255,255,0.32)", "#9fb3e0", "#ffffff"];

function Arrow() {
  return (
    <svg className="k-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

/* ── 1 · Hero: the Eclipse world, with a plain-language promise ── */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [word, setWord] = useState("");
  const [held, setHeld] = useState(true);
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    let off = false;
    document.fonts.load('400 100px "Anurati"').catch(() => {}).finally(() => !off && setWord("A R K A"));
    const root = document.documentElement;
    let t = 0;
    const check = () => {
      if (root.classList.contains("intro-pending") && !root.classList.contains("gate-done")) return;
      window.clearTimeout(t);
      t = window.setTimeout(() => !off && setHeld(false), 700);
      mo.disconnect();
    };
    const mo = new MutationObserver(check);
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    check();
    const mq = window.matchMedia("(max-width: 767px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => {
      off = true;
      mo.disconnect();
      window.clearTimeout(t);
      mq.removeEventListener("change", on);
    };
  }, []);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty("--hp", Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight || 1))).toFixed(4));
      });
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      el.style.setProperty("--mx", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      el.style.setProperty("--my", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointermove", onMove);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} className="ec k-hero" data-tone="dark" aria-labelledby="hero-h">
      <div className="ec__sky" aria-hidden="true">
        <span className="ec__stars ec__stars--far" />
        <span className="ec__stars ec__stars--near" />
      </div>
      <div className="ec__world" aria-hidden="true">
        <div className="ec__rise">
          <span className="ec__glow" />
          <span className="ec__planet" />
          <span className="ec__rim" />
          <span className="ec__sun" />
          <span className="ec__streak" />
          <span className="k-moon">
            <picture>
              <source type="image/avif" srcSet="/media/moon-real-900.avif 900w, /media/moon-real-1600.avif 1400w" sizes="(max-width: 767px) 230vw, 130vw" />
              <img src="/media/moon-real-1600.webp" srcSet="/media/moon-real-900.webp 900w, /media/moon-real-1600.webp 1400w" sizes="(max-width: 767px) 230vw, 130vw" alt="" width={1400} height={1399} decoding="async" fetchPriority="high" />
            </picture>
          </span>
        </div>
      </div>

      <PixelFlowField
        className="ec__pixels"
        text={word}
        fontFamily='"Anurati", sans-serif'
        weight={400}
        cellSize={narrow ? 4 : 6}
        gap={narrow ? 2 : 3}
        colors={PIXEL_COLORS}
        pointerRadius={narrow ? 80 : 150}
        speed={0.8}
        paused={held || !word}
      />

      <div className="container k-hero__copy">
        <p className="k-kicker ec-in" style={{ ["--d" as string]: 0 }}>AI consulting &amp; automation · Toronto</p>
        <h1 id="hero-h" className="k-hero__h ec-in" style={{ ["--d" as string]: 1 }}>
          Put AI to work <span className="k-hero__h2">in your business.</span>
        </h1>
        <p className="k-hero__lede ec-in" style={{ ["--d" as string]: 2 }}>
          ARKA helps small and growing businesses answer every lead, cut the busywork and grow, with AI chatbots,
          automation, AI strategy and the websites they run on.
        </p>
        <div className="k-hero__ctas ec-in" style={{ ["--d" as string]: 3 }}>
          <Link to="/contact" className="k-btn k-btn--solid">Book a free strategy call</Link>
          <a href="#what-we-do" className="k-btn">See what we do</a>
        </div>
        <ul className="k-hero__chips ec-in" style={{ ["--d" as string]: 4 }} aria-label="Services">
          {HOME_OFFERS.map((o) => (
            <li key={o.id}><a href={`#${o.id}`}>{o.t}</a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── 2 · What we do: four offers in plain language ── */
function WhatWeDo() {
  return (
    <section id="what-we-do" className="k-sec k-sec--light" data-tone="light" aria-labelledby="wwd-h">
      <div className="container">
        <Reveal className="k-head">
          <p className="k-kicker">What we do</p>
          <h2 id="wwd-h" className="k-h2">Four ways we help your business.</h2>
          <p className="k-lead">
            Start with one or combine them. Every system is built around how your business already works and connected to the
            tools you use.
          </p>
        </Reveal>
        <ol className="k-offers" role="list">
          {HOME_OFFERS.map((o) => (
            <Reveal as="li" key={o.id} id={o.id} className="k-offer k-glass">
              <span className="k-offer__n" aria-hidden="true">{o.n}</span>
              <div className="k-offer__main">
                <h3 className="k-offer__t">{o.t}</h3>
                <p className="k-offer__d">{o.d}</p>
                <Link to={o.to} className="k-link">How it works <Arrow /></Link>
              </div>
              <div className="k-offer__side">
                <p className="k-offer__label">What you get</p>
                <ul className="k-ticks">
                  {o.gets.map((g) => <li key={g}>{g}</li>)}
                </ul>
                <ul className="k-tags" aria-label={`${o.t}: related pages`}>
                  {o.links.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── 3 · Sound familiar? problem → fix ── */
function Problems() {
  return (
    <section className="k-sec k-sec--paper" data-tone="light" aria-labelledby="pb-h">
      <div className="container">
        <Reveal className="k-head">
          <p className="k-kicker">Sound familiar?</p>
          <h2 id="pb-h" className="k-h2">The problems we solve most.</h2>
        </Reveal>
        <ul className="k-pairs" role="list">
          {HOME_PROBLEMS.map((x, i) => (
            <Reveal as="li" key={x.p} className="k-pair k-glass" delay={i * 60}>
              <p className="k-pair__p">{x.p}</p>
              <Link to={x.to} className="k-pair__f"><span>{x.f}</span> <Arrow /></Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── 4 · Who we help ── */
function WhoWeHelp() {
  return (
    <section className="k-sec k-sec--light" data-tone="light" aria-labelledby="who-h">
      <div className="container">
        <Reveal className="k-head">
          <p className="k-kicker">Who we help</p>
          <h2 id="who-h" className="k-h2">Built for growing businesses.</h2>
          <p className="k-lead">From a single clinic to a growing team, across Toronto, the GTA and remotely worldwide.</p>
        </Reveal>
        <ul className="k-ind" role="list">
          {INDUSTRIES.map((x) => (
            <li key={x.t}>
              <Link to={x.to} className="k-ind__a k-glass">
                <span className="k-ind__t">{x.t}</span>
                <span className="k-ind__d">{x.d}</span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── 5 · How it works ── */
function HowItWorks() {
  return (
    <section className="k-sec k-sec--dark" data-tone="dark" aria-labelledby="how-h">
      <div className="container">
        <Reveal className="k-head">
          <p className="k-kicker">How it works</p>
          <h2 id="how-h" className="k-h2">From first call to working system.</h2>
        </Reveal>
        <ol className="k-steps" role="list">
          {HOME_STEPS.map((s, i) => (
            <Reveal as="li" key={s.t} className="k-step k-glass k-glass--dark" delay={i * 70}>
              <span className="k-step__n">Step {i + 1}</span>
              <h3 className="k-step__t">{s.t}</h3>
              <p className="k-step__d">{s.d}</p>
            </Reveal>
          ))}
        </ol>
        <div className="k-center">
          <Link to="/contact" className="k-btn k-btn--light">Start with step 1</Link>
        </div>
      </div>
    </section>
  );
}

/* ── 6 · Proof: real client sites ── */
function Proof() {
  return (
    <section className="k-sec k-sec--void" data-tone="dark" aria-labelledby="work-h">
      <div className="container">
        <Reveal className="k-head">
          <p className="k-kicker">Recent work</p>
          <h2 id="work-h" className="k-h2">Real businesses, live today.</h2>
          <p className="k-lead">Websites and platforms we designed and built for businesses in Toronto, the GTA and Ontario. Tap one to preview it.</p>
        </Reveal>
        <Reveal>
          <PortfolioGallery projects={PROJECTS} />
        </Reveal>
        <div className="k-center k-row">
          <Link to="/work" className="k-btn k-btn--light">See all work</Link>
          <ShowreelButton className="k-btn" />
        </div>
      </div>
    </section>
  );
}

/* ── 7 · FAQ (mirrors the FAQPage JSON-LD for the home route) ── */
function Faq() {
  return (
    <section className="k-sec k-sec--light" data-tone="light" aria-labelledby="faq-h">
      <div className="container k-faq-wrap">
        <Reveal className="k-head">
          <p className="k-kicker">Questions</p>
          <h2 id="faq-h" className="k-h2">Quick answers.</h2>
          <p className="k-lead">Anything else? <Link to="/contact" className="k-inline">Ask us directly</Link>.</p>
        </Reveal>
        <div className="k-faq">
          {HOME_FAQ.map((f, i) => (
            <details key={f.q} className="k-faq__i k-glass" open={i === 0}>
              <summary><h3>{f.q}</h3><span className="k-faq__x" aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 8 · Closing CTA over the black hole (capable devices only) ── */
function EventHorizon() {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"wait" | "gl" | "video">("wait");
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    const isNarrow = window.matchMedia("(max-width: 767px)").matches;
    setNarrow(isNarrow);
    const weak = isNarrow || !!nav.connection?.saveData || (nav.hardwareConcurrency || 8) < 4 || (nav.deviceMemory ?? 8) < 4;
    let gl = false;
    try { const c = document.createElement("canvas"); gl = !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { gl = false; }
    // phones and weak devices get the light video loop, and only once it is near
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setMode(weak || !gl ? "video" : "gl");
      io.disconnect();
    }, { rootMargin: "80% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`cta__bg cta__bg--bh${mode === "gl" ? " is-gl" : ""}`} aria-hidden="true">
      {mode === "video" && <LazyVideo name="horizon-loop" />}
      {mode === "gl" && (
        <Suspense fallback={null}>
          <BlackHole
            hotColor="#FFF6EC" midColor="#E2B98A" coolColor="#5A3A22"
            doppler={0.6} exposure={1.05} glow={0.6}
            focus={narrow ? [0.5, 0.7] : [0.72, 0.5]} distance={17}
            roll={-18} fov={40} elevation={-5}
            steps={190} resolution={0.55} maxDpr={1.25} maxFps={30} maxScenePixels={300_000}
            scrim="left" scrimStrength={0.88} vignette={0.3} starBrightness={0.5}
          />
        </Suspense>
      )}
    </div>
  );
}

function Closing() {
  return (
    <section id="contact" className="scene scene--cta scene--bh k-cta" data-tone="dark" aria-labelledby="cta-h">
      <EventHorizon />
      <Reveal className="container k-cta__inner">
        <p className="k-kicker">Next step</p>
        <h2 id="cta-h" className="k-h2 k-cta__h">Not sure where AI fits? Let’s find out together.</h2>
        <p className="k-lead">
          Book a free strategy call. We’ll look at how your business runs and show you where AI can save time or win
          customers, with no obligation.
        </p>
        <div className="k-row">
          <Link to="/contact" className="k-btn k-btn--solid">Book a free strategy call</Link>
          <Link to="/services" className="k-btn">Browse services</Link>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <div className="home home--k">
      <Hero />
      <WhatWeDo />
      <Problems />
      <WhoWeHelp />
      <HowItWorks />
      <Suspense fallback={null}><LogosSection /></Suspense>
      <Proof />
      <Faq />
      <Closing />
    </div>
  );
}
