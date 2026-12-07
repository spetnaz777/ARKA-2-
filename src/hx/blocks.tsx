/* Shared building blocks for every ARKA page in the homepage design:
   the same .hx tokens, Liquid Glass plates, page frame, nav, moon horizon,
   chapter markers and footer. Pages in src/hx/pages.tsx are composed only
   from these, so the whole site stays one design. */
import React, { useEffect, useRef } from "react";
import "../home/tokens.css";
import "../home/materials.css";
import "../home/home.css";
import "./hx.css";
import { Nav } from "../home/Nav";
import { Arrow, Barcode, Moon, PageFrame, Slashes } from "../home/visuals";
import { GlassFilterDefs, LiquidLink } from "@/components/ui/liquid-glass-link";
import { CONTACT_URL, EMAIL, FOOTER_LINKS, LEGAL, PHONE, PHONE_HREF } from "../home/content";
import { Logo } from "../components/Logo";
import { forestNo } from "./forest";

const SHAPES = ["sA", "sB", "sC", "sD"];

/* footer links to the most searched-for service pages (internal linking) */
const POPULAR: [string, string][] = [
  ["AI consulting Toronto", "/ai-consulting-toronto"],
  ["AI automation Toronto", "/ai-automation-toronto"],
  ["AI receptionist", "/ai-receptionist-toronto"],
  ["AI chatbots", "/ai-chatbot-development-toronto"],
  ["Web design Toronto", "/web-design-toronto"],
  ["Local SEO Toronto", "/local-seo-toronto"],
  ["Website redesign", "/website-redesign-toronto"],
  ["n8n & Make automation", "/n8n-make-automation-agency"],
];

/* adds .is-near to each .forest as it approaches, so the 6K photo is only
   fetched when someone scrolls toward it */
export function useNear(root: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>(".forest");
    if (!("IntersectionObserver" in window)) {
      items.forEach((n) => n.classList.add("is-near"));
      return;
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-near");
          io.unobserve(e.target);
        }
      }),
      { rootMargin: "600px 0px" },
    );
    items.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [root]);
}

