/* A R K A printed in halftone dots, in ARKA's Dune face, above the footer. Dots part around the
   pointer and a click sends a shock ring through the word. Follows the
   theme switch. */
import { Wire } from "./Wire";
import { useEffect, useState } from "react";
import HalftoneWordmarkFooter from "@/components/ui/halftone-wordmark-footer";

const PALETTE = {
  dark: { background: "#000000", ink: "#f5f5f7", warm: "#a6d3b4" },
  light: { background: "#f1f5f0", ink: "#0d0f12", warm: "#3f8a61" },
};


export function Wordmark() {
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
    <section className="n-sig" data-sec="" aria-label="ARKA">
      <div className="n-bg" data-scene=""><Wire jog={[30, 72]} /></div>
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
        monoFamily={'-apple-system, sans-serif'}
        className="n-sig__band"
      />
    </section>
  );
}
