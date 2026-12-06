import { useEffect, useRef, useState } from "react";
import { CONTACT_URL, NAV, PHONE, PHONE_HREF } from "./content";
import { useRouter } from "../lib/router";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { LiquidLink } from "@/components/ui/liquid-glass-link";

/* Smooth scroll for in-page links. The global stylesheet forces
   scroll-behavior:auto (for the wheel smoother), so do it here. */
export function scrollToHash(e: React.MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute("href") || "";
  if (!href.startsWith("#")) return;
  const el = document.getElementById(href.slice(1));
  if (!el) return;
  e.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", href);
}

type Theme = "dark" | "light";
const THEME_KEY = "arka-theme";

/* Dark / white switch. The head script applies the saved choice (or
   ?theme=) before first paint, so this only reads and flips it. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    setTheme(document.documentElement.getAttribute("data-t") === "light" ? "light" : "dark");
  }, []);
  const flip = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.setAttribute("data-t", next);
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "light" ? "#f4f4f6" : "#000000");
      setTheme(next);
    };
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* private mode: the switch still works for this page view */
    }
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !reduce) doc.startViewTransition(apply);
    else apply();
  };
  const toLight = theme === "dark";
  return (
    <button
      type="button"
      className={`tgl glass-live ${className}`}
      onClick={flip}
      aria-label={toLight ? "Switch to white theme" : "Switch to dark theme"}
      title={toLight ? "White theme" : "Dark theme"}
    >
      <span className="tgl__track" aria-hidden="true">
        <span className="tgl__knob" />
        <svg className="tgl__i tgl__i--moon" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" /></svg>
        <svg className="tgl__i tgl__i--sun" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      </span>
    </button>
  );
}


export function Nav() {
  const { path } = useRouter();
  const cur = (href: string) => path === href || path.startsWith(href + "/");
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !btn.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <header className="hnav">
      <a className="hnav__mark dune" href="/" aria-label="ARKA home">ARKA</a>
      <nav className="hnav__links" aria-label="Primary">
        {NAV.map((n) => (
          <a key={n.href} className="nl" href={n.href} aria-current={cur(n.href) ? "page" : undefined}>{n.label}</a>
        ))}
      </nav>
      <div className="hnav__end">
        <ThemeToggle />
        <LiquidLink size="sm" className="lq lq--sm hm" href={CONTACT_URL}>Book a call</LiquidLink>
        <LiquidButton
          ref={btn}
          type="button"
          size="icon"
          className="lq hnav__menu mob"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="hmenu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 9h16M8 15h12" />}
          </svg>
        </LiquidButton>
      </div>
      <nav id="hmenu" ref={panel} className="pl sO hmenu" aria-label="Mobile" hidden={!open}>
        <span className="mono hmenu__label">Menu // Navigation</span>
        {NAV.map((n) => (
          <a
            key={n.href}
            className="hmenu__a"
            href={n.href}
            onClick={(e) => {
              setOpen(false);
              scrollToHash(e);
            }}
          >
            {n.label}
          </a>
        ))}
        <a className="hmenu__a hmenu__a--cta" href={CONTACT_URL}>Book a free strategy call</a>
        <a className="mono hmenu__tel" href={PHONE_HREF}>{PHONE}</a>
      </nav>
    </header>
  );
}
