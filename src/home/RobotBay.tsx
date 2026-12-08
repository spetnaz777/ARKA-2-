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
    const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string }; deviceMemory?: number };
    if (nav.connection?.saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    // Phones: a still of the unit (.robot__poster) stands in from the start.
    // The live scene is ~2.5 MB and several seconds of main-thread work on a
    // mid-range phone, so it loads only once the visitor stops on the bay
    // (half of it on screen, no scrolling for 1.2 s), never in the middle of a
    // scroll, and not at all on slow connections or low-memory phones.
    if (window.matchMedia("(hover: none) and (max-width: 900px)").matches) {
      const slow = /(^|-)(2g|3g)$/.test(nav.connection?.effectiveType ?? "") || (nav.deviceMemory ?? 8) < 4;
      if (slow) return;
      let t = 0;
      let seen = false;
      const arm = () => {
        window.clearTimeout(t);
        if (seen) t = window.setTimeout(wake, 1200);
      };
      const io = new IntersectionObserver(
        ([e]) => {
          seen = !!e && e.isIntersecting && e.intersectionRatio >= 0.5;
          arm();
        },
        { threshold: [0, 0.5] },
      );
      const stop = () => {
        io.disconnect();
        window.removeEventListener("scroll", arm);
        window.clearTimeout(t);
      };
      const wake = () => {
        stop();
        setOn(true);
      };
      io.observe(el);
      window.addEventListener("scroll", arm, { passive: true });
      return stop;
    }
    // load the 3D scene while the page is idle (not mid-scroll), or as soon
    // as the bay comes near, whichever happens first
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const desktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let idle = 0;
    if (desktop) {
      const t = window.setTimeout(() => {
        if (w.requestIdleCallback) idle = w.requestIdleCallback(() => setOn(true), { timeout: 4000 });
        else setOn(true);
      }, 2500);
      idle = t;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setOn(true);
          io.disconnect();
        }
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(idle);
    };
  }, []);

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
          <div ref={stage} className={`robot__stage${live ? " is-live" : ""}`} role="img" aria-label="ARKA Unit-01, a 3D robot that turns to follow your pointer">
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
              <span className="mono robot__tag robot__tag--r">Tracking pointer</span>
            </span>
          </div>
        </Card>
      </div>
    </section>
  );
}
