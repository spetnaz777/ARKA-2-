/* Loaded only when the unit bay scrolls near: the Spline runtime is large,
   so it never competes with the first paint. The scene renders only while
   the bay is on screen (paused otherwise, so scrolling elsewhere stays at
   full frame rate), and its look-at follows the pointer anywhere on the
   page. */
import { Suspense, lazy, useEffect, useRef } from "react";
import type { Application } from "@splinetool/runtime";
import { Spotlight } from "@/components/ui/spotlight";

const Spline = lazy(() => import("@splinetool/react-spline"));

export default function RobotStage({ onReady }: { onReady?: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const app = useRef<Application | null>(null);
  const onScreen = useRef(true);

  useEffect(() => {
    const host = wrap.current?.closest<HTMLElement>(".robot");
    if (!host) return;
    const io = new IntersectionObserver(([e]) => {
      onScreen.current = !!e?.isIntersecting;
      const a = app.current;
      if (!a) return;
      if (onScreen.current) a.play();
      else a.stop();
    });
    io.observe(host);
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => io.disconnect();
    let raf = 0;
    let last: PointerEvent | null = null;
    const send = () => {
      raf = 0;
      const canvas = wrap.current?.querySelector("canvas");
      if (!canvas || !last || !onScreen.current || last.target === canvas) return;
      canvas.dispatchEvent(new PointerEvent("pointermove", { clientX: last.clientX, clientY: last.clientY, pointerType: "mouse", bubbles: true }));
      canvas.dispatchEvent(new MouseEvent("mousemove", { clientX: last.clientX, clientY: last.clientY, bubbles: true }));
    };
    const move = (e: PointerEvent) => {
      last = e;
      if (!raf) raf = requestAnimationFrame(send);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div ref={wrap} className="robot__fill">
      <Spotlight className="robot__spot" size={420} />
      <Suspense fallback={<span className="loader" />}>
        <Spline
          scene="/media/spline/arka-unit.splinecode"
          className="robot__canvas"
          renderOnDemand
          onLoad={(a) => {
            app.current = a;
            if (!onScreen.current) a.stop();
            onReady?.();
          }}
        />
      </Suspense>
    </div>
  );
}
