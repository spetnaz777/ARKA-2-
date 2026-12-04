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
import { Spine } from "../components/cyber";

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
import PixelFlowField from "../components/ui/pixel-flow-field";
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
            steps={narrow ? 150 : 190} resolution={narrow ? 0.5 : 0.55} maxDpr={1.25} maxFps={30} maxScenePixels={narrow ? 200_000 : 300_000}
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

/* ── Scene 1 · Hero: the image corridor ─────────────────────
   Minimal frame (three variants, ?frame=a|b|c for review), plain logo at
   the vanishing point, thin wide-tracked title. Scrolling flies the camera
   into the corridor (--hp); the corridor drifts with the pointer (--mx/--my). */
const FRAMES = ["a", "b", "c"] as const;
/* ── Hero · Eclipse ──────────────────────────────────────────
   A planet's night side fills the lower screen; on load it rises, its
   atmosphere catches the light and a sun breaks over the horizon.
   Scroll lifts the camera over the horizon; the pointer drifts the sky. */
/* where the subject sits across each scrub clip (progress, x) — measured from the frames */
const AIRLOCK_TRACK: [number, number][] = [[0, 0.5], [0.35, 0.48], [0.5, 0.52], [0.62, 0.6], [0.78, 0.66], [1, 0.68]];
const MOON_TRACK: [number, number][] = [[0, 0.5], [0.45, 0.5], [0.65, 0.55], [0.85, 0.62], [1, 0.63]];

const PIXEL_COLORS = ["rgba(255,255,255,0.32)", "#9fb3e0", "#ffffff"];

function Hero() {
  const ref = useRef<HTMLElement>(null);
  // the word forms once the brand face has loaded and the entry gate is gone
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
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const hp = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight || 1)));
        el.style.setProperty("--hp", hp.toFixed(4));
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
    <section ref={ref} className="ec" data-tone="dark" aria-labelledby="hero-h">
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

      <div className="container ec__copy">
        <p className="ec__eyebrow ec-in" style={{ ["--d" as string]: 0 }}>ARKA · AI Consulting · Toronto</p>
        <h1 id="hero-h" className="ec__h">
          <span className="ec-in" style={{ ["--d" as string]: 1 }}>AI consulting for</span>{" "}
          <span className="ec-in ec__h-2" style={{ ["--d" as string]: 2 }}>what comes next.</span>
        </h1>
        <p className="ec__lede ec-in" style={{ ["--d" as string]: 3 }}>
          We help businesses <WordSwap words={["adopt AI that works.", "automate the busywork.", "build what comes next."]} />
        </p>
        <div className="ec__ctas ec-in" style={{ ["--d" as string]: 4 }}>
          <Link to="/contact" className="lg lg--pill lg--solid">Book a strategy call</Link>
          <ShowreelButton className="lg lg--pill" />
        </div>
      </div>

      <span className="ec__readout ec__readout--l ec-in" style={{ ["--d" as string]: 7 }} aria-hidden="true">N 43.65° · W 79.38°</span>
      <span className="ec__readout ec__readout--r ec-in" style={{ ["--d" as string]: 7 }} aria-hidden="true"><MissionClock /></span>
    </section>
  );
}

