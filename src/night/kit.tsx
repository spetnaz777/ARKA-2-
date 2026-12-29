/* Shared parts for every page (Dec 2026 "night" redesign): one glass, one
   type system, one set of scroll motions. Styles and motion: night.css.
   Pages open on their own sharp fog-forest photo (public/media/night). */
import React, { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { CONTACT_URL, EMAIL, PHONE, PHONE_HREF } from "../home/content";
import { useRouter } from "../lib/router";
import { forestNo } from "../hx/forest";
import { Drawing, type SceneName } from "./Drawing";
import { Glass, useLenses } from "./glass";
import { Capsule, Console, EdgePlate, NamePlate } from "./Metal";
import { photoVars } from "./photo";
import { Wire, WireEnd } from "./Wire";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mouse = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
export const ESTIMATE_URL = "/contact#estimate";
export const CTA = "Book a free strategy call";

/* ── Motion hooks ───────────────────────────────────────── */
/** Blocks lift in as they arrive. Without script everything is simply visible. */
function useReveal(key: string) {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || calm()) return;
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".n :is(.n-rise, .n-words, .n-stag)"));
    els.forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add("is-in"); });
    root.classList.add("n-js");
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.01 });
    els.forEach((el) => { if (!el.classList.contains("is-in")) io.observe(el); });
    return () => { io.disconnect(); root.classList.remove("n-js"); };
  }, [key]);
}

/** The wiring only moves in the sections on screen. */
function useSeen(key: string) {
  useEffect(() => {
    const els = document.querySelectorAll("[data-sec]");
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("is-seen", e.isIntersecting)));
    els.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [key]);
}

/** With a mouse, light follows the pointer across the glass it is on. */
function usePointerLight() {
  useEffect(() => {
    // a finger has no hover: the light lands where you press, and iPhone Safari only shows
    // pressed states on pages that listen for touches
    const press = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      const g = (e.target as Element).closest?.<HTMLElement>("a.gx, button.gx, .lq, .gx-flat");
      if (!g) return;
      const r = g.getBoundingClientRect();
      g.style.setProperty("--mx", `${e.clientX - r.left}px`);
      g.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const touch = () => {};
    document.addEventListener("touchstart", touch, { passive: true });
    document.addEventListener("pointerdown", press, { passive: true });
    const off = () => { document.removeEventListener("touchstart", touch); document.removeEventListener("pointerdown", press); };
    if (!mouse() || calm()) return off;
    let raf = 0;
    let ev: PointerEvent | null = null;
    const move = (e: PointerEvent) => {
      ev = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const g = (ev!.target as Element).closest?.<HTMLElement>(".gx, .lq, .gl");
        if (!g) return;
        const r = g.getBoundingClientRect();
        g.style.setProperty("--mx", `${ev!.clientX - r.left}px`);
        g.style.setProperty("--my", `${ev!.clientY - r.top}px`);
      });
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => { off(); document.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
}

/** Loads each photo band shortly before it is reached. */
function useNear(key: string) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".n-photo[data-lazy], .fw__bg[data-lazy], .hw[data-lazy], .cap__lens[data-lazy]");
    const show = (n: Element) => n.removeAttribute("data-lazy");
    if (!("IntersectionObserver" in window)) { els.forEach(show); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }), { rootMargin: "900px 0px" });
    els.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [key]);
}

/* ── Small parts ────────────────────────────────────────── */
export function Words({ text }: { text: string }) {
  return <>{text.split(" ").map((w, i) => <React.Fragment key={i}>{i > 0 && " "}<span className="n-w"><span style={{ ["--i" as string]: i }}>{w}</span></span></React.Fragment>)}</>;
}
export function Go() {
  return <svg className="n-go" aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>;
}
export function Tick() {
  return <svg className="n-tick" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10.5" pathLength={1} /><path d="M7.5 12.4l3 3 6-6.600" pathLength={1} /></svg>;
}
function PhoneIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>;
}

export function Actions({ children }: { children?: React.ReactNode }) {
  return (
    <div className="n-actions">
      <a className="n-solid n-btn" href={CONTACT_URL}>{CTA}</a>
      {children ?? <Glass as="a" className="n-btn" href={ESTIMATE_URL}>Get an estimate</Glass>}
    </div>
  );
}

