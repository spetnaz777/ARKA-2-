/* The unit. 99 poses of the head were taken from its 3D scene; one small
   shader picks the four nearest and slides them together, so the head answers
   the mouse or finger on the very next frame. No 3D engine, no wake-up, and it
   works the same on phones. The still is there from the start and stays when
   motion is reduced or WebGL is missing. */
import { useEffect, useRef, useState } from "react";
import { UNIT } from "../home/content";
import { Fog, Words } from "./kit";
import { Glass } from "./glass";
import { Wire } from "./Wire";

const COLS = 11, ROWS = 9;
const VS = "attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}";
/* Neighbouring poses are nudged by how far a rounded head's surface moves
   between them, so features line up while they blend. */
const FS = `precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 p;
const vec2 G=vec2(${COLS}.,${ROWS}.);
vec4 one(vec2 c,vec2 k){vec2 q=(v-vec2(.5,.52))/vec2(.44,.47);float z=sqrt(max(0.,1.-dot(q,q)));
vec2 u=v+(c-k)*z*vec2(.0725,.0500);u=clamp(u,.004,.996);return texture2D(t,(c+u)/G);}
void main(){vec2 k=p*(G-1.);vec2 b=min(floor(k),G-2.);vec2 f=smoothstep(.12,.88,k-b);
gl_FragColor=mix(mix(one(b,k),one(b+vec2(1.,0.),k),f.x),mix(one(b+vec2(0.,1.),k),one(b+1.,k),f.x),f.y);}`;

function start(canvas: HTMLCanvasElement, w: number, h: number) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram()!;
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "a"); gl.vertexAttribPointer(gl.getAttribLocation(pr, "a"), 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const at = gl.getUniformLocation(pr, "p");
  return { put: (strip: ImageBitmap, y: number) => gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, y, gl.RGBA, gl.UNSIGNED_BYTE, strip), draw: (x: number, y: number) => { gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(at, x, y); gl.drawArrays(gl.TRIANGLES, 0, 3); } };
}
const frame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