/* previous corridor hero, kept for reference (not rendered) */
export function HeroCorridor() {
  const ref = useRef<HTMLElement>(null);
  const [phone, setPhone] = useState(false);
  const [frame, setFrame] = useState<(typeof FRAMES)[number]>("a");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("frame");
    if (q && (FRAMES as readonly string[]).includes(q)) setFrame(q as (typeof FRAMES)[number]);
    const mq = window.matchMedia("(max-width: 767px)");
    const on = () => setPhone(mq.matches);
    on();
    mq.addEventListener("change", on);
    const el = ref.current;
    if (!el) return () => mq.removeEventListener("change", on);
    // the corridor stops compositing while it is off-screen
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-off", !e.isIntersecting));
    io.observe(el);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let idle = 0;
    const onScroll = () => {
      el.classList.add("is-scrolling");
      window.clearTimeout(idle);
      idle = window.setTimeout(() => el.classList.remove("is-scrolling"), 160);
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const hp = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight || 1)));
        el.style.setProperty("--hp", hp.toFixed(4));
      });
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      el.style.setProperty("--mx", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      el.style.setProperty("--my", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
    };
    if (!still) {
      window.addEventListener("scroll", onScroll, { passive: true });
      el.addEventListener("pointermove", onMove);
      onScroll();
    }
    return () => {
      mq.removeEventListener("change", on);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
    };
  }, []);

  return (
    <section ref={ref} className="sx" data-tone="dark" data-frame={frame} aria-labelledby="hero-h">
      <div className="sx__space" aria-hidden="true" />
      <div className="sx__cam" aria-hidden="true">
        <ImageStreamHero
          images={STREAM_IMAGES}
          cards={9}
          speed={phone ? 26 : 32}
          axis={50}
          path={phone ? STREAM_PHONE : undefined}
          className="sx__stream"
        />
      </div>
      <div className="sx__fade" aria-hidden="true" />
      <div className="sx__core" aria-hidden="true">
        <span className="sx__flare" />
        <Logo className="sx__logo" />
      </div>
      <span className="sx__scan" aria-hidden="true" />

      {/* the frame: a thin border around the stage */}
      <div className="sxf" aria-hidden="true">
        <span className="sxf__edge sxf__edge--t" />
        <span className="sxf__edge sxf__edge--b" />
        <span className="sxf__edge sxf__edge--l" />
        <span className="sxf__edge sxf__edge--r" />
        <span className="sxf__c sxf__c--tl" />
        <span className="sxf__c sxf__c--tr" />
        <span className="sxf__c sxf__c--bl" />
        <span className="sxf__c sxf__c--br" />
        <span className="sxf__tick sxf__tick--l" />
        <span className="sxf__tick sxf__tick--r" />
        <span className="sxf__tag sxf__tag--tl">ARKA / 01</span>
        <span className="sxf__tag sxf__tag--tr">N 43.65° · W 79.38°</span>
        <span className="sxf__tag sxf__tag--bl">SYS · ONLINE</span>
        <span className="sxf__tag sxf__tag--br"><MissionClock /></span>
      </div>

      <div className="container sx__top">
        <p className="sx__eyebrow sx-rise" style={{ ["--d" as string]: 0 }}>ARKA · Toronto</p>
        <h1 id="hero-h" className="sx__h">
          <span className="sx-rise" style={{ ["--d" as string]: 1 }}>AI Consulting</span>{" "}
          <span className="sx-rise sx__h-2" style={{ ["--d" as string]: 2 }}>For What Comes Next</span>
        </h1>
      </div>

      <div className="container sx__bottom">
        <p className="sx__copy sx-rise" style={{ ["--d" as string]: 3 }}>
          We help businesses <WordSwap words={["adopt AI that works.", "automate the busywork.", "build what comes next."]} />
        </p>
        <div className="sx__ctas sx-rise" style={{ ["--d" as string]: 4 }}>
          <Link to="/contact" className="lg lg--pill lg--solid">Get Started</Link>
          <ShowreelButton className="lg lg--pill" />
        </div>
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
    <section ref={scene} className="scene scene--svc cy-sec" data-tone="dark" aria-labelledby="svc-h">
      <Spine />
      <div className="stage svc-stage">
        <div className="bgfield bgfield--svc" aria-hidden="true">
          <picture>
            <source srcSet="/media/moon-gibbous-1400.avif" type="image/avif" />
            <img src="/media/moon-gibbous-1400.webp" alt="" width={1400} height={1400} loading="eager" fetchPriority="low" decoding="async" />
          </picture>
        </div>
        <div className="scangrid" aria-hidden="true" />
        <div className="container svc-stage__grid">
          <div className="svc-stage__head">
            <p className="eyebrow spine-at">Services</p>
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
                <Link to={`/services/${s.slug}`} className="svc-beat__link lg lg--pill" onFocus={() => focusStep(k)}>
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
    <section ref={scene} className="scene scene--work cy-sec" data-tone="light" aria-labelledby="work-h">
      <Spine />
      <div className="container">
        <Carousel
          projects={PROJECTS}
          intro={
            <div className="work-head">
              <p className="eyebrow spine-at">Featured work</p>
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
    <section className="scene scene--studio cy-sec" data-tone="light" aria-labelledby="about-h">
      <Spine />
      <div className="container studio">
        <Reveal className="studio__head">
          <p className="eyebrow spine-at">About</p>
          <h2 id="about-h" className="h-display">
            The <span className="anurati">ARKA</span> Studio.
          </h2>
          <p className="studio__p">
            An AI consulting company. We help businesses find where AI pays off, then build it — along with the
            software, sites and growth systems it runs on.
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
    <section className="scene scene--process cy-sec" data-tone="light" aria-labelledby="proc-h">
      <div className="bgfield bgfield--chrome" aria-hidden="true" />
      <Spine />
      <div className="container">
        <Reveal className="process-head">
          <p className="eyebrow spine-at">Process</p>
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
    <section ref={scene} className="scene scene--film cy-sec" data-tone="dark" aria-labelledby="film-h">
      <div className="scangrid" aria-hidden="true" />
      <Spine />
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
    <section id="contact" className="scene scene--cta scene--bh cy-sec" data-tone="dark" aria-labelledby="cta-h">
      <div className="scangrid" aria-hidden="true" />
      <Spine />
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
        <p className="cta__p">Tell us where AI could take your business. We’ll map it with you on a free strategy call.</p>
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
      <Spine />
      <div className="container">
        <Reveal className="portfolio-head">
          <p className="eyebrow spine-at">Portfolio</p>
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
        mobileVideoSrc="/media/airlock-iss-540m.mp4"
        track={AIRLOCK_TRACK}
        posterSrc="/media/airlock-iss-poster.jpg"
        eyebrow="ARKA · Mission 01"
        title="THE AIRLOCK OPENS"
        tagline="Step outside the template. We help you put AI to work — strategy first, then the systems to run it."
        hud={["EVA · LOW EARTH ORBIT", "SYS.02 · ARKA/AIRLOCK"]}
      />
      <Services />
      <Film />
      <PortfolioScene />
      <Work />
      <Suspense fallback={null}><LogosSection /></Suspense>
      <Studio />
      <Process />
      <AirlockHero
        id="orbit"
        videoSrc="/media/lunar-scrub-1080.mp4"
        mobileVideoSrc="/media/lunar-scrub-540.mp4"
        track={MOON_TRACK}
        posterSrc="/media/lunar-scrub-poster.jpg"
        eyebrow="ARKA · Orbit"
        title="SYSTEMS ONLINE"
        tagline="AI, engineered around your business — and built to keep it in orbit."
        length={2.4}
      />
      <Closing />
    </div>
  );
}