/** A page's own fog-forest photo. Each id has a fixed photo; the home page's are named here. */
const HOME: Record<string, number> = { "home:build": 40, "home:unit": 49, "home:fog": 38, "home:faq": 67, "home:mist": 51 };
/** `mirror` continues the page's opening photo below it, like still water under the trees. */
export function Fog({ id, lazy = true, mirror }: { id: string; lazy?: boolean; mirror?: boolean }) {
  return (
    <div className={`n-photo${mirror ? " n-photo--water" : ""}`} aria-hidden="true" data-lazy={lazy || undefined} style={photoVars(HOME[id] ?? forestNo(id))}>
      <span className="n-photo__img" />
    </div>
  );
}

export function Sky() {
  return (
    <div className="n-sky" aria-hidden="true">
      {[[6, 15], [14, 34], [23, 11], [31, 26], [42, 8], [55, 19], [64, 7], [72, 29], [81, 13], [89, 24], [95, 9], [37, 41], [68, 44], [10, 52], [91, 47]].map(([x, y], i) => <i key={i} style={{ left: `${x}%`, top: `${y}%`, ["--n" as string]: i }} />)}
    </div>
  );
}
/* The class name is used by the entry gate (src/gate/gate.html), which lands
   its own moon exactly on this one. */
export function Moon() {
  return <div aria-hidden="true" className="moon"><span className="moon__img" /></div>;
}

/* ── Sections ───────────────────────────────────────────── */
export type Crumb = [string, string];
export function Hero({ title, intro, crumbs, photo, cta = true, note }: { title: [string, string?]; intro?: string; crumbs?: Crumb[]; photo?: string; cta?: boolean; note?: string }) {
  const long = (title[0] + (title[1] ?? "")).length > 44;
  return (
    <section className={`n-hero ${photo ? "n-dark n-hero--photo" : "hh n-dark n-hero--moon"}`} data-sec="" aria-labelledby="page-h">
      <div className="n-bg" data-scene="">{photo ? <Fog id={photo} lazy={false} /> : <><Sky /><Moon /></>}<Wire top jog={[34, 80]} /></div>
      <div className="n-wrap n-hero__copy">
        {crumbs && (
          <nav className="n-crumbs" aria-label="Breadcrumb">
            {crumbs.map(([l, h], i) => <React.Fragment key={h}>{i > 0 && <i aria-hidden="true">/</i>}{i === crumbs.length - 1 ? <span aria-current="page">{l}</span> : <a href={h}>{l}</a>}</React.Fragment>)}
          </nav>
        )}
        <h1 id="page-h" className={long ? "is-long" : ""}>{title[0]}{title[1] && <> <span>{title[1]}</span></>}</h1>
        {intro && <p className="n-lede">{intro}</p>}
        {note && <p className="n-note">{note}</p>}
        {cta && <Actions />}
      </div>
    </section>
  );
}

/** The page holds still while a sentence comes forward and its drawing is drawn. */
export function Stage({ text, scene, as = "p" }: { text: string; scene: SceneName; as?: "p" | "h2" }) {
  const T = as;
  const words = text.split(" ");
  return (
    <section className="n-stage n-words" data-sec="" aria-label={as === "p" ? "In short" : undefined}>
      <div className="n-bg" data-scene=""><Wire jog={[24, 70]} /></div>
      <div className="n-stage__in">
        <T className={`n-wrap n-stage__t${text.length > 95 ? " is-long" : ""}`}>{words.map((w, i) => <React.Fragment key={i}>{i > 0 && " "}<span className="n-lit" style={{ ["--d" as string]: Math.round(4 + (i / words.length) * 58) }}>{w}</span></React.Fragment>)}</T>
        <Drawing scene={scene} />
      </div>
    </section>
  );
}

const idOf = (t: string) => `${t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40)}-h`;

export function Head({ title, lede, id }: { title: string; lede?: React.ReactNode; id?: string }) {
  return (
    <div className="n-head">
      <span className="n-tr" aria-hidden="true"><b /><svg width="18" height="18"><path d="M0 .5 L17 17.5" /></svg><b /><i /></span>
      <h2 id={id ?? idOf(title)} className="n-words"><Words text={title} /></h2>
      {lede && <p className="n-lede n-rise">{lede}</p>}
    </div>
  );
}

