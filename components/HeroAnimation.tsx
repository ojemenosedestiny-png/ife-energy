"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * Signature hero loop: sun → light rays → solar panel charges → energy pulse
 * along a cable → Ifé power station fills 0–100%.
 * One motion value `t` (0→1 over 8 s) drives every stage. It pauses when
 * off-screen and shows a still, fully charged frame for reduced-motion users.
 */
const LOOP = 8;
const SUN = { x: 520, y: 82 };
const PANEL = "translate(30 220) rotate(-10) skewX(18) scale(1.35)";
const RAYS = ["M496 112 L196 262", "M506 120 L262 246", "M514 126 L318 284"];
const WIRE = "M383 326 L383 410 Q383 424 397 424 L428 424";

export default function HeroAnimation() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { margin: "100px" });
  const reduce = useReducedMotion();
  const t = useMotionValue(0.9);

  useEffect(() => {
    if (reduce || !inView) {
      if (reduce) t.set(0.9);
      return;
    }
    const controls = animate(t, [0, 1], { duration: LOOP, ease: "linear", repeat: Infinity });
    return () => controls.stop();
  }, [reduce, inView, t]);

  // Stage 1 — rays
  const rayOpacity = useTransform(t, [0, 0.06, 0.38, 0.48], [0, 0.9, 0.9, 0]);
  const rayOffset = useTransform(t, [0, 0.48], [0, -2.4]);
  // Stage 2 — panel charges
  const panelGlow = useTransform(t, [0.14, 0.34, 0.6, 0.82], [0, 0.7, 0.7, 0.12]);
  // Stage 3 — pulse along the cable
  const pulseOffset = useTransform(t, [0.36, 0.62], [0.18, -1]);
  const pulseOpacity = useTransform(t, [0.34, 0.37, 0.6, 0.64], [0, 1, 1, 0]);
  const wireGlow = useTransform(t, [0.36, 0.5, 0.7, 0.85], [0, 0.55, 0.55, 0]);
  // Stage 4 — battery fills
  const pct = useTransform(t, [0.52, 0.9], [0, 100], { clamp: true });
  const pctText = useTransform(pct, (v) => `${Math.round(v)}%`);
  const boltOpacity = useTransform(t, [0.52, 0.55, 0.88, 0.92], [0, 1, 1, 0]);
  const displayOpacity = useTransform(t, [0, 0.05, 0.95, 1], [0.55, 1, 1, 0.55]);
  const stationGlow = useTransform(t, [0.86, 0.92, 1], [0, 0.6, 0]);

  return (
    <svg ref={ref} viewBox="0 0 600 500" role="img" aria-labelledby="hero-anim-title" className="h-auto w-full select-none" overflow="visible">
      <title id="hero-anim-title">
        Animation: sunlight travels to a large solar panel, which sends energy along a cable into an Ifé power station that charges from 0 to 100 percent.
      </title>
      <defs>
        <radialGradient id="sunGlow">
          <stop offset="0%" stopColor="#FFB800" stopOpacity="0.6" />
          <stop offset="55%" stopColor="#FF8A00" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#FF6A00" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sunCore" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE07A" />
          <stop offset="50%" stopColor="#FFB800" />
          <stop offset="100%" stopColor="#FF6A00" />
        </linearGradient>
        <linearGradient id="ray" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFB800" />
          <stop offset="100%" stopColor="#FF6A00" />
        </linearGradient>
        <linearGradient id="panelFace" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1F4FA8" />
          <stop offset="55%" stopColor="#163A80" />
          <stop offset="100%" stopColor="#0B2545" />
        </linearGradient>
        <linearGradient id="panelShine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="panelCharge" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFD54A" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FF6A00" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF7A12" />
          <stop offset="100%" stopColor="#F45F00" />
        </linearGradient>
        <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8DD16A" />
          <stop offset="100%" stopColor="#5CB82E" />
        </linearGradient>
        <radialGradient id="stationHalo">
          <stop offset="0%" stopColor="#22C55E" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Clouds */}
      <g className="cloud-drift" fill="#FFFFFF">
        <g opacity="0.95">
          <ellipse cx="120" cy="90" rx="46" ry="16" />
          <ellipse cx="96" cy="80" rx="24" ry="18" />
          <ellipse cx="132" cy="74" rx="28" ry="22" />
        </g>
        <g opacity="0.8">
          <ellipse cx="360" cy="46" rx="34" ry="11" />
          <ellipse cx="372" cy="38" rx="20" ry="14" />
        </g>
      </g>

      {/* Sun */}
      <circle cx={SUN.x} cy={SUN.y} r="130" fill="url(#sunGlow)" />
      <g className="sun-spin">
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI) / 6;
          const r2 = i % 2 ? 70 : 78;
          return (
            <line
              key={i}
              x1={SUN.x + Math.cos(a) * 56}
              y1={SUN.y + Math.sin(a) * 56}
              x2={SUN.x + Math.cos(a) * r2}
              y2={SUN.y + Math.sin(a) * r2}
              stroke="#FFB800"
              strokeWidth="4"
              strokeLinecap="round"
            />
          );
        })}
      </g>
      <circle cx={SUN.x} cy={SUN.y} r="44" fill="url(#sunCore)" />

      {/* Light rays: faint guide + travelling photons */}
      <motion.g style={{ opacity: rayOpacity }}>
        {RAYS.map((d) => (
          <g key={d}>
            <path d={d} stroke="url(#ray)" strokeWidth="1.6" strokeOpacity="0.35" fill="none" />
            <motion.path
              d={d}
              pathLength={1}
              stroke="#FFB800"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              strokeDasharray="0.07 0.23"
              style={{ strokeDashoffset: rayOffset }}
            />
          </g>
        ))}
      </motion.g>

      {/* Grass */}
      <ellipse cx="300" cy="490" rx="300" ry="30" fill="url(#grass)" />
      <ellipse cx="330" cy="498" rx="250" ry="16" fill="#4AA324" opacity="0.55" />

      {/* Large solar panel on its stand */}
      <path d="M150 346 L138 474 M332 318 L346 470" stroke="#2A2F38" strokeWidth="7" strokeLinecap="round" />
      <path d="M118 474 h42 M326 470 h42" stroke="#2A2F38" strokeWidth="6" strokeLinecap="round" />
      <g transform={PANEL}>
        <rect x="-4" y="-4" width="228" height="118" rx="6" fill="#D5DAE1" />
        <rect width="220" height="110" rx="4" fill="url(#panelFace)" />
        {[27.5, 55, 82.5, 110, 137.5, 165, 192.5].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="110" stroke="#5B86D6" strokeOpacity="0.55" strokeWidth="0.9" />
        ))}
        {[27.5, 55, 82.5].map((y) => (
          <line key={y} x1="0" y1={y} x2="220" y2={y} stroke="#5B86D6" strokeOpacity="0.55" strokeWidth="0.9" />
        ))}
        <rect width="220" height="110" rx="4" fill="url(#panelShine)" />
        <motion.rect width="220" height="110" rx="4" fill="url(#panelCharge)" style={{ opacity: panelGlow }} />
      </g>
      {/* Junction box */}
      <rect x="372" y="312" width="22" height="15" rx="3" fill="#2A2F38" />

      {/* Cable + energy pulse */}
      <path d={WIRE} stroke="#2A2F38" strokeWidth="3" fill="none" strokeLinecap="round" />
      <motion.path d={WIRE} stroke="#FFB800" strokeWidth="8" strokeOpacity="0.35" fill="none" strokeLinecap="round" style={{ opacity: wireGlow }} />
      <motion.path
        d={WIRE}
        pathLength={1}
        stroke="#FFD54A"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="0.18 2"
        style={{ strokeDashoffset: pulseOffset, opacity: pulseOpacity }}
      />

      {/* Ifé power station (drawn at its own origin, shifted into place) */}
      <g transform="translate(56 44)">
        <motion.ellipse cx="452" cy="360" rx="130" ry="110" fill="url(#stationHalo)" style={{ opacity: stationGlow }} />
        <path d="M378 330 C 360 455, 548 455, 530 330" stroke="#2B2F2A" strokeWidth="9" fill="none" strokeLinecap="round" />
        <rect x="366" y="288" width="172" height="138" rx="12" fill="#2A2F38" />
        <rect x="374" y="286" width="156" height="142" rx="8" fill="url(#body)" />
        <rect x="374" y="286" width="156" height="6" rx="3" fill="#FFB27A" opacity="0.5" />
        <circle cx="382" cy="380" r="5" fill="#1A1D22" stroke="#C9CED6" strokeWidth="1.5" />
        <circle cx="476" cy="364" r="6" fill="#E9ECEF" stroke="#9AA1AA" strokeWidth="1.5" />

        <motion.g style={{ opacity: displayOpacity }}>
          <rect x="430" y="302" width="92" height="40" rx="5" fill="#0F1113" stroke="#2A2F38" strokeWidth="2" />
          <motion.text x="439" y="328" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fontSize="15" fontWeight="600" fill="#4ADE80">
            {pctText}
          </motion.text>
          <rect x="494" y="308" width="20" height="28" rx="3" fill="none" stroke="#4ADE80" strokeWidth="1.5" />
          <rect x="500" y="305" width="8" height="3" rx="1" fill="#4ADE80" />
          {[0, 1, 2, 3, 4].map((i) => (
            <Bar key={i} pct={pct} index={i} />
          ))}
        </motion.g>
        <motion.path d="M412 302 l-9 14 h7 l-3 11 10-15 h-7 l2-10 Z" fill="#0B0B0B" style={{ opacity: boltOpacity }} />
      </g>
    </svg>
  );
}

function Bar({ pct, index }: { pct: MotionValue<number>; index: number }) {
  const threshold = (index + 1) * 20;
  const opacity = useTransform(pct, (v) => (v >= threshold - 10 ? 1 : 0.15));
  return <motion.rect x="497" y={331 - index * 5} width="14" height="3.4" rx="0.8" fill="#22C55E" style={{ opacity }} />;
}
