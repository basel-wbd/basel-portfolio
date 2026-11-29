"use client";
import { useEffect, useRef, useState } from "react";
import { meta } from "../../content/site";

type Inertable = HTMLElement & { inert: boolean };

// The nav is an index: a quiet bar, and a full-screen list of chapters.
export function Navbar({ links }: { links: { label: string; href: string }[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the menu is open: page content is inert, focus stays inside the
  // menu and its Close button, Escape closes, and focus returns on close.
  useEffect(() => {
    if (!open) return;
    const page = Array.from(document.querySelectorAll<HTMLElement>("main, footer")) as Inertable[];
    page.forEach((el) => (el.inert = true));
    document.body.style.overflow = "hidden";
    menu.current?.querySelector<HTMLElement>("a[href]")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const items = [
        ...Array.from(menu.current?.querySelectorAll<HTMLElement>("a[href]") ?? []),
        toggle.current!,
      ];
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);

    const button = toggle.current;
    return () => {
      page.forEach((el) => (el.inert = false));
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      button?.focus({ preventScroll: true });
    };
  }, [open]);

  const bar =
    "inline-flex items-center min-h-11 text-sm transition-colors hover:text-[var(--accent)]";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled && !open
            ? "bg-[color-mix(in_srgb,var(--bg)_90%,transparent)] backdrop-blur-md border-b border-[var(--border)]"
            : "bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto w-full max-w-7xl px-6 md:px-12 h-16 flex items-center justify-between"
        >
          <a
            href="#"
            onClick={() => setOpen(false)}
            className="inline-flex items-center min-h-11 text-xs uppercase tracking-[0.2em] hover:text-[var(--accent)] transition-colors"
            aria-label="Home"
          >
            {meta.name}
          </a>

          <div className="flex items-center gap-6">
            {meta.resumePdfPath && (
              <a
                href={meta.resumePdfPath}
                download
                className={`${bar} min-w-11 justify-center hidden sm:inline-flex`}
              >
                CV
              </a>
            )}
            <button
              ref={toggle}
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="index-menu"
              className={`${bar} min-w-11 justify-center uppercase tracking-[0.2em] text-xs`}
            >
              {open ? "Close" : "Index"}
            </button>
          </div>
        </nav>
      </header>

      <div
        ref={menu}
        id="index-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Index"
        className="menu"
        data-open={open ? "true" : undefined}
      >
        <ul className="mx-auto w-full max-w-7xl px-6 md:px-12 pt-28 pb-10">
          {links.map((l) => (
            <li key={l.href} className="border-t border-[var(--border)] last:border-b">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="menu-link flex items-center min-h-11 py-3 md:py-4 font-display text-[2.25rem] sm:text-5xl md:text-6xl leading-none tracking-tight hover:text-[var(--accent)] transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mx-auto w-full max-w-7xl px-6 md:px-12 flex flex-wrap gap-x-8 text-sm text-[var(--text-muted)]">
          <a href={`mailto:${meta.email}`} className={bar}>
            {meta.email}
          </a>
          {meta.resumePdfPath && (
            <a href={meta.resumePdfPath} download className={bar}>
              CV
            </a>
          )}
        </div>
      </div>
    </>
  );
}
