/* Chapter 00, right after the hero: A R K A printed in halftone dots (the Six Side
   wordmark footer, re-set in ARKA's Dune face). Dots part around the
   pointer and a click sends a shock ring through the word. Follows the
   theme switch. */
import { useEffect, useState } from "react";
import HalftoneWordmarkFooter from "@/components/ui/halftone-wordmark-footer";

const PALETTE = {
  dark: { background: "#000000", ink: "#f5f5f7", warm: "#9fb4ff" },
  light: { background: "#f5f6f8", ink: "#0d0f12", warm: "#6f86b8" },
};


export function Signature() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const html = document.documentElement;
    const read = () => setTheme(html.getAttribute("data-t") === "light" ? "light" : "dark");
    read();
    const mo = new MutationObserver(read);
    mo.observe(html, { attributes: true, attributeFilter: ["data-t"] });
    const mq = window.matchMedia("(max-width: 640px)");
    const sm = () => setSmall(mq.matches);
    sm();
    mq.addEventListener("change", sm);
    return () => {
      mo.disconnect();
      mq.removeEventListener("change", sm);
    };
  }, []);

  return (
    <section className="sig sig--band" aria-label="ARKA">
      <p className="mono sig__cap" aria-hidden="true"><span>00 // Identity</span><span className="hm">Move to disturb the signal · click to send a pulse</span></p>
      <HalftoneWordmarkFooter
        wordmark="A R K A"
        label=""
        meta=""
        columns={[]}
        backToTop={false}
        palette={PALETTE[theme]}
        dotGap={small ? 4 : 6}
        radius={small ? 70 : 100}
        align="center"
        gap="clamp(36px, 6vw, 96px)"
        grain={0.35}
        fontFamily={'"Dune Rise", Anurati, sans-serif'}
        fontWeight={400}
        monoFamily={'"Geist Mono", ui-monospace, Menlo, monospace'}
        className="sig__band"
      />
    </section>
  );
}
