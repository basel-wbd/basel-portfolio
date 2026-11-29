"use client";
import { useEffect, useRef } from "react";

// Content is visible by default. Only once this runs in the browser is an
// element below the fold "armed" (hidden), and it is shown again as it scrolls
// into view. If the page's JavaScript never loads, nothing is ever hidden.
export function ScrollReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number; // ms, for staggering siblings
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Already on screen (or above it): never hide it.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    el.classList.add("is-armed");
    const show = () => el.classList.add("is-visible");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show();
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    // Safety net: whatever happens, nothing stays hidden.
    const timer = window.setTimeout(show, 6000);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
