import { useEffect, useRef, useState } from "react";
import { PROCESS, PROJECTS, SERVICES, STUDIO_FACTS } from "../content/site";
import { Reveal } from "../components/ui";
import { HudBrackets, Icon, SignalNode } from "../components/graphics";
import { Link } from "../lib/router";
import { Carousel } from "../components/Carousel";
import { LazyVideo, PaleImage } from "../components/media";
import { Decode, useScene } from "../components/fx";
import { ShowreelButton } from "../components/Showreel";
import AirlockHero from "../components/ui/airlock-spaceship-hero";
import { ImageStreamHero } from "../components/ui/image-stream-hero";
import { lazy, Suspense } from "react";

import { Logo } from "../components/Logo";
import { CyberLines } from "../components/cyber";

/* Corridor imagery: self-hosted (CSP is img-src 'self'), portrait crops with one
   cinematic grade. Sources and licences in public/media/CREDITS.md. */
const STREAM_IMAGES = [
  { src: "/media/stream/s01.webp", alt: "Rocket lifting off from the launch pad" },
  { src: "/media/stream/s02.webp", alt: "City lights on Earth seen from orbit at night" },
  { src: "/media/stream/s05.webp", alt: "Glowing circuit board" },
  { src: "/media/stream/s03.webp", alt: "Earth rising over the lunar horizon" },
  { src: "/media/stream/s08.webp", alt: "Glass towers seen from street level" },
  { src: "/media/stream/s04.webp", alt: "Nebula in deep space" },
  { src: "/media/stream/s06.webp", alt: "Lit corridor of a futuristic building" },
  { src: "/media/stream/s07.webp", alt: "Space station module above Earth" },
  { src: "/media/stream/s09.webp", alt: "Connected network of glass cubes" },
  { src: "/media/stream/s10.webp", alt: "Curved glass tower facade" },
  { src: "/media/stream/s11.webp", alt: "Mountain peaks above the clouds" },
  { src: "/media/stream/s12.webp", alt: "Observation hall overlooking a planet" },
];
const STREAM_PHONE = { cardWidth: 40, cardHeight: 56, birthHeight: 6, exitHeight: 118, railBirth: -18, railExit: 70, turnExit: 22 };
const BlackHole = lazy(() => import("../components/ui/blackhole-hero-section"));
import { PortfolioGallery } from "../components/ui/portfolio-gallery";
const LogosSection = lazy(() => import("../components/ui/logos-section"));


/* Black hole behind the closing CTA: mounted only near the viewport and only on
   capable devices; everyone else keeps the horizon loop. */
function EventHorizon() {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"wait" | "gl" | "video">("wait");
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    const weak = !!nav.connection?.saveData || (nav.hardwareConcurrency || 8) < 4 || (nav.deviceMemory ?? 8) < 4;
    let gl = false;
    try { const c = document.createElement("canvas"); gl = !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { gl = false; }
    setNarrow(window.matchMedia("(max-width: 767px)").matches);
    if (weak || !gl) { setMode("video"); return; }
    // compile the shaders while the browser is idle, well before the section is reached,
    // so the hitch never lands mid-scroll; the renderer itself sleeps while off-screen
    let done = false;
    const go = () => { if (!done) { done = true; setMode("gl"); } };
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const start = () => (ric ? ric(go, { timeout: 4000 }) : window.setTimeout(go, 2500));
    if (document.readyState === "complete") window.setTimeout(start, 1500); else window.addEventListener("load", () => window.setTimeout(start, 1500), { once: true });
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { go(); io.disconnect(); } }, { rootMargin: "150% 0px" });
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
            doppler={0.6} exposure={1.05} glow={narrow ? 0.55 : 0.6}
            focus={narrow ? [0.5, 0.7] : [0.72, 0.5]} distance={narrow ? 22 : 17}
            roll={narrow ? -10 : -18} fov={narrow ? 56 : 40} elevation={narrow ? -6 : -5}
            steps={narrow ? 150 : 190} resolution={narrow ? 0.55 : 0.6} maxDpr={1.25} maxFps={30} maxScenePixels={narrow ? 220_000 : 380_000}
            scrim={narrow ? "top" : "left"} scrimStrength={0.88} vignette={0.3} starBrightness={0.5}
          />
        </Suspense>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   Home: cinematic scenes. One idea per screen. On desktop (≥1100px, motion
   allowed) the hero and services are sticky "stages" whose progress is
   driven by native scroll; elsewhere every scene renders as a static,
   fully visible layout.
   ════════════════════════════════════════════════════════════ */

