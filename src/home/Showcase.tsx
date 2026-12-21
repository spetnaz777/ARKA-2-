/* Recent work, shown as the sites themselves (Dec 2026).
   A spotlight screen plays each client site: its full-page capture pans
   slowly from top to bottom, then the next project comes up. All five sit
   underneath as thumbnails; pick one to put it on the screen. Real
   screenshots of the live sites only (public/media/sites, see siteShots.ts).

   Built as an auto-rotating tab set: a visible Auto-play switch stops all
   motion, rotation pauses while the pointer is over it or keyboard focus is
   inside, and it only runs while it is on screen. Pictures load as they are
   needed (the one on screen and the next), so the section stays light.
   Styles: "Work showcase" at the end of src/hx/hx.css. */
import React, { useCallback, useEffect, useRef, useState } from "react";
import { PROJECTS } from "../content/site";
import { SITE_SHOTS } from "../content/siteShots";
import { Arrow } from "./visuals";

type Proj = (typeof PROJECTS)[number];

const N = PROJECTS.length;
const num = (k: number) => String(k + 1).padStart(2, "0");
const domainOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");

function Pic({ base, widths, w, h, sizes, alt = "" }: { base: string; widths: number[]; w: number; h: number; sizes: string; alt?: string }) {
  const set = (ext: string) => widths.map((x) => `${base}-${x}.${ext} ${x}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img src={`${base}-${widths[0]}.webp`} alt={alt} width={w} height={h} loading="lazy" decoding="async" draggable={false} />
    </picture>
  );
}

function Lock() {
  return (
    <svg width="10" height="10" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2M3.5 7h9v7h-9z" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function Out() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** A dark browser screen showing the top of the live site. Its full-page
 *  capture pans down when the screen is playing (showcase) or hovered
 *  (case-study pages, `hover`). Always dark, like the robot bay. */
export function Screen({
  p, sizes, show = true, hover = false, href, external = false, label,
}: { p: Proj; sizes: string; show?: boolean; hover?: boolean; href?: string; external?: boolean; label?: string }) {
  const s = SITE_SHOTS[p.slug];
  if (!s) return null;
  /* the screen shows a 16:10 slice (1440×900 of the capture); pan the rest */
  const y = -(1 - (s.tall.w * 10) / 16 / s.tall.h) * 100;
  const inner = (
    <span className="scr__in">
      <span className="scr__bar" aria-hidden="true">
        <span className="scr__dots"><i /><i /><i /></span>
        <span className="mono scr__url"><Lock />{domainOf(p.url)}</span>
        <span className="scr__go"><Out /></span>
      </span>
      <span className="scr__view">
        {show && <Pic base={`/media/sites/${p.slug}-tall`} widths={[800, 1440, 2160]} w={s.tall.w} h={s.tall.h} sizes={sizes} alt={label ? "" : `The ${p.name} website, top of the homepage`} />}
      </span>
    </span>
  );
  const cls = `scr${hover ? " scr--hover" : ""}`;
  const style = { ["--scr-y" as string]: `${y.toFixed(2)}%` } as React.CSSProperties;
  if (!href) return <span className={cls} style={style}>{inner}</span>;
  return external ? (
    <a className={cls} style={style} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>{inner}</a>
  ) : (
    <a className={cls} style={style} href={href} tabIndex={-1} aria-hidden="true">{inner}</a>
  );
}

/** Case-study pages: the live site on one screen, scrolls on hover. */
export function CaseScreen({ p }: { p: Proj }) {
  if (!SITE_SHOTS[p.slug]) return null;
  return (
    <figure className="sc-case">
      <Screen p={p} hover href={p.url} external sizes="(max-width: 900px) 92vw, 1000px" label={`Visit the ${p.name} live site at ${domainOf(p.url)} (opens in a new tab)`} />
      <figcaption className="mono sc-case__cap">
        <span><i aria-hidden="true" />Live site // {domainOf(p.url)}</span>
        <span className="hm">Hover to scroll the homepage</span>
      </figcaption>
    </figure>
  );
}

export function Showcase({ more = false }: { more?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [at, setAt] = useState({ i: 0, prev: -1 });
  const [auto, setAuto] = useState(true);
  const [run, setRun] = useState(false);
  const [ready, setReady] = useState<number[]>([0, 1]);
  const moved = useRef(false);

  /* motion only on screen, and not at all for people who ask for less */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setRun(!!e && e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = useCallback((n: number) => {
    const k = (n + N) % N;
    setAt((a) => (a.i === k ? a : { i: k, prev: a.i }));
    setReady((r) => {
      const add = [k, (k + 1) % N].filter((x) => !r.includes(x));
      return add.length ? [...r, ...add] : r;
    });
  }, []);

  /* on phones the thumbnails scroll sideways: keep the current one in view
     (the strip scrolls, never the page) */
  useEffect(() => {
    if (!moved.current) return;
    const s = strip.current;
    const t = tabs.current[at.i];
    if (!s || !t || s.scrollWidth <= s.clientWidth + 1) return;
    const pad = parseFloat(getComputedStyle(s).paddingLeft) || 0;
    s.scrollTo({ left: Math.max(0, t.offsetLeft - pad), behavior: "smooth" });
  }, [at.i]);

  const pick = (k: number) => {
    moved.current = true;
    go(k);
  };

  const onKey = (e: React.KeyboardEvent) => {
    const k = { ArrowRight: at.i + 1, ArrowLeft: at.i - 1, Home: 0, End: N - 1 }[e.key];
    if (k === undefined) return;
    e.preventDefault();
    const n = (k + N) % N;
    pick(n);
    tabs.current[n]?.focus();
  };

  return (
    <div ref={root} className={`sc${auto ? " is-auto" : ""}${run ? " is-run" : ""}`}>
      <div className="pl sA spec sc__spot">
        <div className="sc__head">
          <span className="mono sc__count"><span className="hm">Now showing <i>//</i> </span><b>{num(at.i)}</b> / {num(N - 1)}</span>
          <span className="mono sc__live hm"><i aria-hidden="true" />Live client sites</span>
          <button type="button" className="mono sc__auto" aria-pressed={auto} onClick={() => setAuto((a) => !a)}>
            Auto-play<span className="sc__sw" aria-hidden="true" />
          </button>
        </div>
        <div className="sc__stage">
          {PROJECTS.map((p, k) => (
            <div
              key={p.slug}
              id={`sc-p-${k}`}
              role="tabpanel"
              aria-labelledby={`sc-t-${k}`}
              className={`sc__slide${k === at.i ? " is-on" : ""}${k === at.prev ? " is-prev" : ""}`}
            >
              <Screen p={p} show={ready.includes(k)} href={`/work/${p.slug}`} sizes="(max-width: 900px) 92vw, (max-width: 1180px) 52vw, 680px" />
              <div className="sc__info">
                <span className="mono sc__code">PRJ-{num(k)} <i>//</i> {p.category}</span>
                <h3 className="sc__name">{p.name}</h3>
                <p className="sc__sector">{p.sector}</p>
                <p className="sc__sum">{p.summary}</p>
                <dl className="sc__read">
                  <div><dt className="mono">Location</dt><dd>{p.location}</dd></div>
                  <div><dt className="mono">Built</dt><dd>{p.scope.join(" · ")}</dd></div>
                  <div><dt className="mono">Status</dt><dd className="sc__on"><i aria-hidden="true" />Live</dd></div>
                </dl>
                <div className="brow">
                  <a className="hb hb--primary hb--sm" href={`/work/${p.slug}`}>View case study<Arrow size={15} /></a>
                  <a className="sc__visit" href={p.url} target="_blank" rel="noopener noreferrer">
                    Visit live site<Out /><span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div ref={strip} className="sc__thumbs" role="tablist" aria-label="Client projects" onKeyDown={onKey}>
        {PROJECTS.map((p, k) => {
          const s = SITE_SHOTS[p.slug];
          const on = k === at.i;
          return (
            <button
              key={p.slug}
              ref={(b) => { tabs.current[k] = b; }}
              type="button"
              role="tab"
              id={`sc-t-${k}`}
              aria-selected={on}
              aria-controls={`sc-p-${k}`}
              tabIndex={on ? 0 : -1}
              className={`pl sO spec sc__thumb${on ? " is-on" : ""}`}
              onClick={() => pick(k)}
            >
              <span className="sc__tshot">
                {s && <Pic base={`/media/sites/${p.slug}-desktop`} widths={[960]} w={s.desktop.w} h={s.desktop.h} sizes="(max-width: 900px) 46vw, 240px" />}
              </span>
              <span className="sc__tmeta"><span className="mono">{num(k)}</span><span className="sc__tname">{p.name}</span></span>
              <span className="mono sc__tcat">{p.category}</span>
              {on && <span key={at.i} className="sc__prog" aria-hidden="true" onAnimationEnd={(e) => e.target === e.currentTarget && go(at.i + 1)} />}
            </button>
          );
        })}
      </div>

      {more && (
        <div className="sc__foot">
          <span className="mono">{num(N - 1)} live builds <i>//</i> Toronto · GTA · Ontario</span>
          <a className="sc__all" href="/work">See all work<Arrow size={15} /></a>
        </div>
      )}
    </div>
  );
}
