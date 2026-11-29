"use client";
import { useState } from "react";

// Slow ticker of focus areas. The words are also in the page copy, so the
// track is hidden from assistive tech; the pause control is not.
export function Marquee({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false);
  if (items.length === 0) return null;
  const row = [...items, ...items];
  return (
    <div className="marquee" data-paused={paused ? "true" : undefined}>
      <div className="marquee-band -mx-6 md:-mx-12 border-y border-[var(--border)] py-4">
        <div aria-hidden="true" className="marquee-track">
          {row.map((item, i) => (
            <span key={i} className="marquee-item">
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="marquee-toggle flex justify-end">
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-pressed={paused}
          aria-label={paused ? "Play ticker" : "Pause ticker"}
          className="inline-flex items-center min-h-11 -mr-3 px-3 text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}
