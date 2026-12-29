/* The n8n system, drawn as what it is: a circuit. On wide screens the
   workflows sit on one board and a signal walks through them; on phones they
   are a list on a single wire. Pick one to read its job. */
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { FLOWS } from "../content/builds";
import { Glass } from "./glass";
import { Head } from "./kit";
import { Wire } from "./Wire";

/* the wire that leads into each workflow */
const WIRES = ["M0 170 H4", "M193 170 H304", "M496 170 H604", "M796 170 H984", "M400 204 V270 L440 310 H454", "M700 204 V270 L740 310 H754", "M1103 204 V276"];

export function Circuit({ title = "An n8n system we built.", lede = "Seven workflows find new business, write the emails and handle the replies. Pick one to see its job.", more = true }: { title?: string; lede?: string; more?: boolean }) {
  const [on, setOn] = useState(0);
  const board = useRef<HTMLDivElement>(null);
  const held = useRef(false);
  const reading = useRef(false);
  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches) return;
    let t = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(t);
      if (e.isIntersecting) t = window.setInterval(() => { if (!held.current && !reading.current) setOn((n) => (n + 1) % FLOWS.length); }, 3400);
    }, { threshold: 0.5 });
    io.observe(board.current!);
    return () => { io.disconnect(); window.clearInterval(t); };
  }, []);
  // opening one closes another above it on phones: keep the tapped one under the finger
  const pick = (i: number, el: HTMLElement) => {
    held.current = true;
    const y = el.getBoundingClientRect().top;
    flushSync(() => setOn(i));
    const d = el.getBoundingClientRect().top - y;
    if (Math.abs(d) > 1) window.scrollBy({ top: d, behavior: "instant" });
  };
  return (
    <section className="n-band n-dark c" data-sec="" id="n8n" aria-labelledby="n8n-h">
      <div className="n-bg" data-scene=""><span className="n-grid" /><Wire jog={[26, 70]} /></div>
      <div className="n-wrap n-band__in">
        <Head id="n8n-h" title={title} lede={lede} />
        <div ref={board} className="c-board" onPointerEnter={() => (reading.current = true)} onPointerLeave={() => (reading.current = false)} onFocus={() => (reading.current = true)} onBlur={() => (reading.current = false)}>
          <span className="c-plate" aria-hidden="true"><i /></span>
          <svg className="c-wires" viewBox="0 0 1200 380" aria-hidden="true">
            {WIRES.map((d, i) => <path key={d} d={d} />)}
            <path d="M700 136 V100 L740 60 H800" /><circle cx="804" cy="60" r="4" />
            <path key={on} className="c-sig" d={WIRES[on]} pathLength={1} />
          </svg>
          <p className="c-out">Someone wants to book.<br />A person is alerted.</p>
          <ol>
            {FLOWS.map((f, i) => (
              <li key={f.t} className={i === on ? "is-on" : ""} style={{ ["--x" as string]: f.x / 12, ["--y" as string]: f.y / 3.8 }}>
                <Glass as="button" type="button" className="c-node" aria-expanded={i === on} aria-controls={`flow-${i}`} onClick={(e: React.MouseEvent<HTMLElement>) => pick(i, e.currentTarget)}><i aria-hidden="true" /><b>{f.t}</b></Glass>
                <p id={`flow-${i}`}>{f.d}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="c-foot">
          <p>Built for a service company in the GTA on self-hosted n8n, with Supabase as its memory and OpenAI to read and write.</p>
          {more && <a className="gx-flat" href="/work/n8n-outreach-system">See how it works</a>}
        </div>
      </div>
    </section>
  );
}
