/* The entry gate's glass, for the whole site. A lens holds its own copy of the
   scene behind it (forest photo, wiring, moon) and bends that copy with an SVG
   displacement map, like the gate does. Panel and scene scroll together, so
   the bent picture is drawn once and scrolling costs nothing. Works in every
   browser and does not depend on backdrop-filter.
   The header and phone bar float over moving content, so they use a live
   backdrop instead; Chromium bends it, others blur it. */
import React, { useEffect } from "react";

const NS = "http://www.w3.org/2000/svg";
let defs: SVGSVGElement | null = null;
const made = new Map<string, string>();
/* Safari (every browser on an iPhone) draws nothing for an feImage on page content, so
   there the map travels inside the glass, GAP px under the part you see, and the filter
   slides it up into place. */
const GAP = 12;
let apple: boolean | undefined;
const webkit = () => (apple ??= /AppleWebKit\//.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent));

/** Red and green carry how far to look sideways: nothing in the middle, a lot at the rim. */
function field(w: number, h: number, r: number, bz: number) {
  const k = Math.min(1.5, Math.sqrt(90000 / (w * h)));
  const W = Math.max(8, Math.round(w * k)), H = Math.max(8, Math.round(h * k));
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const x = c.getContext("2d", { willReadFrequently: true }); // stays in memory: reading back from the GPU stalls the page
  if (!x) return "";
  const im = x.createImageData(W, H), p = im.data;
  const hw = w / 2, hh = h / 2;
  for (let j = 0; j < H; j++) {
    const py = (j + 0.5) / k - hh, ay = Math.abs(py) - (hh - r);
    for (let i = 0; i < W; i++) {
      const px = (i + 0.5) / k - hw, ax = Math.abs(px) - (hw - r);
      let nx = 0, ny = 0, s: number;
      if (ax > 0 && ay > 0) { const L = Math.hypot(ax, ay) || 1; s = r - L; nx = (px < 0 ? -ax : ax) / L; ny = (py < 0 ? -ay : ay) / L; }
      else if (ax > ay) { s = hw - Math.abs(px); nx = px < 0 ? -1 : 1; }
      else { s = hh - Math.abs(py); ny = py < 0 ? -1 : 1; }
      const d = Math.min(1, Math.max(0, s / bz)), e = 1 - Math.sqrt((2 - d) * d), o = (j * W + i) * 4;
      p[o] = 255 * (0.5 - nx * e * 0.5); p[o + 1] = 255 * (0.5 - ny * e * 0.5); p[o + 2] = 128; p[o + 3] = 255;
    }
  }
  x.putImageData(im, 0, 0);
  return c.toDataURL("image/png");
}

function lens(w: number, h: number, r: number, bz: number, pull: number, frost: number) {
  const key = `gx${w}x${h}r${r}f${frost}`.replace(/\./g, "_");
  if (made.has(key)) return key;
  const url = field(w, h, r, bz);
  if (!url) return "";
  if (!defs) {
    defs = document.createElementNS(NS, "svg");
    defs.setAttribute("aria-hidden", "true");
    defs.setAttribute("class", "gx-defs");
    document.body.appendChild(defs);
  }
  const only = (n: number) => [0, 1, 2].map((i) => (i === n ? [0, 1, 2, 3, 4].map((c) => (c === n ? 1 : 0)).join(" ") : "0 0 0 0 0")).join(" ") + " 0 0 0 1 0";
  const src = frost ? "s" : "SourceGraphic";
  const shift = (n: string, by: number) => `<feDisplacementMap in="${src}" in2="f" scale="${(pull * by).toFixed(1)}" xChannelSelector="R" yChannelSelector="G" result="d${n}"/>`;
  const f = document.createElementNS(NS, "filter");
  f.id = key;
  for (const [a, v] of [["x", "0"], ["y", "0"], ["width", "100%"], ["height", "100%"], ["color-interpolation-filters", "sRGB"]]) f.setAttribute(a, v);
  // the three colours bend by slightly different amounts, as in real glass
  const map = webkit() ? `<feOffset in="SourceGraphic" dx="0" dy="${-(h + (pull === 64 ? GAP / 2 : GAP))}" result="f"/>` : `<feImage href="${url}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="f"/>`;
  f.innerHTML = `${frost ? `<feGaussianBlur in="SourceGraphic" stdDeviation="${frost}" edgeMode="duplicate" result="s"/>` : ""}${map}${shift("r", 1.07)}${shift("g", 1)}${shift("b", 0.93)}<feColorMatrix in="dr" values="${only(0)}" result="r"/><feColorMatrix in="dg" values="${only(1)}" result="g"/><feColorMatrix in="db" values="${only(2)}" result="b"/><feBlend in="r" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="b" mode="screen"/>`;
  defs.appendChild(f);
  made.set(key, url);
  return key;
}

/** Goes first inside any .gx element. The page fills it; React never looks inside. */
export function Lens() {
  return <span className="gx__lens" data-lens="" aria-hidden="true" />;
}

type GlassProps = React.HTMLAttributes<HTMLElement> & { as?: "div" | "a" | "button"; href?: string; type?: "button" | "submit" };
export function Glass({ as = "div", className = "", children, ...rest }: GlassProps) {
  return React.createElement(as, { className: `gx ${className}`, ...rest }, <Lens key="l" />, children);
}

function place(el: HTMLElement) {
  const host = el.parentElement!;
  const sec = host.closest<HTMLElement>("[data-sec]");
  const scene = sec?.querySelector<HTMLElement>(":scope > [data-scene]");
  if (!sec || !scene) return;
  const w = host.offsetWidth, h = host.offsetHeight;
  if (!w || !h) return;
  let x = 0, y = 0;
  for (let n: HTMLElement | null = host; n && n !== sec; n = n.offsetParent as HTMLElement | null) { x += n.offsetLeft + (n === host ? 0 : n.clientLeft); y += n.offsetTop + (n === host ? 0 : n.clientTop); }
  // cards in a swipe row all bend the piece of forest you see them over
  const row = host.closest<HTMLElement>("[data-deck]");
  if (row && row.scrollWidth > row.clientWidth + 4) x = parseFloat(getComputedStyle(row).paddingLeft) || 0;
  let inner = el.querySelector<HTMLElement>(".gx__in");
  if (!inner) {
    const f = document.createElement("span");
    f.className = "gx__f";
    inner = document.createElement("span");
    inner.className = "gx__in";
    const copy = scene.cloneNode(true) as HTMLElement;
    copy.removeAttribute("data-scene");
    copy.querySelectorAll("[data-lazy]").forEach((n) => n.removeAttribute("data-lazy"));
    copy.querySelectorAll("[data-once]").forEach((n) => n.remove());
    inner.appendChild(copy);
    f.appendChild(inner);
    el.replaceChildren(f);
  }
  const r = Math.min(parseFloat(getComputedStyle(host).borderTopLeftRadius) || 0, h / 2, w / 2);
  const small = h < 90;
  const f = el.firstElementChild as HTMLElement;
  if (webkit()) {
    // Safari paints only what is near the screen, map included, so each lens is a layer of its
    // own; panels are drawn at half size and scaled up, which costs a phone a quarter of the memory
    const k = small ? 1 : 0.5, W = Math.round(w * k), H = Math.round(h * k), g = GAP * k;
    const id = small ? lens(W, H, r, Math.min(r, 22), 46, 0) : lens(W, H, r * k, 46 * k, 128 * k, 0.9 * k);
    let m = f.querySelector<HTMLElement>(":scope > .gx__map");
    if (!m) { m = document.createElement("span"); m.className = "gx__map"; f.appendChild(m); }
    m.style.cssText = `top:${H + g}px;width:${W}px;height:${H}px;background-image:url(${made.get(id)})`;
    f.style.cssText = `inset:0 auto auto 0;width:${W}px;height:${H * 2 + g}px;transform-origin:0 0;transform:scale(${w / W},${h / H});will-change:transform`;
    inner.style.cssText = `left:0;top:0;width:${sec.offsetWidth}px;height:${sec.offsetHeight}px;transform-origin:0 0;transform:scale(${k}) translate(${-x}px,${-y}px);clip-path:inset(${y}px 0 ${Math.max(0, sec.offsetHeight - y - h)}px)`;
    f.style.filter = id ? `url(#${id})` : "";
  } else {
    inner.style.cssText = `left:${-x}px;top:${-y}px;width:${sec.offsetWidth}px;height:${sec.offsetHeight}px`;
    const id = small ? lens(w, h, r, Math.min(r, 22), 46, 0) : lens(w, h, r, 46, 128, 0.9);
    f.style.filter = id ? `url(#${id})` : "";
  }
  host.classList.add("is-lens");
}

/** Fills every lens shortly before it is seen, a couple per frame. */
export function useLenses(key: string) {
  useEffect(() => {
    const queue = new Set<HTMLElement>();
    let raf = 0;
    const run = () => {
      raf = 0;
      const t = performance.now();
      for (const el of queue) { queue.delete(el); if (el.isConnected) place(el); if (performance.now() - t > 6) break; }
      if (queue.size) raf = requestAnimationFrame(run);
    };
    const add = (el: HTMLElement) => { queue.add(el); if (!raf) raf = requestAnimationFrame(run); };
    const live = new Set<HTMLElement>();
    const ro = new ResizeObserver((es) => {
      for (const { target } of es) {
        const t = target as HTMLElement;
        if (t.matches("[data-sec]")) live.forEach((l) => t.contains(l) && add(l));
        else t.querySelectorAll<HTMLElement>(":scope > [data-lens]").forEach(add);
      }
    });
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      // the rest of a swipe row is ready before you get to it
      e.target.closest("[data-deck]")?.querySelectorAll<HTMLElement>(".gx").forEach((g) => { if (g !== e.target && !g.dataset.near) { g.dataset.near = "1"; io.unobserve(g); ready(g); } });
      if ((e.target as HTMLElement).dataset.near) return;
      (e.target as HTMLElement).dataset.near = "1";
      io.unobserve(e.target);
      ready(e.target as HTMLElement);
    }), { rootMargin: "700px 0px" });
    const ready = (g: HTMLElement) => {
      const l = g.querySelector<HTMLElement>(":scope > [data-lens]");
      if (!l) return;
      live.add(l);
      ro.observe(g);
      const sec = g.closest("[data-sec]");
      if (sec) ro.observe(sec);
    };
    const watch = (root: ParentNode) => root.querySelectorAll<HTMLElement>(".gx").forEach((g) => { if (!g.dataset.seen) { g.dataset.seen = "1"; io.observe(g); } });
    watch(document);
    // panels that appear later (estimator steps)
    const mo = new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n instanceof HTMLElement && !n.closest("[data-lens]")) { if (n.matches(".gx") && !n.dataset.seen) { n.dataset.seen = "1"; io.observe(n); } watch(n); } })));
    const main = document.getElementById("main");
    if (main) mo.observe(main, { childList: true, subtree: true });

    // floating bars: Chromium can bend a live backdrop
    const bars = /Chrom(e|ium)\//.test(navigator.userAgent) ? Array.from(document.querySelectorAll<HTMLElement>("[data-refract]")) : [];
    const bend = () => bars.forEach((b) => {
      const w = b.offsetWidth, h = b.offsetHeight;
      if (!w || !h) return;
      const id = lens(w, h, h / 2, Math.min(h / 2, 22), 44, 0);
      if (id) b.style.setProperty("--rf", `url(#${id})`);
    });
    bend();
    const rb = new ResizeObserver(bend);
    bars.forEach((b) => rb.observe(b));
    return () => { io.disconnect(); ro.disconnect(); mo.disconnect(); rb.disconnect(); cancelAnimationFrame(raf); document.querySelectorAll<HTMLElement>(".gx[data-seen]").forEach((g) => { delete g.dataset.seen; delete g.dataset.near; }); };
  }, [key]);
}