/* Word swap with a light trail (saas-motion-film signature 7). The fixed
   words never move; the slot word exits up with blur, the next whips in
   from the right, and a blurred light bar flashes behind the slot. Static
   under reduced motion. Screen readers get one stable sentence. */
function WordSwap({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t = 0;
    const start = window.setTimeout(function tick() {
      if (!document.hidden && !document.documentElement.classList.contains("intro-pending")) setI((v) => (v + 1) % words.length);
      t = window.setTimeout(tick, 2800);
    }, 3400);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(t);
    };
  }, [words.length]);
  return (
    <span className="swap">
      <span className="sr-only">{words.join(", ")}</span>
      <span className="swap__slot" aria-hidden="true">
        {words.map((w, k) => (
          <span key={w} className={`swap__w ${k === i ? "is-on" : ""}`}>{w}</span>
        ))}
        <span key={i} className="swap__trail" />
      </span>
    </span>
  );
}

/* Live T+ clock from page load (mission-control telemetry). */
function MissionClock() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const t0 = Date.now();
    const id = window.setInterval(() => setT(Math.floor((Date.now() - t0) / 1000)), 1000);
    return () => window.clearInterval(id);
  }, []);
  const p = (n: number) => String(n).padStart(2, "0");
  return <span>T+ {p(Math.floor(t / 3600))}:{p(Math.floor(t / 60) % 60)}:{p(t % 60)}</span>;
}

/* ── Scene 1 · Hero: the image corridor ─────────────────────── */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const on = () => setPhone(mq.matches);
    on();
    mq.addEventListener("change", on);
    // the corridor stops compositing while it is off-screen
    const el = ref.current;
    const io = el ? new IntersectionObserver(([e]) => el.classList.toggle("is-off", !e.isIntersecting)) : null;
    if (el && io) io.observe(el);
    return () => { mq.removeEventListener("change", on); io?.disconnect(); };
  }, []);

  return (
    <section ref={ref} className="sx" data-tone="dark" aria-labelledby="hero-h">
      <div className="sx__space" aria-hidden="true" />
      <ImageStreamHero
        images={STREAM_IMAGES}
        cards={9}
        speed={phone ? 26 : 32}
        axis={50}
        path={phone ? STREAM_PHONE : undefined}
        className="sx__stream"
        aria-hidden="true"
      />
      <div className="sx__fade" aria-hidden="true" />
      <div className="sx__core" aria-hidden="true">
        <span className="sx__halo" />
        <Logo className="sx__logo" />
      </div>
      <CyberLines side="left" jog={150} blocks={false} className="sx__lines" />

      <div className="container sx__top">
        <p className="sx__eyebrow sx-rise" style={{ ["--d" as string]: 0 }}>
          <span className="sx__dot" aria-hidden="true" /> ARKA · AI Studio · Toronto
        </p>
        <h1 id="hero-h" className="sx__h">
          <span className="sx-rise" style={{ ["--d" as string]: 1 }}>AI, Software &amp;</span>{" "}
          <span className="sx-rise sx__h-2" style={{ ["--d" as string]: 2 }}>Digital Growth.</span>
        </h1>
      </div>

      <div className="container sx__bottom">
        <p className="sx__copy sx-rise" style={{ ["--d" as string]: 3 }}>
          We build <WordSwap words={["AI that works.", "sites that sell.", "growth that lasts."]} />
        </p>
        <div className="sx__ctas sx-rise" style={{ ["--d" as string]: 4 }}>
          <Link to="/contact" className="lg lg--pill lg--solid">Get Started</Link>
          <ShowreelButton className="lg lg--pill" />
        </div>
      </div>

      <div className="sx__telemetry" aria-hidden="true">
        <span>N 43.65° · W 79.38°</span>
        <span className="sx__tick" />
        <span>SYS · ONLINE</span>
      </div>
      <div className="sx__telemetry sx__telemetry--r" aria-hidden="true">
        <span>ARKA–01</span>
        <span className="sx__tick" />
        <MissionClock />
      </div>
      <span className="sx__scroll" aria-hidden="true"><span /></span>
    </section>
  );
}

