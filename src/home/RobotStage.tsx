/* Loaded only when the unit bay scrolls near: the Spline runtime is large,
   so it never competes with the first paint. The scene's look-at reacts to
   pointer events on its own canvas, so while the bay is on screen, pointer
   movement anywhere on the page is forwarded to it: the unit keeps watching
   you while you read. */
import { useEffect, useRef } from "react";
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";

export default function RobotStage() {
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = wrap.current?.closest<HTMLElement>(".robot");
    if (!host || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let onScreen = false;
    let raf = 0;
    let last: PointerEvent | null = null;
    const io = new IntersectionObserver(([e]) => (onScreen = !!e?.isIntersecting));
    io.observe(host);
    const send = () => {
      raf = 0;
      const canvas = wrap.current?.querySelector("canvas");
      if (!canvas || !last || !onScreen) return;
      if (last.target === canvas) return; // the canvas already has it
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
      <SplineScene scene="/media/spline/arka-unit.splinecode" className="robot__canvas" />
    </div>
  );
}
