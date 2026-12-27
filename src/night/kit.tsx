/* Shared parts for every page (Dec 2026 "night" redesign): one glass, one
   type system, one set of scroll motions. Styles and motion: night.css.
   Pages open on their own sharp fog-forest photo (public/media/night). */
import React, { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { CONTACT_URL, EMAIL, PHONE, PHONE_HREF } from "../home/content";
import { useRouter } from "../lib/router";
import { forestNo } from "../hx/forest";
import { Drawing, type SceneName } from "./Drawing";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mouse = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
export const CTA = "Book a free strategy call";

/* ── Motion hooks ───────────────────────────────────────── */
/** Blocks lift in as they arrive. Without script everything is simply visible. */
function useReveal(key: string) {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || calm()) return;
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".n :is(.n-rise, .n-words, .n-stag, .n-rail)"));
    els.forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add("is-in"); });
    root.classList.add("n-js");
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.01 });
    els.forEach((el) => { if (!el.classList.contains("is-in")) io.observe(el); });
    return () => { io.disconnect(); root.classList.remove("n-js"); };
  }, [key]);
}

/** With a mouse, light follows the pointer across the glass it is on. */
function usePointerLight() {
  useEffect(() => {
    if (!mouse() || calm()) return;
    let raf = 0;
    let ev: PointerEvent | null = null;
    const move = (e: PointerEvent) => {
      ev = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const g = (ev!.target as Element).closest?.<HTMLElement>(".gl, .lq");
        if (!g) return;
        const r = g.getBoundingClientRect();
        g.style.setProperty("--mx", `${ev!.clientX - r.left}px`);
        g.style.setProperty("--my", `${ev!.clientY - r.top}px`);
      });
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => { document.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
}

/** Loads each photo band shortly before it is reached. */
function useNear(key: string) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".n-photo[data-lazy]");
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
      <a className="lq lq-moon n-btn" href={CONTACT_URL}>{CTA}</a>
      {children ?? <a className="lq n-btn" href={PHONE_HREF}><PhoneIcon />{PHONE}</a>}
    </div>
  );
}

const photoVars = (n: number) => {
  const b = `/media/night/f${String(n).padStart(2, "0")}`;
  return { "--tall": `url("${b}-tall.avif")`, "--mid": `image-set(url("${b}-1440.avif") type("image/avif"), url("${b}-1440.webp") type("image/webp"))`, "--big": `image-set(url("${b}-2560.avif") type("image/avif"), url("${b}-1440.webp") type("image/webp"))` } as React.CSSProperties;
};
/** A page's own fog-forest photo. Each id has a fixed photo, used nowhere else. */
export function Fog({ id, lazy = true }: { id: string; lazy?: boolean }) {
  return (
    <div className="n-photo" aria-hidden="true" data-lazy={lazy || undefined} style={photoVars(forestNo(id))}>
      <span className="n-photo__img" /><span className="n-photo__mist" />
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
    <section className={`n-hero ${photo ? "n-dark n-hero--photo" : "hh n-dark n-hero--moon"}`} aria-labelledby="page-h">
      {photo ? <Fog id={photo} lazy={false} /> : <><Sky /><Moon /></>}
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
    <section className="n-stage n-words" aria-label={as === "p" ? "In short" : undefined}>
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
      <h2 id={id ?? idOf(title)} className="n-words"><Words text={title} /></h2>
      {lede && <p className="n-lede n-rise">{lede}</p>}
    </div>
  );
}

/** A section. `fog` puts it over its own photograph; `split` sets the heading beside the content. */
export function Band({ title, lede, id, fog, split, children, className = "" }: { title: string; lede?: React.ReactNode; id?: string; fog?: string; split?: boolean; children: React.ReactNode; className?: string }) {
  const hid = idOf(title);
  return (
    <section className={`n-band${fog ? " n-dark n-band--fog" : ""}${split ? " n-band--split" : ""} ${className}`} aria-labelledby={hid}>
      {id && <span id={id} className="n-anchor" />}
      {fog && <Fog id={fog} />}
      <div className="n-wrap n-band__in">
        <Head title={title} lede={lede} id={hid} />
        <div className="n-band__body">{children}</div>
      </div>
    </section>
  );
}

export type Item = { t: string; d?: string; href?: string; gets?: string[]; scene?: SceneName };

/** A row you swipe, with native scrolling. Arrows appear where there is a mouse. */
export function Rail({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  const row = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState<"start" | "end" | "both" | "">("start");
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const read = () => {
      const s = el.scrollLeft < 8, e = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
      setEdge(s && e ? "both" : s ? "start" : e ? "end" : "");
    };
    read();
    let raf = 0;
    const on = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; read(); }); };
    el.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { el.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  const move = (d: number) => {
    const el = row.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (el && first) el.scrollBy({ left: d * (first.offsetWidth + 14), behavior: calm() ? "auto" : "smooth" });
  };
  return (
    <div className={`n-rail ${className}`} data-edge={edge}>
      <ul ref={row} tabIndex={0} aria-label={label}>{children}</ul>
      <div className="n-wrap n-rail__nav">
        {([[-1, "Previous", "start", "M15 5l-7 7 7 7"], [1, "Next", "end", "M9 5l7 7-7 7"]] as const).map(([d, l, e, p]) => (
          <button key={l} type="button" className="gl" aria-label={`${l}, ${label}`} disabled={edge === e || edge === "both"} onClick={() => move(d)}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={p} /></svg>
          </button>
        ))}
      </div>
    </div>
  );
}