/* ── Scene 2 · Services (pinned, one service per beat) ───── */
function Services() {
  const scene = useRef<HTMLElement>(null);
  useScene(scene, { mode: "pin", steps: SERVICES.length });
  // keyboard users: focusing a beat scrolls the stage to it
  const focusStep = (k: number) => {
    const el = scene.current;
    if (!el || !el.hasAttribute("data-step")) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((k + 0.5) / SERVICES.length) * total, behavior: "auto" });
  };
  return (
    <section ref={scene} className="scene scene--svc" data-tone="dark" aria-labelledby="svc-h">
      <div className="stage svc-stage">
        <div className="bgfield bgfield--svc" aria-hidden="true">
          <picture>
            <source srcSet="/media/moon-gibbous-1400.avif" type="image/avif" />
            <img src="/media/moon-gibbous-1400.webp" alt="" width={1400} height={1400} loading="eager" fetchPriority="low" decoding="async" />
          </picture>
        </div>
        <div className="scangrid" aria-hidden="true" />
        <CyberLines side="left" n="01" label="Services" />
        <div className="container svc-stage__grid">
          <div className="svc-stage__head">
            <p className="eyebrow">Services</p>
            <h2 id="svc-h" className="h-sec">Four disciplines.<br />One system.</h2>
            <ol className="svc-rail" aria-hidden="true">
              {SERVICES.map((s) => (
                <li key={s.slug}><span className="svc-rail__node" /><span className="svc-rail__n">{s.n}</span></li>
              ))}
              <span className="svc-rail__fill" />
            </ol>
          </div>
          <div className="svc-panel">
          <HudBrackets inset={-12} size={14} className="hide-tablet" />
          <ul className="svc-beats" role="list">
            {SERVICES.map((s, k) => (
              <li key={s.slug} className="svc-beat lg lg--card" data-tilt="" style={{ ["--k" as string]: k }}>
                <span className="svc-beat__icon" aria-hidden="true"><Icon name={s.icon} size={120} /></span>
                <span className="svc-beat__n"><Decode text={`SYS.${s.n} // ${s.short.toUpperCase()}`} /></span>
                <h3 className="svc-beat__t">{s.short}</h3>
                <p className="svc-beat__d">{s.card}</p>
                <Link to={`/services/${s.slug}`} className="svc-beat__link" onFocus={() => focusStep(k)}>
                  Explore {s.short} <Icon name="arrow-r" size={16} />
                </Link>
              </li>
            ))}
          </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Scene 3 · Work (cinematic frame that settles in) ─────── */
function Work() {
  const scene = useRef<HTMLElement>(null);
  useScene(scene, { mode: "enter" });
  return (
    <section ref={scene} className="scene scene--work cy-sec cy-grid" data-tone="light" aria-labelledby="work-h">
      <CyberLines side="left" n="03" label="Featured work" />
      <div className="container">
        <Carousel
          projects={PROJECTS}
          intro={
            <div className="work-head">
              <p className="eyebrow">Featured work</p>
              <h2 id="work-h" className="h-sec">Built to perform.</h2>
            </div>
          }
        />
      </div>
    </section>
  );
}

/* ── Scene 4 · Studio (statement, numerals, cinematic band) ── */
function Studio() {
  const band = useRef<HTMLDivElement>(null);
  useScene(band, { mode: "enter" });
  return (
    <section className="scene scene--studio cy-sec cy-grid" data-tone="light" aria-labelledby="about-h">
      <CyberLines side="right" n="05" label="Studio" />
      <div className="container studio">
        <Reveal className="studio__head">
          <p className="eyebrow">About</p>
          <h2 id="about-h" className="h-display">
            The <span className="anurati">ARKA</span> Studio.
          </h2>
          <p className="studio__p">
            A modern technology company at the intersection of AI, software, design and growth. We turn ideas into
            intelligent products and scalable digital systems.
          </p>
        </Reveal>
      </div>
      <div ref={band} className="band" data-tone="dark">
        <div className="band__frame">
          <PaleImage name="storm-peaks" className="band__img" sizes="100vw" />
        </div>
        <dl className="numerals container">
          {STUDIO_FACTS.map((f, i) => (
            <Reveal key={f.l} className="numerals__item lg lg--card" data-tilt="" delay={i * 80}>
              <dt className="numerals__v">{f.v}</dt>
              <dd className="numerals__l">{f.l}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── Scene 5 · Process (draws as it enters) ──────────────── */
export function ProcessTimeline({ steps = PROCESS }: { steps?: { n?: string; t: string; d: string }[]; tail?: boolean; ruler?: boolean }) {
  return (
    <ol className="timeline">
      {steps.map((p, i) => (
        <li key={p.t} className="timeline__step lg lg--card" data-tilt="" style={{ ["--i" as string]: i }}>
          <SignalNode filled={i === 0} />
          <span className="timeline__n">{p.n ?? `0${i + 1}`}</span>
          <span className="timeline__t">{p.t}</span>
          <span className="timeline__d">{p.d}</span>
        </li>
      ))}
    </ol>
  );
}

function Process() {
  return (
    <section className="scene scene--process cy-sec cy-grid" data-tone="light" aria-labelledby="proc-h">
      <div className="bgfield bgfield--chrome" aria-hidden="true" />
      <CyberLines side="left" n="06" label="Process" />
      <div className="container">
        <Reveal className="process-head">
          <p className="eyebrow">Process</p>
          <h2 id="proc-h" className="h-sec">From idea to growth.</h2>
        </Reveal>
        <Reveal className="process-body">
          <ProcessTimeline />
        </Reveal>
      </div>
    </section>
  );
}

/* ── Scene · Film (the ARKA brand film, playing behind glass) ── */
function Film() {
  const scene = useRef<HTMLElement>(null);
  useScene(scene, { mode: "enter" });
  return (
    <section ref={scene} className="scene scene--film" data-tone="dark" aria-labelledby="film-h">
      <div className="scangrid" aria-hidden="true" />
      <CyberLines side="right" n="02" label="The film" blocks={false} />
      <div className="film__bg" aria-hidden="true">
        <LazyVideo name="film-720" poster="/media/film-poster.webp" className="film__video" />
      </div>
      <Reveal className="container film__card lg lg--card" data-tilt="">
        <HudBrackets inset={-12} size={14} />
        <p className="eyebrow">The film</p>
        <h2 id="film-h" className="h-sec">See ARKA in motion.</h2>
        <p className="film__p">Twelve seconds on how we think about AI, software and growth.</p>
        <ShowreelButton className="lg lg--pill" />
      </Reveal>
    </section>
  );
}

/* ── Scene 6 · Closing CTA ───────────────────────────────── */
function Closing() {
  return (
    <section id="contact" className="scene scene--cta scene--bh" data-tone="dark" aria-labelledby="cta-h">
      <div className="scangrid" aria-hidden="true" />
      <CyberLines side="left" n="07" label="Contact" blocks={false} />
      <EventHorizon />
      <Reveal className="container cta lg lg--card">
        <HudBrackets inset={-14} size={16} />
        <h2 id="cta-h" className="h-display cta__h">
          <span className="cta__l">
            {"Let’s Build".split(" ").map((w, i) => (<span key={w}>{i > 0 && " "}<span className="whip" style={{ ["--w" as string]: i }}>{w}</span></span>))}
          </span>{" "}
          <em className="cta__l">
            {"What’s Next.".split(" ").map((w, i) => (<span key={w}>{i > 0 && " "}<span className="whip" style={{ ["--w" as string]: i + 2 }}>{w}</span></span>))}
          </em>
        </h2>
        <p className="cta__p">From AI systems to full digital growth — tell us what you’re building.</p>
        <Link to="/contact" className="lg lg--pill lg--solid">Get in Touch</Link>
      </Reveal>
    </section>
  );
}


/* ── Portfolio Scene ─────────────────────────────────────── */
function PortfolioScene() {
  const scene = useRef<HTMLElement>(null);
  useScene(scene, { mode: "enter" });
  return (
    <section ref={scene} className="scene scene--portfolio cy-sec" data-tone="dark" aria-labelledby="portfolio-h">
      <CyberLines side="right" n="04" label="Portfolio" />
      <div className="container">
        <Reveal className="portfolio-head">
          <p className="eyebrow">Portfolio</p>
          <h2 id="portfolio-h" className="h-sec">Work that speaks.</h2>
          <p className="lead">Every site we build is a proof of concept — that great design, real performance and clear messaging can sell a business without saying a word.</p>
        </Reveal>
        <Reveal>
          <PortfolioGallery projects={PROJECTS} />
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="home home--v4">
      <Hero />
      <AirlockHero
        id="airlock"
        tone="color"
        videoSrc="/media/airlock-iss-1080.mp4"
        mobileVideoSrc="/media/airlock-iss-540.mp4"
        posterSrc="/media/airlock-iss-poster.jpg"
        eyebrow="ARKA · Mission 01"
        title="THE AIRLOCK OPENS"
        tagline="Step outside the template. We build what’s next — AI, software and growth."
        hud={["EVA · LOW EARTH ORBIT", "SYS.02 · ARKA/AIRLOCK"]}
      />
      <Services />
      <Film />
      <Work />
      <PortfolioScene />
      <Suspense fallback={null}><LogosSection /></Suspense>
      <Studio />
      <Process />
      <AirlockHero
        id="orbit"
        videoSrc="/media/lunar-scrub-1080.mp4"
        mobileVideoSrc="/media/lunar-scrub-540.mp4"
        posterSrc="/media/lunar-scrub-poster.jpg"
        eyebrow="ARKA · Orbit"
        title="SYSTEMS ONLINE"
        tagline="Engineered for what’s next — in orbit around your business."
        length={2.4}
      />
      <Closing />
    </div>
  );
}
