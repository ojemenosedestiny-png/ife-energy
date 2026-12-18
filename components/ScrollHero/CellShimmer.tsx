"use client";

import { useEffect, useRef } from "react";

/**
 * Canvas layer over the solar-cell grid (scene 3): a diagonal band of light
 * sweeping across, plus a few cells softly twinkling. Only draws while
 * `activeRef.current` is true, so it costs nothing outside scene 3.
 */
const PITCH = 92; // must match .sh-cells grid size in globals.css

export default function CellShimmer({ activeRef }: { activeRef: React.MutableRefObject<boolean> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const sparks = Array.from({ length: 18 }, () => ({ c: 0, r: 0, phase: Math.random() * Math.PI * 2, speed: 0.0015 + Math.random() * 0.002 }));
    const reseed = (s: (typeof sparks)[number]) => {
      s.c = Math.floor(Math.random() * Math.ceil(w / PITCH));
      s.r = Math.floor(Math.random() * Math.ceil(h / PITCH));
    };
    sparks.forEach(reseed);

    let wasActive = false;
    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      const active = activeRef.current;
      if (!active) {
        if (wasActive) ctx.clearRect(0, 0, w, h);
        wasActive = false;
        return;
      }
      wasActive = true;
      ctx.clearRect(0, 0, w, h);

      // sweeping diagonal band
      const span = w + h;
      const pos = ((t * 0.00022) % 1.4) - 0.2;
      const cx = pos * span;
      const g = ctx.createLinearGradient(cx - 260, 0, cx + 260, h * 0.5);
      g.addColorStop(0, "rgba(255,255,255,0)");
      g.addColorStop(0.5, "rgba(255,240,200,0.28)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // twinkling cells
      for (const s of sparks) {
        const a = Math.pow(Math.max(0, Math.sin(t * s.speed + s.phase)), 6) * 0.35;
        if (a < 0.01) {
          if (Math.random() < 0.004) reseed(s);
          continue;
        }
        ctx.fillStyle = `rgba(200,225,255,${a})`;
        ctx.fillRect(s.c * PITCH + 3, s.r * PITCH + 3, PITCH - 5, PITCH - 5);
      }
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [activeRef]);

  return <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />;
}
