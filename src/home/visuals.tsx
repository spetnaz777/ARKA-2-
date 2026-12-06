/* Decorative hardware for the ARKA homepage. Everything here is aria-hidden
   and ignores the pointer. Shapes are inline SVG/CSS, no images except the
   NASA moon (public domain, see public/media/CREDITS.md). */
import React, { useLayoutEffect, useRef, useState } from "react";

const useIso = typeof window === "undefined" ? () => {} : useLayoutEffect;

export function Barcode({ w = 60, h = 14, className = "", style }: { w?: number; h?: number; className?: string; style?: React.CSSProperties }) {
  const bars: [number, number][] = [[0, 1.5], [4, 3], [9, 1], [12, 2], [17, 4], [23, 1], [26, 2.5], [31, 1], [34, 3], [39, 1.5], [43, 2], [48, 1], [51, 3], [57, 1.5]];
  return (
    <svg aria-hidden="true" className={`dc ${className}`} viewBox="0 0 60 14" width={w} height={h} fill="currentColor" preserveAspectRatio="none" style={style}>
      {bars.map(([x, bw]) => <rect key={x} x={x} width={bw} height="14" />)}
    </svg>
  );
}

export function Slashes({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg aria-hidden="true" className={`dc ${className}`} viewBox="0 0 44 40" width="44" height="40" style={style}>
      <path className="ln" d="M2 22 L22 2 M2 38 L38 2" style={{ stroke: "var(--fg)", strokeOpacity: 0.7 }} />
    </svg>
  );
}

export function Arrow({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" className="dc arw" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.3">
      <path d="M4 12h15M14 7l5 5-5 5" />
    </svg>
  );
}

/* Small radar instrument used in the hero (top left). */
export function RadarLens({ size = 84 }: { size?: number }) {
  return (
    <svg aria-hidden="true" className="dc" viewBox="0 0 100 100" width={size} height={size}>
      <circle className="ln" cx="50" cy="50" r="46" />
      <circle className="ln lnf" cx="50" cy="50" r="32" />
      <circle className="ln lnf" cx="50" cy="50" r="18" />
      <path className="ln lnf" d="M50 0 V100 M0 50 H100" />
      <g className="swp" style={{ transformOrigin: "50px 50px" }}>
        <path d="M50 50 L50 4 A46 46 0 0 1 82.5 17.5 Z" fill="var(--fg)" opacity=".12" />
        <path className="ln" d="M50 50 L82.5 17.5" style={{ stroke: "var(--fg)" }} />
      </g>
      <circle className="nodf" cx="66" cy="36" r="1.8" />
      <circle className="nodf" cx="50" cy="50" r="1.4" />
    </svg>
  );
}

/* The page frame: a stepped hero frame with a notch for the nav, then the
   side rails that run down the page and close above the footer. The path is
   rebuilt from the real width so every corner stays a true 45 degrees. */
