/* Dark / white switch. See src/lib/theme.ts for how the page changes over. */
import { useEffect, useState } from "react";
import { current, flip, follow, warm, type Theme } from "../lib/theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    const read = () => setTheme(current());
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-t"] });
    const stop = follow();
    return () => { mo.disconnect(); stop(); };
  }, []);
  return (
    <button type="button" className="tgl" onPointerDown={warm} onClick={(e) => flip(e.currentTarget)} aria-label={theme === "dark" ? "Switch to white theme" : "Switch to dark theme"}>
      <span className="tgl__track" aria-hidden="true">
        <span className="tgl__knob" />
        <svg className="tgl__i tgl__i--moon" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.500Z" /></svg>
        <svg className="tgl__i tgl__i--sun" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      </span>
    </button>
  );
}