/** A section. `aside` adds a machined part: the console or the capsule under a split heading, or a plate at the edge. `fog` puts it over its own photograph; `split` sets the heading beside the content. */
export function Band({ title, lede, id, fog, mirror, split, cross, aside, children, className = "" }: { aside?: "console" | "capsule" | "plate"; title: string; lede?: React.ReactNode; id?: string; fog?: string; mirror?: string; split?: boolean; cross?: number; children: React.ReactNode; className?: string }) {
  const hid = idOf(title);
  const n = title.length; // varies where the wiring steps, so no two sections match
  return (
    <section data-sec="" className={`n-band${fog || mirror ? " n-dark n-band--fog" : ""}${mirror ? " n-band--water" : ""}${split ? " n-band--split" : ""}${aside === "plate" ? " n-band--plate" : ""} ${className}`} aria-labelledby={hid}>
      {id && <span id={id} className="n-anchor" />}
      <div className="n-bg" data-scene="">{(fog || mirror) && <Fog id={(fog || mirror)!} mirror={!!mirror} />}<Wire jog={[14 + (n * 7) % 24, 56 + (n * 11) % 26]} cross={cross} />{aside === "plate" && <EdgePlate />}</div>
      <div className="n-wrap n-band__in">
        {aside === "console" || aside === "capsule"
          ? <div className="n-side"><Head title={title} lede={lede} id={hid} />{aside === "console" ? <Console /> : <Capsule photo={HOME[fog ?? ""] ?? forestNo(fog ?? mirror ?? hid)} />}</div>
          : <Head title={title} lede={lede} id={hid} />}
        <div className="n-band__body">{children}</div>
      </div>
    </section>
  );
}

export type Item = { t: string; d?: string; href?: string; gets?: string[]; scene?: SceneName };