export function PageFrame() {
  const ref = useRef<SVGSVGElement>(null);
  const [box, setBox] = useState({ w: 1440, h: 5200 });
  useIso(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    const set = () => setBox({ w: el.clientWidth, h: el.scrollHeight });
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const { w, h } = box;
  const m = w <= 900;
  const x = m ? 8 : 24; // outer rail
  const x2 = m ? 14 : 32; // inner rail
  const top = m ? 68 : 76;
  const notch = m ? 0 : 22;
  const c = m ? 22 : 40; // corner cut
  const nl = w / 2 - (m ? 70 : 240); // notch start
  const nr = w / 2 + (m ? 70 : 240);
  const bottom = h - (m ? 150 : 132);
  const outer = m
    ? `M${x} ${bottom} V${top + c} L${x + c} ${top} H${w - x - c} L${w - x} ${top + c} V${bottom}`
    : `M${x} ${bottom - c} V${top + c} L${x + c} ${top} H${nl - notch} L${nl} ${top - notch} H${nr} L${nr + notch} ${top} H${w - x - c} L${w - x} ${top + c} V${bottom - c}`;
  const close = m
    ? ""
    : `M${x} ${bottom - c} L${x + c} ${bottom} H${w / 2 - 20} M${w / 2 + 20} ${bottom} H${w - x - c} L${w - x} ${bottom - c}`;
  const inner = `M${x2} ${m ? 520 : 980} V${top + c + 4} L${x2 + c - 4} ${top + 8} H${m ? w / 2 - 40 : nl - 140}`;
  return (
    <svg ref={ref} aria-hidden="true" className="dc pframe" width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <path className="ln" d={outer} />
      {close && <path className="ln" d={close} />}
      <path className="ln lnf" d={inner} />
      {!m && <path className="ln" d={`M${w / 2 - 80} ${bottom} H${w / 2 - 20}`} style={{ strokeWidth: 3, stroke: "var(--fg)" }} />}
      <circle className="nod" cx={x + c} cy={top} r="3.5" />
      <circle className="nod" cx={w - x - c} cy={top} r="3.5" />
      <circle className="nodf" cx={x} cy={m ? 560 : 640} r="2.2" />
    </svg>
  );
}

/* Lunar horizon: NASA LRO full moon, very large, only the north limb shows.
   Shading, rim light and the fade into the page are CSS layers. */
export function Moon() {
  return (
    <div aria-hidden="true" className="dc moon">
      <picture>
        <source type="image/avif" srcSet="/media/moon-real-900.avif 900w, /media/moon-real-1600.avif 1400w" sizes="(max-width: 900px) 1200px, 2600px" />
        <img src="/media/moon-real-1600.webp" srcSet="/media/moon-real-900.webp 900w, /media/moon-real-1600.webp 1400w" sizes="(max-width: 900px) 1200px, 2600px" alt="" width="1400" height="1399" decoding="async" fetchPriority="high" />
      </picture>
      <span className="moon__shade" />
      <span className="moon__rim" />
    </div>
  );
}

/* ---- service visuals --------------------------------------------------- */
export function ChatVisual() {
  return (
    <div className="v-chat" aria-hidden="true">
      <div className="v-chat__b v-chat__b--in"><span className="v-chat__dot" />Do you have anything Tuesday morning?</div>
      <div className="v-chat__b v-chat__b--out">Tuesday at 10:30 is open. You’re booked.</div>
      <div className="v-chat__meta"><span className="bar blink" /><span className="mono">Example · Booked</span></div>
    </div>
  );
}

export function StackVisual() {
  // three isometric glass plates with a signal running through them
  const plate = (y: number, o: number, k: number) => (
    <g key={k} transform={`translate(0 ${y})`} opacity={o}>
      <path d="M80 10 L150 40 L80 70 L10 40 Z" fill="url(#plateFill)" stroke="var(--ln2)" />
      <path d="M10 40 V46 L80 76 L150 46 V40" fill="var(--pl2)" stroke="var(--ln2)" />
      <path d="M80 10 L150 40" stroke="var(--fg)" strokeOpacity=".55" />
    </g>
  );
  return (
    <svg className="dc v-stack" aria-hidden="true" viewBox="0 0 160 140">
      <defs>
        <linearGradient id="plateFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--g-sheen)" />
          <stop offset="1" stopColor="var(--pl2)" />
        </linearGradient>
      </defs>
      {plate(52, 0.55, 0)}
      {plate(28, 0.8, 1)}
      {plate(4, 1, 2)}
      <path className="ln flow" d="M80 76 V128" style={{ stroke: "var(--fg)", strokeOpacity: 0.7 }} />
      <circle className="nodf" cx="80" cy="44" r="2" />
      <ellipse className="glow" cx="80" cy="44" rx="30" ry="8" />
    </svg>
  );
}

export function RadarVisual() {
  return (
    <svg className="dc v-radar" aria-hidden="true" viewBox="0 0 160 160">
      <circle cx="80" cy="80" r="70" fill="var(--pl2)" opacity=".35" />
      <circle className="ln" cx="80" cy="80" r="70" />
      <circle className="ln lnf" cx="80" cy="80" r="48" />
      <circle className="ln lnf" cx="80" cy="80" r="26" />
      <path className="ln lnf" d="M80 4 V156 M4 80 H156" />
      <path className="ln" d="M8 8 H20 M8 8 V20 M152 152 H140 M152 152 V140" style={{ stroke: "var(--fg)" }} />
      <g className="swp" style={{ transformOrigin: "80px 80px" }}>
        <path d="M80 80 L80 10 A70 70 0 0 1 129.5 30.5 Z" fill="var(--fg)" opacity=".13" />
        <path className="ln" d="M80 80 L129.5 30.5" style={{ stroke: "var(--fg)" }} />
      </g>
      <circle className="nodf" cx="108" cy="52" r="2.6" />
      <circle className="nodf" cx="56" cy="100" r="2" />
      <circle cx="104" cy="110" r="5" fill="none" stroke="var(--fg)" />
      <circle className="nodf" cx="104" cy="110" r="1.6" />
    </svg>
  );
}

export function BarsVisual() {
  const hs = [26, 38, 52, 70];
  return (
    <div className="v-bars" aria-hidden="true">
      {hs.map((h) => <span key={h} className="v-bars__b" style={{ height: `${h}%` }} />)}
      <span className="v-bars__b v-bars__b--lit bar" style={{ height: "92%" }} />
    </div>
  );
}

/* Recessed "A": the ARKA apex as a vector, pressed into the panel. */
export function RecessedA({ className = "" }: { className?: string }) {
  const d = "M20 200 L110 20 L200 200 H158 L110 104 L82 160 H120 L140 200 Z";
  return (
    <svg aria-hidden="true" className={`dc reca ${className}`} viewBox="0 0 220 220">
      <path d={d} fill="var(--hi)" transform="translate(0 1.5)" />
      <path d={d} fill="var(--sh)" transform="translate(0 -1.5)" />
      <path d={d} fill="var(--pl2)" />
    </svg>
  );
}
