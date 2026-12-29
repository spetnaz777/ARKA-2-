/* The apps on one big wheel: drag it, press an icon or use the arrow keys, and the next app swings
   to the front while the forest, the giant name and the words change with it. Adapted from
   "Product Wheel Hero" by @lousens on 21st.dev. Styles: night.css, "The app wheel". */
import { useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { APPS } from "../content/builds";
import { Points, photoVars } from "./kit";
import { Wire } from "./Wire";

/** One word, one forest and one sentence each. */
const LOOK: Record<string, { word: string; photo: number; line: string }> = {
  nordy: { word: "Nordy", photo: 64, line: "A habit and focus app for iPhone, told as a Viking saga." },
  "caspian-crm": { word: "Caspian", photo: 12, line: "The whole of a luxury cleaning company in one private app, on iPhone and on the web." },
  "caspian-quote": { word: "Quote", photo: 22, line: "A private iPhone app that prices a cleaning visit while you are still in the home." },
};
const STEP = 13.5; // the same as --step
const N = APPS.length;
const mod = (n: number) => ((n % N) + N) % N;
const v = (o: Record<string, string | number>) => o as CSSProperties;

export function AppWheel() {
  const root = useRef<HTMLDivElement>(null);
  const press = useRef<{ x: number; id: number; time: number; moved: boolean } | null>(null);
  const skip = useRef(false);
  // counts on past the last app, so the wheel never spins back to the start
  const [turn, setTurn] = useState(0);
  const at = mod(turn);
  const on = (i: number) => (i === at ? "" : undefined);
  /** Takes the shorter way round. */
  const pick = (i: number) => { let d = mod(i - at); if (d > N / 2) d -= N; setTurn(turn + d); };

  const width = () => (root.current?.offsetWidth ?? 800) * (root.current && root.current.offsetWidth < 900 ? 0.62 : 0.42);
  const down = (e: PointerEvent) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest("[data-control]")) return;
    press.current = { x: e.clientX, id: e.pointerId, time: e.timeStamp, moved: false };
  };
  const move = (e: PointerEvent) => {
    const s = press.current;
    if (!s || s.id !== e.pointerId) return;
    const dx = e.clientX - s.x;
    if (!s.moved && Math.abs(dx) > 6) { s.moved = true; root.current?.setAttribute("data-dragging", ""); root.current?.setPointerCapture(e.pointerId); }
    if (s.moved) root.current?.style.setProperty("--drag", `${(dx / width()) * STEP}deg`);
  };
  const up = (e: PointerEvent) => {
    const s = press.current;
    press.current = null;
    if (!s?.moved) return;
    root.current?.removeAttribute("data-dragging");
    root.current?.style.setProperty("--drag", "0deg");
    skip.current = true; // the click that ends a drag must not choose an app
    setTimeout(() => (skip.current = false), 0);
    if (e.type === "pointercancel") return;
    const dx = e.clientX - s.x, speed = dx / Math.max(1, e.timeStamp - s.time);
    setTurn(turn + (Math.round(-dx / width()) || (Math.abs(dx) > 34 && Math.abs(speed) > 0.3 ? -Math.sign(dx) : 0)));
  };
  const key = (e: KeyboardEvent) => {
    const by = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!by) return;
    e.preventDefault();
    setTurn(turn + by);
    (e.currentTarget.children[mod(turn + by)] as HTMLElement).focus({ preventScroll: true });
  };
  const click = (e: MouseEvent) => { if (skip.current) { skip.current = false; e.preventDefault(); e.stopPropagation(); } };

  return (
    <section className="aw" data-sec="" id="apps" aria-labelledby="apps-h">
      <h2 id="apps-h" className="sr-only">Apps we designed and built</h2>
      <div ref={root} className="aw__hero" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onClickCapture={click}>
        <div className="aw__bg n-photo" data-lazy="" aria-hidden="true">
          {APPS.map((a, i) => <i key={a.slug} className="n-photo__img" data-app={a.slug} data-on={on(i)} style={photoVars(LOOK[a.slug].photo)} />)}
        </div>
        <Wire jog={[20, 60]} />
        <p key={at} className="aw__word" aria-hidden="true" style={v({ "--len": LOOK[APPS[at].slug].word.length })} data-app={APPS[at].slug}>
          {[...LOOK[APPS[at].slug].word].map((l, i) => <span key={i} style={v({ "--i": i })}>{l}</span>)}
        </p>
        <div className="aw__stage" aria-hidden="true">
          {[-2, -1, 0, 1, 2].map((off) => {
            const slot = turn + off, a = APPS[mod(slot)];
            return (
              <div key={slot} className="aw__spoke" style={v({ "--at": off, zIndex: off === 0 ? 1 : 0 })}>
                <button type="button" tabIndex={-1} className="aw__item" data-front={off === 0 ? "" : undefined} onClick={() => off && setTurn(slot)}>
                  <span className="aw__float">
                    <picture>
                      <source type="image/avif" srcSet={`/media/apps/${a.slug}-640.avif 640w, /media/apps/${a.slug}-1200.avif 1200w`} sizes="(max-width: 899px) 420px, 680px" />
                      <img src={`/media/apps/${a.slug}-640.webp`} srcSet={`/media/apps/${a.slug}-640.webp 640w, /media/apps/${a.slug}-1200.webp 1200w`} sizes="(max-width: 899px) 420px, 680px" alt="" width={1200} height={1200} loading="lazy" decoding="async" draggable={false} />
                    </picture>
                  </span>
                </button>
              </div>
            );
          })}
        </div>
        <div className="n-wrap aw__in">
          <div className="aw__stack aw__copy" aria-live="polite">
            {APPS.map((a, i) => (
              <div key={a.slug} data-on={on(i)}>
                <h3>{a.title}</h3>
                <p>{LOOK[a.slug].line}</p>
              </div>
            ))}
          </div>
          <div className="aw__foot">
            <div className="aw__pick" role="radiogroup" aria-label="Choose an app" data-control="" onKeyDown={key}>
              {APPS.map((a, i) => (
                <button key={a.slug} type="button" role="radio" aria-checked={i === at} aria-label={a.name} tabIndex={i === at ? 0 : -1} onClick={() => pick(i)}>
                  <img src={`/media/${a.slug}/icon-192.webp`} alt="" width={192} height={192} loading="lazy" decoding="async" draggable={false} />
                </button>
              ))}
            </div>
            <div className="aw__stack aw__act" data-control="">
              {APPS.map((a, i) => (
                <div key={a.slug} data-on={on(i)}>
                  <a className="lq n-btn" href={`/work/${a.slug}`} aria-label={`About the build of ${a.name}`}>About the build</a>
                  {a.url
                    ? <a className="n-solid n-btn" href={a.url} target="_blank" rel="noopener">See it on the App Store</a>
                    : <a className="n-solid n-btn" href={`/contact?demo=${a.slug}#form-h`}>Request a demo</a>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="n-wrap aw__stack aw__points">
        {APPS.map((a, i) => <div key={a.slug} data-on={on(i)}><Points items={a.points} /></div>)}
      </div>
    </section>
  );
}
