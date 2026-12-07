import { Suspense, lazy, useEffect, useState } from "react";

/* The black-and-white "Silk" shader (components/ui/bw-liquid) as a quiet,
   fixed backdrop behind every inner page. It mounts after the page has
   painted (idle), fades in at low opacity under the content, pauses when
   the tab is hidden, and is skipped for reduced motion or Save-Data. */
const ShaderBackground = lazy(() => import("./ui/bw-liquid-lite").then((m) => ({ default: m.ShaderBackgroundLite })));

export function LiquidBackdrop() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // a full-screen shader costs every frame; phones and touch screens skip it
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 901px)").matches) return;
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const go = () => setOn(true);
    if (w.requestIdleCallback) w.requestIdleCallback(go, { timeout: 2500 });
    else window.setTimeout(go, 1200);
  }, []);
  if (!on) return null;
  return (
    <div className="v8__liquid" aria-hidden="true">
      <Suspense fallback={null}>
        <ShaderBackground />
      </Suspense>
    </div>
  );
}