export function Cards({ items, label, fog }: { items: Item[]; label: string; fog?: boolean }) {
  const g = fog ? "lq lq-thick" : "gl";
  return (
    <Rail label={label}>
      {items.map((it, i) => {
        const inner = <>{it.scene ? <Drawing scene={it.scene} /> : <Tick />}<h3>{it.t}</h3>{it.d && <p>{it.d}</p>}{it.href && <span className="n-more">Read more<Go /></span>}</>;
        return <li key={it.t + i} style={{ ["--n" as string]: i }}>{it.href ? <a className={`${g} n-card`} href={it.href}>{inner}</a> : <div className={`${g} n-card`}>{inner}</div>}</li>;
      })}
    </Rail>
  );
}

/** Plain facts, set as large type. */
export function Points({ items, fog }: { items: Item[]; fog?: boolean }) {
  const list = (
    <ul className="n-points n-stag">
      {items.map((it) => <li key={it.t}>{it.href ? <h3><a href={it.href}>{it.t}<Go /></a></h3> : <h3>{it.t}</h3>}{it.d && <p>{it.d}</p>}</li>)}
    </ul>
  );
  return fog ? <div className="lq lq-thick n-panel n-rise">{list}</div> : list;
}

export function Checks({ items }: { items: string[] }) {
  return <ul className="n-checks n-stag">{items.map((b) => <li key={b}><Tick />{b}</li>)}</ul>;
}

export function Path({ steps }: { steps: { t: string; d: string; href?: string }[] }) {
  return (
    <ol className="n-path">
      {steps.map((s) => <li key={s.t}><Tick /><h3>{s.href ? <a href={s.href}>{s.t}<Go /></a> : s.t}</h3><p>{s.d}</p></li>)}
    </ol>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="gl n-faq n-rise">
      {items.map((f) => <details key={f.q}><summary><span>{f.q}</span><i aria-hidden="true" /></summary><p>{f.a}</p></details>)}
    </div>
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
export function Text({ children }: { children: React.ReactNode }) {
  return <div className="n-text">{children}</div>;
}

export function Close({ title = "Let’s build your AI advantage.", sub = "Every project is scoped and quoted after a free strategy call.", children }: { title?: string; sub?: string; children?: React.ReactNode }) {
  return (
    <section className="n-close n-dark" aria-labelledby="cta-h">
      <Sky />
      <span className="n-close__moon" aria-hidden="true" />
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
    document.body.style.overflow = "hidden";
    const main = document.querySelector<HTMLElement>("main");
    if (main) main.inert = true;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("keydown", key);
    return () => { document.body.style.overflow = prev; if (main) main.inert = false; document.removeEventListener("keydown", key); };
  }, [open]);

  const contact = path === "/contact";
  return (
    <>
      <span ref={sentinel} className="n-sentinel" aria-hidden="true" />
      <header className="lq n-top" data-past={past || undefined} data-open={open || undefined}>
        <a className="n-mark" href="/" aria-label="ARKA home">ARKA</a>
        <nav className="n-nav" aria-label="Primary">
          {LINKS.map(([l, h]) => <a key={h} href={h} aria-current={cur(h)}>{l}</a>)}
        </nav>
        <div className="n-top__end">
          <ThemeToggle />
          <a className="lq lq-moon n-btn n-btn--sm n-desk" href={CONTACT_URL}>Book a call</a>
          <button ref={btn} type="button" className="n-burger" aria-expanded={open} aria-controls="n-menu" onClick={() => setOpen((o) => !o)}><i aria-hidden="true" />{open ? "Close" : "Menu"}</button>
        </div>
      </header>
      <nav id="n-menu" ref={panel} className="n-menu n-dark" data-open={open || undefined} aria-label="Menu" inert={!open}>
        <ul>{[["Home", "/"], ...LINKS, ["Journal", "/blog"]].map(([l, h], i) => <li key={h} style={{ ["--i" as string]: i }}><a href={h} aria-current={h === "/" ? (path === "/" ? "page" : undefined) : cur(h)}>{l}</a></li>)}</ul>
        <Actions />
      </nav>
      {!contact && (
        <div className="lq n-bar" data-show={(past && !open) || undefined}>
          <a className="n-bar__call" href={PHONE_HREF}><PhoneIcon />Call</a>
          <a className="lq lq-moon n-bar__go" href={CONTACT_URL}>Book a free call</a>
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
      <div className="n-wrap">
        <div className="n-foot__lead">
          <a className="n-mark" href="/" aria-label="ARKA home">ARKA</a>
          <p>AI Consulting &amp; Automation in Toronto, working worldwide.</p>
          <a href={PHONE_HREF}>{PHONE}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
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
  return (
    <div className="n">
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