export function Unit() {
  const stage = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = stage.current!;
    const canvas = el.querySelector("canvas")!, head = el.querySelector<HTMLElement>(".u-head")!, bot = el.querySelector<HTMLElement>(".u-bot")!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let draw: ((x: number, y: number) => void) | null = null;
    let raf = 0, on = false, last = 0, dead = false, seen = 0;
    // 0 to 1 across the poses; .5,.55 looks straight out
    let x = 0.5, y = 0.55, tx = 0.5, ty = 0.55;
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    const step = (now: number) => {
      raf = 0;
      if (!draw || !on) return;
      const dt = Math.min(50, now - (last || now - 16));
      last = now;
      const k = 1 - Math.exp(-dt / 55); // settles in about a tenth of a second
      x += (tx - x) * k; y += (ty - y) * k;
      const rest = Math.abs(tx - x) + Math.abs(ty - y) < 0.0008;
      if (rest) { x = tx; y = ty; }
      draw(x, y);
      bot.style.transform = `translate3d(${((x - 0.5) * 14).toFixed(2)}px,0,0) rotate(${((x - 0.5) * 1.6).toFixed(3)}deg)`;
      if (rest) last = 0; else raf = requestAnimationFrame(step);
    };
    const go = () => { if (!raf && on && draw) raf = requestAnimationFrame(step); };
    const look = (cx: number, cy: number) => {
      const r = head.getBoundingClientRect(), w = window.innerWidth, h = window.innerHeight;
      const dx = cx - (r.left + r.width / 2), dy = cy - (r.top + r.height / 2);
      const s = Math.max(260, w * 0.42), v = Math.max(260, h * 0.5);
      tx = clamp(0.5 + Math.atan((dx / s) * 1.5) / 1.96); ty = clamp(0.5 + Math.atan((dy / v) * 1.4) / 2.1);
      seen = performance.now();
      go();
    };
    const move = (e: PointerEvent) => { if (on && e.pointerType === "mouse") look(e.clientX, e.clientY); };
    const touch = (e: TouchEvent) => { const t = e.touches[0]; if (on && t) look(t.clientX, t.clientY); };
    // with no pointer on it, the head follows the page: it looks up as you arrive and down as you leave
    const scroll = () => {
      if (!on || performance.now() - seen < 1200) return;
      const r = el.getBoundingClientRect();
      const t = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height));
      ty = 0.22 + t * 0.6; tx = 0.5 + Math.sin(t * Math.PI * 2) * 0.24;
      go();
    };
    const size = () => { const d = Math.min(2, window.devicePixelRatio || 1); canvas.width = Math.round(canvas.offsetWidth * d); canvas.height = Math.round(canvas.offsetHeight * d); go(); };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) { scroll(); go(); } });
    // Unpacked off the main thread, then handed to the graphics chip one row of poses per frame:
    // the whole sheet at once froze the page for a quarter of a second on big screens.
    const load = async () => {
      const blob = await (await fetch(`/media/unit/heads-${window.innerWidth < 900 ? 1980 : 3432}.webp`)).blob();
      const o: ImageBitmapOptions = { premultiplyAlpha: "premultiply", colorSpaceConversion: "none" };
      const img = await createImageBitmap(blob, o);
      const u = dead ? null : start(canvas, img.width, img.height);
      const row = Math.ceil(img.height / ROWS);
      for (let y = 0; u && !dead && y < img.height; y += row) {
        const strip = await createImageBitmap(img, 0, y, img.width, Math.min(row, img.height - y), o);
        await frame();
        u.put(strip, y);
        strip.close();
      }
      img.close();
      if (dead || !u) return;
      draw = u.draw;
      size(); draw(x, y); setLive(true); go();
    };
    // a phone may take the graphics memory back while the page is in the background: show the
    // still at once, and wake the live head again when it is returned
    const lost = (e: Event) => { e.preventDefault(); draw = null; setLive(false); };
    const back = () => { load().catch(() => {}); };
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", back);
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); back(); } }, { rootMargin: "1200px 0px" });
    near.observe(el); io.observe(el);
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("touchstart", touch, { passive: true });
    window.addEventListener("touchmove", touch, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      dead = true; canvas.removeEventListener("webglcontextlost", lost); canvas.removeEventListener("webglcontextrestored", back); near.disconnect(); io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move); window.removeEventListener("touchstart", touch); window.removeEventListener("touchmove", touch); window.removeEventListener("scroll", scroll);
    };
  }, []);
  return (
    <section className="n-unit n-dark n-band--fog" data-sec="" aria-labelledby="unit-h">
      <div className="n-bg" data-scene=""><Fog id="home:unit" /><Wire jog={[18, 58]} cross={66} /></div>
      <div className="n-wrap">
        <div ref={stage} className={`u${live ? " is-live" : ""}`} role="img" aria-label="The ARKA unit, a robot with a mirrored face that turns to look at you">
          <div className="u-bot">
            <img className="u-body" src="/media/unit/body-960.webp" srcSet="/media/unit/body-960.webp 960w, /media/unit/body-1700.webp 1700w" sizes="(max-width: 599px) 135vw, (max-width: 899px) 860px, min(max(820px, 66vw), 114vh)" alt="" width={1700} height={1180} loading="lazy" decoding="async" />
            <span className="u-head"><img src="/media/unit/head-still.webp" alt="" width={312} height={376} loading="lazy" decoding="async" /><canvas /></span>
          </div>
        </div>
        <Glass className="n-panel n-unit__c">
          <h2 id="unit-h" className="n-words"><Words text={`${UNIT.h2a} ${UNIT.h2b}`} /></h2>
          <p className="n-lede">{UNIT.body}</p>
        </Glass>
      </div>
    </section>
  );
}
