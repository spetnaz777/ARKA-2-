/* Chapter 02 of the homepage story: after "what we build", the visitor
   meets the unit. A 3D robot (Spline) that follows the cursor inside a
   dark Liquid Glass bay with HUD corners, a scan line and a pointer
   spotlight. The panel stays dark in both themes, like a lit display. */
import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { LiquidLink } from "@/components/ui/liquid-glass-link";
import { CONTACT_URL, UNIT } from "./content";
import { scrollToHash } from "./Nav";

const RobotStage = lazy(() => import("./RobotStage"));

/* If the 3D runtime fails (no WebGL, blocked script, bad network) the bay
   falls back to its standby state instead of taking the page down. */
class StageGuard extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {}
  render() {
    return this.state.failed ? <span className="robot__idle mono">Unit // standby</span> : this.props.children;
  }
}

export function RobotBay({ marker }: { marker: React.ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [still, setStill] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    // A still of the unit (.robot__poster) stands in from the start. The live
    // scene is ~2 MB, then a main-thread compile (shaders, wasm) that froze a
    // mid-range phone for over 30 s and a desktop for ~1-2 s (measured Dec 2026).
    // So phones, tablets, slow or low-memory devices and reduced motion keep
    // the still for good, and a desktop wakes the unit only when the visitor
    // points at it (a real mouse move over the bay, not the page scrolling
    // under a resting pointer), never mid-scroll or in the background.
    const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string }; deviceMemory?: number };
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches && window.innerWidth > 900;
    const slow = !!nav.connection?.saveData || /(^|-)(2g|3g)$/.test(nav.connection?.effectiveType ?? "") || (nav.deviceMemory ?? 8) < 4 || (navigator.hardwareConcurrency || 8) < 4;
    if (!mouse || slow || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    let t = 0;
    let scrolled = 0;
    const onScroll = () => {
      scrolled = performance.now();
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || (!e.movementX && !e.movementY) || performance.now() - scrolled < 300) return;
      if (!t) t = window.setTimeout(wake, 220);
    };
    const onLeave = () => {
      window.clearTimeout(t);
      t = 0;
    };
    const stop = () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(t);
    };
    const wake = () => {
      stop();
      setOn(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return stop;
  }, []);
  const status = live ? "Tracking pointer" : on ? "Waking unit" : still ? "Standing by" : "Point to wake";

  return (
    <section className="hs" aria-labelledby="unit-h">
      <span id="unit" className="anchor" />
      {marker}
      <div className="hs__body">
        <Card className="pl sD robot">
          <div className="robot__copy">
            <span className="mono robot__status"><i aria-hidden="true" />{UNIT.status}</span>
            <h2 id="unit-h">{UNIT.h2a}<br /><span>{UNIT.h2b}</span></h2>
            <p>{UNIT.body}</p>
            <ul className="robot__read" aria-label="What the unit does">
              {UNIT.readouts.map((r) => (
                <li key={r.k}><span className="mono">{r.k}</span>{r.v}</li>
              ))}
            </ul>
            <div className="brow">
              <LiquidLink size="xl" className="lq" href={CONTACT_URL}>{UNIT.cta}</LiquidLink>
              <a className="robot__more" href="#services" onClick={scrollToHash}>{UNIT.more}</a>
            </div>
          </div>
          <div ref={stage} className={`robot__stage${live ? " is-live" : ""}`} role="img" aria-label={live ? "ARKA Unit-01, a 3D robot that turns to follow your pointer" : "ARKA Unit-01, the AI unit"}>
            <span className="robot__glow" aria-hidden="true" />
            <span className="robot__grid" aria-hidden="true" />
            <span className="robot__poster" aria-hidden="true" />
            {on && (
              <StageGuard>
                <Suspense fallback={<span className="loader" />}>
                  <RobotStage onReady={() => setLive(true)} />
                </Suspense>
              </StageGuard>
            )}
            {(still || !on) && <span className="robot__idle mono">{still ? "Unit // standby" : "Unit // booting"}</span>}
            <span aria-hidden="true">
              <span className="robot__c robot__c--tl" /><span className="robot__c robot__c--tr" />
              <span className="robot__c robot__c--bl" /><span className="robot__c robot__c--br" />
              <span className="robot__scan" />
              <span className="mono robot__tag robot__tag--l">UNIT-01 // ARKA</span>
              <span className="mono robot__tag robot__tag--r">{status}</span>
            </span>
          </div>
        </Card>
      </div>
    </section>
  );
}
