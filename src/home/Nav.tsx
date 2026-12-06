import { useEffect, useRef, useState } from "react";
import { CONTACT_URL, NAV, PHONE, PHONE_HREF } from "./content";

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

export function Nav() {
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
      <a className="hnav__mark dune" href="#top" onClick={scrollToHash} aria-label="ARKA, back to top">ARKA</a>
      <nav className="hnav__links" aria-label="Primary">
        {NAV.map((n) => (
          <a key={n.href} className="nl" href={n.href} onClick={scrollToHash}>{n.label}</a>
        ))}
      </nav>
      <div className="hnav__end">
        <a className="hb hb--sm hb--glass glass-live hm" href={CONTACT_URL}>Book a call</a>
        <button
          ref={btn}
          type="button"
          className="hnav__menu glass-live mob"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="hmenu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 9h16M8 15h12" />}
          </svg>
        </button>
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
