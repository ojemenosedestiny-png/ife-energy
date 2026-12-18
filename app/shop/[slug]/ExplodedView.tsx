"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import StationLayers, { LAYER_LABELS } from "@/components/ScrollHero/StationLayers";

/** A smaller take on the home hero's exploded view: opens when scrolled into view, toggles on click. */
export default function ExplodedView() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (inView) {
      const t = setTimeout(() => setOpen(true), 250);
      return () => clearTimeout(t);
    }
  }, [inView]);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
      <div ref={ref} className="relative flex min-h-[300px] items-center justify-center overflow-hidden py-6 sm:min-h-[400px] md:py-10">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(closest-side,rgb(255_140_40/0.28),transparent)]" />
        <div className="sl-anim relative w-[min(70vw,440px)] -translate-x-[8%] scale-[0.78] sm:scale-90 md:scale-100" style={{ perspective: 1600 }}>
          <StationLayers exploded={open} />
        </div>
      </div>

      <div>
        <ol className="space-y-3">
          {LAYER_LABELS.map((l, i) => (
            <li
              key={l.key}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition duration-700"
              style={{ opacity: open ? 1 : 0.45, transitionDelay: open ? `${300 + i * 120}ms` : "0ms" }}
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white font-display text-sm font-bold text-ink">{i + 1}</span>
              <span className="text-[16px] font-bold text-white">{l.text}</span>
            </li>
          ))}
        </ol>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-pressed={open}
          className="mt-6 inline-flex h-12 items-center rounded-xl border-2 border-white/70 px-6 text-[15px] font-bold text-white transition hover:bg-white hover:text-ink"
        >
          {open ? "Put it back together" : "See inside"}
        </button>
        <p className="mt-4 text-[13px] font-medium text-white/45">Illustration of the internal layers. See the specifications for exact components.</p>
      </div>
    </div>
  );
}