/** Cards. On phones, three or more become a row you swipe, with a wire below that keeps your place. */
export function Cards({ items, label }: { items: Item[]; label: string }) {
  const row = useRef<HTMLUListElement>(null);
  const dot = useRef<HTMLElement>(null);
  const deck = items.length > 2;
  useEffect(() => {
    const el = row.current;
    if (!deck || !el) return;
    let raf = 0;
    const draw = () => {
      raf = 0;
      const d = dot.current, room = el.scrollWidth - el.clientWidth;
      if (d && room > 4) d.style.transform = `translate3d(${(Math.min(1, Math.max(0, el.scrollLeft / room)) * (d.parentElement!.offsetWidth - 9)).toFixed(1)}px,0,0)`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(draw); };
    el.addEventListener("scroll", on, { passive: true });
    return () => { el.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [deck]);
  return (
    <>
    <ul ref={row} className={`n-cards n-stag${deck ? " n-deck" : ""}`} data-deck={deck ? "" : undefined} aria-label={label}>
      {items.map((it, i) => {
        const inner = <>{it.scene ? <Drawing scene={it.scene} /> : <Tick />}<h3>{it.t}</h3>{it.d && <p>{it.d}</p>}{it.href && <span className="n-more">Read more<Go /></span>}</>;
        return <li key={it.t + i} style={{ ["--n" as string]: i % 2 }}>{it.href ? <Glass as="a" className="n-card" href={it.href}>{inner}</Glass> : <Glass className="n-card">{inner}</Glass>}</li>;
      })}
    </ul>
    {deck && <div className="n-dl" aria-hidden="true">{items.map((it, i) => <i key={it.t + i} />)}<b ref={dot} /></div>}
    </>
  );
}

/** Plain facts, set as large type. */
export function Points({ items, fog }: { items: Item[]; fog?: boolean }) {
  const list = (
    <ul className="n-points n-stag">
      {items.map((it) => <li key={it.t}>{it.href ? <h3><a href={it.href}>{it.t}<Go /></a></h3> : <h3>{it.t}</h3>}{it.d && <p>{it.d}</p>}</li>)}
    </ul>
  );
  return fog ? <Glass className="n-panel">{list}</Glass> : list;
}

export function Checks({ items }: { items: string[] }) {
  return <ul className="n-checks n-stag">{items.map((b) => <li key={b}><Tick />{b}</li>)}</ul>;
}

export function Path({ steps, glass }: { steps: { t: string; d: string; href?: string }[]; glass?: boolean }) {
  const list = (
    <ol className="n-path">
      {steps.map((s) => <li key={s.t}><Tick /><h3>{s.href ? <a href={s.href}>{s.t}<Go /></a> : s.t}</h3><p>{s.d}</p></li>)}
    </ol>
  );
  return glass ? <Glass className="n-panel">{list}</Glass> : list;
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Glass className="n-faq">
      {items.map((f) => <details key={f.q}><summary><span>{f.q}</span><i aria-hidden="true" /></summary><p>{f.a}</p></details>)}
    </Glass>
  );
}

export type Row = { name: string; sub?: string; href: string; external?: boolean; pic?: string };
export function Rows({ items }: { items: Row[] }) {
  return (
    <ul className="n-rows n-stag">
      {items.map((r) => (
        <li key={r.href}>
          <a href={r.href} {...(r.external ? { target: "_blank", rel: "noopener" } : {})}>
            {r.pic && <img src={`/media/sites/${r.pic}-desktop-960.webp`} alt="" width={960} height={600} loading="lazy" decoding="async" />}
            <span><b>{r.name}</b>{r.sub && <small>{r.sub}</small>}</span><Go />
          </a>
        </li>
      ))}
    </ul>
  );
}
export function Chips({ items }: { items: { name: string; href: string }[] }) {
  return <ul className={`n-chips n-stag${items.length > 8 ? " is-many" : ""}`} tabIndex={items.length > 8 ? 0 : undefined} aria-label="Guides">{items.map((c) => <li key={c.href}><a className="gl" href={c.href}>{c.name}</a></li>)}</ul>;
}
export function Text({ children, glass }: { children: React.ReactNode; glass?: boolean }) {
  return glass ? <Glass className="n-panel"><div className="n-text">{children}</div></Glass> : <div className="n-text">{children}</div>;
}

export function Close({ title = "Let’s build your AI advantage.", sub = "Every project is scoped and quoted after a free strategy call.", children }: { title?: string; sub?: string; children?: React.ReactNode }) {
  return (
    <section className="n-close n-dark" data-sec="" aria-labelledby="cta-h">
      <div className="n-bg" data-scene=""><Sky /><span className="n-close__moon" /><Wire jog={[20, 62]} cross={82} /></div>
      <div className="n-wrap">
        <h2 id="cta-h" className="n-words"><Words text={title} /></h2>
        <p className="n-lede n-rise">{sub}</p>
        <div className="n-rise"><Actions>{children}</Actions></div>
      </div>
    </section>
  );
}

/* ── Header, menu, phone bar, footer ────────────────────── */
const LINKS = [["Services", "/services"], ["Work", "/work"], ["Process", "/process"], ["Questions", "/faq"], ["About", "/about"]] as const;

function Header() {
  const { path } = useRouter();
  const [open, setOpen] = useState(false);
  const [past, setPast] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const sentinel = useRef<HTMLSpanElement>(null);
  const cur = (h: string) => (path === h || path.startsWith(h + "/") ? ("page" as const) : undefined);

  useEffect(() => {
    if (!sentinel.current || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting));
    io.observe(sentinel.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = document.documentElement.style.overflow = "hidden";
    const main = document.querySelector<HTMLElement>("main");
    if (main) main.inert = true;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("keydown", key);
    // turning a tablet sideways brings the full header back: never leave the page locked behind it
    const wide = window.matchMedia("(min-width: 1040px)");
    const shut = () => { if (wide.matches) setOpen(false); };
    wide.addEventListener("change", shut);
    return () => { wide.removeEventListener("change", shut); document.body.style.overflow = prev; document.documentElement.style.overflow = ""; if (main) main.inert = false; document.removeEventListener("keydown", key); };
  }, [open]);

  // on phones the header leaves while you read down and returns the moment you scroll up
  const [away, setAway] = useState(false);
  useEffect(() => {
    let last = window.scrollY, turn = last, down = false;
    const on = () => {
      const y = Math.max(0, window.scrollY);
      if (y === last || window.innerWidth > 1023) return;
      if (y > last !== down) { down = y > last; turn = last; }
      if (y < 160) setAway(false);
      else if (down && y - turn > 48) setAway(true);
      else if (!down && turn - y > 14) setAway(false);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [path]);
  // coming back with the back swipe should never land on an open menu
  useEffect(() => {
    const shut = () => setOpen(false);
    shut();
    window.addEventListener("pagehide", shut);
    return () => window.removeEventListener("pagehide", shut);
  }, [path]);
  // the bottom bar steps aside while you are filling in the estimator it links to
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    setBusy(false);
    const est = document.getElementById("estimate");
    if (!est || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setBusy(e.isIntersecting), { rootMargin: "-45% 0px -45% 0px" });
    io.observe(est);
    return () => io.disconnect();
  }, [path]);

  const contact = path === "/contact";
  return (
    <>
      <span ref={sentinel} className="n-sentinel" aria-hidden="true" />
      <header className="lq n-top" data-refract="" data-past={past || undefined} data-away={(away && !open) || undefined} data-open={open || undefined}>
        <a className="n-mark" href="/" aria-label="ARKA home">ARKA</a>
        <nav className="n-nav" aria-label="Primary">
          {LINKS.map(([l, h]) => <a key={h} href={h} aria-current={cur(h)}>{l}</a>)}
        </nav>
        <div className="n-top__end">
          <ThemeToggle />
          <a className="n-solid n-btn n-btn--sm n-desk" href={CONTACT_URL}>Book a call</a>
          <button ref={btn} type="button" className="n-burger" aria-expanded={open} aria-controls="n-menu" onClick={() => setOpen((o) => !o)}><i aria-hidden="true" />{open ? "Close" : "Menu"}</button>
        </div>
      </header>
      <nav id="n-menu" ref={panel} className="n-menu n-dark" data-open={open || undefined} aria-label="Menu" inert={!open} onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
        <ul>{[["Home", "/"], ...LINKS, ["Journal", "/blog"]].map(([l, h], i) => <li key={h} style={{ ["--i" as string]: i }}><a href={h} aria-current={h === "/" ? (path === "/" ? "page" : undefined) : cur(h)}>{l}</a></li>)}</ul>
        <Actions />
      </nav>
      {!contact && (
        <div className="lq n-bar" data-refract="" data-show={(past && !open && !busy) || undefined}>
          <a className="n-bar__call" href={PHONE_HREF}><PhoneIcon />Call</a>
          <a className="n-solid n-bar__go" href={ESTIMATE_URL}>Get an estimate</a>
        </div>
      )}
    </>
  );
}

const FOOT: [string, [string, string][]][] = [
  ["Services", [["AI consulting", "/services/ai-solutions"], ["Web and software", "/services/web-development"], ["Digital marketing", "/services/digital-marketing"], ["Technology consulting", "/services/technology-consulting"], ["All services", "/services"]]],
  ["Popular", [["AI consulting Toronto", "/ai-consulting-toronto"], ["AI automation Toronto", "/ai-automation-toronto"], ["AI receptionist", "/ai-receptionist-toronto"], ["AI chatbots", "/ai-chatbot-development-toronto"], ["Web design Toronto", "/web-design-toronto"], ["Local SEO Toronto", "/local-seo-toronto"], ["Website redesign", "/website-redesign-toronto"], ["n8n & Make automation", "/n8n-make-automation-agency"]]],
  ["ARKA", [["Work", "/work"], ["Process", "/process"], ["Questions", "/faq"], ["About", "/about"], ["Journal", "/blog"], ["Contact", "/contact"]]],
];
function Footer() {
  return (
    <footer className="n-foot n-dark">
      <WireEnd />
      <div className="n-wrap">
        <div className="n-foot__lead">
          <a className="n-mark" href="/" aria-label="ARKA home">ARKA</a>
          <p>AI Consulting &amp; Automation in Toronto, working worldwide.</p>
          <a href={PHONE_HREF}>{PHONE}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <NamePlate />
        </div>
        <div className="n-foot__cols">
          {FOOT.map(([t, ls]) => <nav key={t} aria-label={t}><h2>{t}</h2><ul>{ls.map(([l, h]) => <li key={h}><a href={h}>{l}</a></li>)}</ul></nav>)}
        </div>
        <p className="n-foot__legal"><span>© 2026 ARKA</span><a href="/privacy">Privacy</a><a href="/terms">Terms</a></p>
      </div>
    </footer>
  );
}

export function Page({ children }: { children: React.ReactNode }) {
  const { path } = useRouter();
  useReveal(path);
  usePointerLight();
  useNear(path);
  useLenses(path);
  useSeen(path);
  return (
    <div className="n">
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
