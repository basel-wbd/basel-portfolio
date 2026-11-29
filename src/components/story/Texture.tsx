"use client";
import { useEffect } from "react";

// An embossed relief of dots and curves (public/texture.webp) fixed behind the
// page. It drifts slowly against the scroll, which gives it depth, and catches
// more light around the cursor. Reduced motion keeps it still and unlit.
export function Texture() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    let raf = 0;
    let x = -9999;
    let y = -9999;

    const apply = () => {
      raf = 0;
      const max = root.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      root.style.setProperty("--tex-y", `${((0.5 - p) * 200).toFixed(1)}px`);
      root.style.setProperty("--mx", `${x}px`);
      root.style.setProperty("--my", `${y}px`);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      x = e.clientX;
      y = e.clientY;
      queue();
    };
    const onLeave = () => {
      x = y = -9999;
      queue();
    };

    apply();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="texture">
      <div className="texture-art" />
      <div className="texture-lit">
        <div className="texture-art" />
      </div>
    </div>
  );
}
