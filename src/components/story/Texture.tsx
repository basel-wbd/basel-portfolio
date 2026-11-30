"use client";
import { useEffect, useRef } from "react";

// A faint ASCII engraving fixed behind the page: a Vitruvian circle and square,
// compass rings and turning spokes, with the hands of Michelangelo's Creation of
// Adam (public/hands-ascii.json: characters traced from the public-domain
// fresco, contour glyphs following the line, a tone ramp inside) drawn inside it,
// a nod to polymathy. The hands sweep in once, then drift almost to touch. It
// moves as you go (scroll turns and lifts it, the cursor stirs a ripple).
// Reduced motion draws one still frame.
const RAMP = " .:-=+*#%@";
const INK = "205, 189, 146";
const CELL_W = 9;
const CELL_H = 16;
const FRAME_MS = 1000 / 24;
type HandCell = [col: number, row: number, ch: string, tier: 1 | 2]; // tier 1 = contour, 2 = shading
type HandsData = { cols: number; rows: number; cells: HandCell[] };
const HANDS_SPLIT = 0.5; // column of the gap between the fingertips, as a share of the width
const MONO = `ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace`;

export function Texture() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, cols = 0, rows = 0;
    let levels = new Uint8Array(0);
    let raf = 0, last = 0;
    let scrollP = 0;
    const mouse = { x: -9999, y: -9999, sx: -9999, sy: -9999 };
    let hands: HandsData | null = null;
    let handsAt = 0;
    let alive = true;

    fetch("/hands-ascii.json")
      .then((r) => r.json())
      .then((d: HandsData) => {
        if (!alive) return;
        hands = d;
        handsAt = performance.now();
        if (reduced) draw(handsAt);
      })
      .catch(() => {});

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / CELL_W);
      rows = Math.ceil(h / CELL_H);
      levels = new Uint8Array(cols * rows);
      draw(performance.now());
    };

    const band = (d: number, r: number, wd: number) => Math.exp(-(((d - r) / wd) ** 2));

    function draw(now: number) {
      const t = reduced ? 0 : now / 1000;
      const u = Math.min(w, h);
      const R = u * (w < 700 ? 0.5 : 0.4);
      const cx = w < 700 ? w * 0.5 : w * 0.64;
      const cy = h * 0.5 + (0.5 - scrollP) * h * 0.35;
      const turn = t * 0.03 + scrollP * 2.2;
      const phase = t * 0.5 + scrollP * 14;
      const n = RAMP.length - 1;

      // Hands layout: nearer the vertical middle than the circle, field dimmed behind them
      const hdw = hands ? Math.min(R * 2.4, w * 0.96) : 0;
      const hcw = hands ? hdw / hands.cols : 0;
      const hch = hcw * (10 / 5.9);
      const hx0 = (w < 700 ? cx : w * 0.66) - hdw / 2;
      const hcy = h * 0.54 + (0.5 - scrollP) * h * 0.08;
      const hy0 = hands ? hcy - (hands.rows * hch) / 2 : 0;
      const hy1 = hands ? hy0 + hands.rows * hch : 0;

      for (let r = 0; r < rows; r++) {
        const y = r * CELL_H + CELL_H / 2;
        for (let c = 0; c < cols; c++) {
          const x = c * CELL_W + CELL_W / 2;
          const dx = x - cx, dy = y - cy;
          const d = Math.hypot(dx, dy);
          const cheb = Math.max(Math.abs(dx), Math.abs(dy));
          const ang = Math.atan2(dy, dx);

          let v = Math.max(
            band(d, R, 8) * 0.8, // the circle
            band(cheb, R * 0.86, 8) * 0.7, // the square
            band(d, R * 0.5, 6) * 0.5, // inner ring
            band(d, R * 1.12, 6) * 0.3, // outer ring
            // sixteen spokes between the rings, turning slowly
            d > R * 0.5 && d < R * 1.12 ? Math.max(0, Math.cos(8 * (ang - turn)) - 0.93) * 6 * 0.7 : 0,
          );
          // drifting ripple underneath, so the page is never flat
          v += (0.5 + 0.5 * Math.sin(d * 0.022 - phase)) * 0.14;
          // cursor stirs a ripple
          if (!reduced) {
            const md = Math.hypot(x - mouse.sx, y - mouse.sy);
            v += Math.exp(-((md / 170) ** 2)) * (0.3 + 0.25 * Math.sin(md * 0.05 - t * 3));
          }
          if (hands && x > hx0 && x < hx0 + hdw && y > hy0 && y < hy1) v *= 0.3;
          levels[r * cols + c] = Math.max(0, Math.min(n, Math.round(v * n)));
        }
      }

      ctx!.clearRect(0, 0, w, h);
      ctx!.font = `${CELL_H - 3}px ${MONO}`;
      ctx!.textAlign = "center";
      ctx!.textBaseline = "middle";
      for (let l = 1; l <= n; l++) {
        ctx!.fillStyle = `rgba(${INK}, ${(0.04 + (l / n) * 0.2).toFixed(3)})`;
        const ch = RAMP[l];
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (levels[r * cols + c] === l) ctx!.fillText(ch, c * CELL_W + CELL_W / 2, r * CELL_H + CELL_H / 2);
          }
        }
      }

      if (hands) {
        const p = reduced ? 1 : Math.min(1, Math.max(0, (now - handsAt - 600) / 4000));
        const shown = hands.cols * (1 - (1 - p) ** 3);
        const reach = reduced ? 0 : 7 * Math.sin(t * 0.45) + 7; // 0..14px, never touching
        const split = hands.cols * HANDS_SPLIT;
        ctx!.font = `${(hcw * 1.55).toFixed(1)}px ${MONO}`;
        for (const tier of [2, 1] as const) {
          ctx!.fillStyle = `rgba(${INK}, ${tier === 1 ? 0.55 : 0.26})`;
          for (const [col, row, ch, tr] of hands.cells) {
            if (tr !== tier || col > shown) continue;
            const shift = col < split ? reach : -reach;
            ctx!.fillText(ch, hx0 + col * hcw + hcw / 2 + shift, hy0 + row * hch + hch / 2);
          }
        }
      }
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      last = now;
      mouse.sx += (mouse.x - mouse.sx) * 0.15;
      mouse.sy += (mouse.y - mouse.sy) * 0.15;
      draw(now);
    };

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollP = max > 0 ? window.scrollY / max : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (mouse.sx < -9000) { mouse.sx = e.clientX; mouse.sy = e.clientY; }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    onScroll();
    resize();
    window.addEventListener("resize", resize);
    if (!reduced) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("pointermove", onMove, { passive: true });
      raf = requestAnimationFrame(loop);
    }
    return () => {
      alive = false;
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="texture">
      <canvas ref={ref} />
    </div>
  );
}