/* the plate under the pointer gets its specular highlight moved to it */
export function useSpecular(root: React.RefObject<HTMLDivElement | null>) {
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

export function Marker({ n, label, sub }: { n: string; label: string; sub?: string }) {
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

export function SectionHead({ id, title, tags, as = "h2" }: { id: string; title: string; tags?: string[]; as?: "h2" | "h3" }) {
  const H = as;
  return (
    <div className="shead">
      <H id={id}>{title}</H>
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

/* A chapter: marker in the left rail, heading and content on the right. */
export function Chapter({ n, label, title, tags, children, id }: { n: string; label: string; title: string; tags?: string[]; children: React.ReactNode; id?: string }) {
  const hid = `${id ?? label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-h`;
  return (
    <section className="hs" aria-labelledby={hid}>
      {id && <span id={id} className="anchor" />}
      <Marker n={n} label={label} />
      <div className="hs__body">
        <SectionHead id={hid} title={title} tags={tags} />
        {children}
      </div>
    </section>
  );
}

export type PlateItem = { code?: string; t: string; d?: string; href?: string; meta?: string };

/* Text plates in the service-card geometry (sA–sD rotate). */
export function Plates({ items, cols = 2 }: { items: PlateItem[]; cols?: 2 | 3 | 4 }) {
  return (
    <div className={`tp tp--${cols}`}>
      {items.map((it, i) => {
        const inner = (
          <>
            {it.code && <span className="mono tp__code">{it.code}</span>}
            <h3>{it.t}</h3>
            {it.d && <p>{it.d}</p>}
            {it.meta && <span className="mono tp__meta">{it.meta}</span>}
            {it.href && <span className="tp__arw"><Arrow /></span>}
          </>
        );
        const cls = `pl spec tp__card ${SHAPES[i % 4]}`;
        return it.href ? (
          <a key={it.t + i} className={cls} href={it.href}>{inner}</a>
        ) : (
          <div key={it.t + i} className={cls}>{inner}</div>
        );
      })}
    </div>
  );
}

export type RowItem = { n?: string; name: string; sub?: string; tag?: string; href: string; external?: boolean };

/* The project-table geometry, for any list of links. */
export function Rows({ items, label }: { items: RowItem[]; label?: string }) {
  return (
    <div className="pl sO spec work__table" style={{ "--c": "16px" } as React.CSSProperties}>
      <ol aria-label={label}>
        {items.map((w, i) => (
          <li key={w.href + i}>
            <a className="work__row" href={w.href} {...(w.external ? { target: "_blank", rel: "noopener" } : {})}>
              <span className="mono work__n">{w.n ?? String(i + 1).padStart(2, "0")}</span>
              <span className="work__sl" aria-hidden="true">//</span>
              <span className="work__name">{w.name}</span>
              <span className="work__sum">{w.sub}</span>
              <span className="mono work__cat">{w.tag ?? w.sub}</span>
              <Arrow />
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Prose({ children, shape = "sC" }: { children: React.ReactNode; shape?: string }) {
  return <div className={`pl ${shape} spec prose`}>{children}</div>;
}

export function Bullets({ items, title }: { items: string[]; title?: string }) {
  return (
    <div className="pl sB spec bl">
      {title && <span className="mono bl__t">{title}</span>}
      <ul>
        {items.map((b) => (
          <li key={b}><span className="bl__dot" aria-hidden="true" />{b}</li>
        ))}
      </ul>
    </div>
  );
}

export function Steps({ steps }: { steps: { n?: string; t: string; d: string; href?: string }[] }) {
  return (
    <div className="proc">
      <svg className="dc proc__trace hm" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 1000 4">
        <path className="ln" d="M0 2 H1000" />
        <path className="ln flow" d="M0 2 H1000" style={{ stroke: "var(--fg)", strokeOpacity: 0.8 }} />
      </svg>
      <svg className="dc proc__vtrace mob" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 4 1000">
        <path className="ln" d="M2 0 V1000" />
        <path className="ln flow" d="M2 0 V1000" style={{ stroke: "var(--fg)", strokeOpacity: 0.8 }} />
      </svg>
      <ol className={`proc__list proc__list--${Math.min(steps.length, 5)}`}>
        {steps.map((p, i) => {
          const body = (
            <>
              <span className="dune proc__n">{p.n ?? String(i + 1).padStart(2, "0")}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
              <span className="proc__node" aria-hidden="true" />
            </>
          );
          return (
            <li key={p.t} className={`pl sO spec proc__step${i === 0 ? " is-first" : ""}`} style={{ "--c": "16px" } as React.CSSProperties}>
              {p.href ? <a className="proc__link" href={p.href}>{body}</a> : body}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="pl sC spec hfaq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>
            <span>{f.q}</span>
            <svg className="px" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/* Inner-page hero: the same lunar horizon and instruments as the homepage,
   shorter, with breadcrumbs. In the white theme it is a dark viewport,
   because space is dark. */
export function InnerHero({
  eyebrow,
  title,
  intro,
  crumbs,
  cta = true,
}: {
  eyebrow: string;
  title: [string, string?];
  intro?: string;
  crumbs?: [string, string][];
  cta?: boolean;
}) {
  return (
    <section className="hh ih" aria-labelledby="page-h">
      <svg className="dc hh__stars" aria-hidden="true" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMin slice">
        <g fill="var(--star)">
          {[[84, 132, 0.9, 0.5], [212, 58, 1.1, 0.6], [402, 96, 1, 0.45], [688, 70, 1.2, 0.5], [884, 40, 1, 0.5], [1046, 112, 1.1, 0.55], [1226, 64, 1, 0.5], [1320, 300, 0.9, 0.4], [560, 250, 0.8, 0.35]].map(([x, y, r, o]) => (
            <circle key={`${x}`} cx={x} cy={y} r={r} opacity={o} />
          ))}
          <circle className="twinkle" cx="1102" cy="196" r="1.5" />
        </g>
      </svg>
      <Moon />
      <span className="hh__veil" aria-hidden="true" />
      <div className="hh__radar hm" aria-hidden="true"><HeroLogo /><span className="mono">SYS // Online</span></div>
      <div className="hh__tube" aria-hidden="true">
        <span className="mono hh__ver hm">ARKA // V1.0</span>
        <span className="tube"><span className="bar blink" /><span className="knob" /></span>
      </div>
      <Slashes className="hh__slash hm" />
      <div className="ih__copy">
        {crumbs && (
          <nav className="mono ih__crumbs" aria-label="Breadcrumb">
            {crumbs.map(([l, h], i) => (
              <React.Fragment key={h}>
                {i > 0 && <i aria-hidden="true"> // </i>}
                {i === crumbs.length - 1 ? <span aria-current="page">{l}</span> : <a href={h}>{l}</a>}
              </React.Fragment>
            ))}
          </nav>
        )}
        <span className="mono ih__eyebrow">{eyebrow}</span>
        <h1 id="page-h">{title[0]}{title[1] && <><br /><span>{title[1]}</span></>}</h1>
        {intro && <p className="hh__sub">{intro}</p>}
        {cta && (
          <div className="brow">
            <a className="hb hb--primary" href={CONTACT_URL}>Book a free strategy call<Arrow size={16} /></a>
            <LiquidLink size="xl" className="lq" href={PHONE_HREF}>{PHONE}</LiquidLink>
          </div>
        )}
      </div>
    </section>
  );
}

/* The ARKA mark in the instrument slot (replaces the old radar). */
export function HeroLogo() {
  return (
    <span className="hlogo">
      <span className="hlogo__ring" />
      <Logo className="hlogo__mark" />
    </span>
  );
}

export function Closing({ title = "Let’s build your AI advantage.", sub = "Every project is scoped and quoted after a free strategy call." }: { title?: string; sub?: string }) {
  return (
    <section id="contact-cta" className="closing" aria-labelledby="cta-h">
      <div className="pl sA spec hcta">
        <span className="hcta__horizon" aria-hidden="true" />
        <Slashes className="hcta__slash" />
        <span className="tube hcta__tube" aria-hidden="true"><span className="bar blink" /><span className="knob" /></span>
        <span className="mono hcta__seq hm" aria-hidden="true">Signal · Start sequence</span>
        <div className="hcta__copy">
          <span className="mono">Free strategy call</span>
          <h2 id="cta-h">{title}</h2>
          <p>{sub}</p>
          <div className="brow">
            <a className="hb hb--primary" href={CONTACT_URL}>Book a free strategy call<Arrow size={16} /></a>
            <LiquidLink size="xl" className="lq" href={PHONE_HREF}>{PHONE}</LiquidLink>
          </div>
        </div>
        <span className="hcta__dots" aria-hidden="true">· · · ·</span>
      </div>
    </section>
  );
}

export function HxFooter() {
  return (
    <footer className="hfoot">
      <div className="hfoot__row">
        <a className="dune hfoot__mark" href="/" aria-label="ARKA home">ARKA</a>
        <span className="mono hfoot__tag">AI Consulting &amp; Automation · Toronto</span>
        <a className="hfoot__tel" href={PHONE_HREF}>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
          {PHONE}
        </a>
        <span className="hfoot__div hm" aria-hidden="true" />
        <nav className="hfoot__legal" aria-label="Legal">
          <a className="nl" href="/blog">Journal</a>
          {LEGAL.map((l) => <a key={l.href} className="nl" href={l.href}>{l.label}</a>)}
        </nav>
        <Barcode w={72} h={16} className="hfoot__code hm" />
      </div>
      <nav className="hfoot__pop" aria-label="Popular services">
        <span className="mono">Popular</span>
        {POPULAR.map(([l, h]) => <a key={h} className="nl" href={h}>{l}</a>)}
      </nav>
      <div className="hfoot__row hfoot__row--sub">
        <span className="mono">© 2026 ARKA · GTA-based · Worldwide</span>
        <nav className="hfoot__nav" aria-label="Site">
          {FOOTER_LINKS.map((l) => <a key={l.href} className="nl" href={l.href}>{l.label}</a>)}
          <a className="nl" href="/process">Process</a>
          <a className="nl" href="/faq">FAQ</a>
          <a className="nl" href="/about">About</a>
          <a className="nl" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </nav>
      </div>
    </footer>
  );
}

/* Page shell shared by every inner page. */
export function HxPage({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useSpecular(root);
  useNear(root);
  return (
    <div className="hx hx--inner" ref={root}>
      <PageFrame />
      <GlassFilterDefs />
      <Nav />
      <main id="main">{children}</main>
      <HxFooter />
    </div>
  );
}

/* Foggy-forest bands. Twelve different photographs (public/media/fog);
   every band picks its own, so no page repeats the same image, and a huge
   faded word runs down the side like a title card. */
const forestSet = (n: number, w: number | "edge") => {
  const id = String(n).padStart(2, "0");
  const fallback = w === "edge" ? "edge" : "1920";
  return `image-set(url("/media/forest/f${id}-${w}.avif") type("image/avif"), url("/media/forest/f${id}-${fallback}.webp") type("image/webp"))`;
};
export function Forest({ children, id, word }: { children: React.ReactNode; id: string; word?: string }) {
  const n = forestNo(id);
  return (
    <div className="forest" data-forest={n} style={{ "--fog-hi": forestSet(n, 3840), "--fog-lo": forestSet(n, 1920), "--fog-edge": forestSet(n, "edge") } as React.CSSProperties}>
      <span className="forest__edge" aria-hidden="true" />
      <span className="forest__img" aria-hidden="true" />
      {word && <span className="forest__word dune" aria-hidden="true">{word}</span>}
      <div className="wrap">{children}</div>
    </div>
  );
}

export function Wrap({ children }: { children: React.ReactNode }) {
  return <div className="wrap">{children}</div>;
}
