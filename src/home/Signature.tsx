/* The story's last frame: ARKA printed in halftone dots (the Six Side
   wordmark footer, re-set in ARKA's Dune face). Dots part around the
   pointer and a click sends a shock ring through the word. Follows the
   theme switch. */
import { useEffect, useState } from "react";
import HalftoneWordmarkFooter from "@/components/ui/halftone-wordmark-footer";
import { EMAIL, PHONE, PHONE_HREF } from "./content";

const PALETTE = {
  dark: { background: "#000000", ink: "#f5f5f7", warm: "#9fb4ff" },
  light: { background: "#f4f4f6", ink: "#0c0d0f", warm: "#c9822f" },
};

const COLUMNS = [
  { title: "Navigate", links: [{ label: "Services", href: "#services" }, { label: "The unit", href: "#unit" }, { label: "Work", href: "#work" }, { label: "Process", href: "#process" }] },
  { title: "Studio", links: [{ label: "Journal", href: "/blog" }, { label: "Contact", href: "/contact" }, { label: "Privacy", href: "/privacy" }, { label: "Terms", href: "/terms" }] },
  { title: "Signal", links: [{ label: PHONE, href: PHONE_HREF }, { label: EMAIL, href: `mailto:${EMAIL}` }] },
];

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
    <div className="sig">
      <HalftoneWordmarkFooter
        wordmark="ARKA"
        label="ARKA — AI Consulting & Automation"
        meta="© 2026 · Toronto / GTA · Worldwide"
        columns={COLUMNS}
        backToTop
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
    </div>
  );
}
