/* The unit. A still stands in from the start; the live 3D scene (about 2 MB
   and a long compile) only wakes on a desktop, when a real pointer moves over
   it. Phones, slow devices and reduced motion keep the still. */
import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import { UNIT } from "../home/content";
import { Checks, Words } from "./kit";

const RobotStage = lazy(() => import("../home/RobotStage"));

/* If the 3D scene fails, the still simply stays. */
class Guard extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() {}
  render() { return this.state.failed ? null : this.props.children; }
}

export function Unit() {
  const stage = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = stage.current;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string }; deviceMemory?: number };
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches && window.innerWidth > 900;
    const slow = !!nav.connection?.saveData || /(^|-)(2g|3g)$/.test(nav.connection?.effectiveType ?? "") || (nav.deviceMemory ?? 8) < 4 || (navigator.hardwareConcurrency || 8) < 4;
    if (!el || !mouse || slow || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t = 0, scrolled = 0;
    const onScroll = () => { scrolled = performance.now(); };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || (!e.movementX && !e.movementY) || performance.now() - scrolled < 300) return;
      if (!t) t = window.setTimeout(() => { stop(); setOn(true); }, 220);
    };
    const onLeave = () => { window.clearTimeout(t); t = 0; };
    const stop = () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(t);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return stop;
  }, []);
  return (
    <section className="n-unit n-dark robot" aria-labelledby="unit-h">
      <div className="n-wrap">
        <div ref={stage} className={`robot__stage${live ? " is-live" : ""}`} role="img" aria-label={live ? "The ARKA unit, a 3D robot that turns to follow your pointer" : "The ARKA unit, a robot with a mirrored face"}>
          <span className="robot__poster" />
          {on && <Guard><Suspense fallback={null}><RobotStage onReady={() => setLive(true)} /></Suspense></Guard>}
        </div>
        <div className="n-unit__c">
          <div className="n-head">
            <h2 id="unit-h" className="n-words"><Words text={`${UNIT.h2a} ${UNIT.h2b}`} /></h2>
            <p className="n-lede n-rise">{UNIT.body}</p>
          </div>
          <Checks items={["Answers every lead, day and night", "Books straight into your calendar", "Keeps your inbox, CRM and sheets in sync"]} />
        </div>
      </div>
    </section>
  );
}
