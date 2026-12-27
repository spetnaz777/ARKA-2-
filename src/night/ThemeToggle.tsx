/* Dark / white switch. The head script applies the saved choice (or ?theme=)
   before first paint, so this only reads and flips it. */
import { useEffect, useState } from "react";

type Theme = "dark" | "light";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => setTheme(document.documentElement.getAttribute("data-t") === "light" ? "light" : "dark"), []);
  const flip = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.setAttribute("data-t", next);
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#f5f6f8" : "#000000");
      setTheme(next);
    };
    try { localStorage.setItem("arka-theme", next); } catch { /* private mode: still works for this page view */ }
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) doc.startViewTransition(apply);
    else apply();
  };
  return (
    <button type="button" className="tgl" onClick={flip} aria-label={theme === "dark" ? "Switch to white theme" : "Switch to dark theme"}>
      <span className="tgl__track" aria-hidden="true">
        <span className="tgl__knob" />
        <svg className="tgl__i tgl__i--moon" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.500Z" /></svg>
        <svg className="tgl__i tgl__i--sun" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      </span>
    </button>
  );
}
