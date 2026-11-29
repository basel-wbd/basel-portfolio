"use client";
import { useEffect, useRef, useState } from "react";

type Beat = { text: string; href?: string };

// One sentence, pinned while you scroll. Each beat lights in turn and, where it
// has an href, becomes the doorway to the chapter that proves it.
// Without JS or with reduced motion every beat is lit and nothing is pinned.
export function Prologue({ beats }: { beats: Beat[] }) {
  const ref = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(beats.length - 1);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.live = "true";

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 1;
      setLit(Math.min(beats.length - 1, Math.floor(p * beats.length)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      delete el.dataset.live;
    };
  }, [beats.length]);

  return (
    <section ref={ref} id="prologue" aria-label="Prologue" className="prologue">
      <div className="prologue-pin">
        <p className="font-display text-[2.25rem] sm:text-6xl lg:text-[4.5rem] leading-[1.08] tracking-tight max-w-[22ch] sm:max-w-[24ch]">
          {beats.map((b, i) => {
            const on = i <= lit;
            const inner = b.href ? (
              <a
                href={b.href}
                className="underline underline-offset-[0.14em] decoration-[1px] decoration-[var(--text-muted)] hover:decoration-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                {b.text}
              </a>
            ) : (
              b.text
            );
            return (
              <span key={i} className="beat" data-lit={on ? "true" : undefined}>
                {inner}{" "}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
