/**
 * Hero sky: azure by morning, midnight blue by night, with three layers of
 * soft clouds drifting at different speeds. Visibility per mode comes from
 * the `.sh-day` / `.sh-night` classes and the section's data-mode.
 */

type Cloud = { top: string; w: number; dur: number; delay: number; layer: "far" | "mid" | "near"; flip?: boolean };

const CLOUDS: Cloud[] = [
  { top: "6%", w: 220, dur: 160, delay: -20, layer: "far" },
  { top: "18%", w: 180, dur: 190, delay: -120, layer: "far", flip: true },
  { top: "30%", w: 260, dur: 150, delay: -70, layer: "far" },
  { top: "10%", w: 380, dur: 105, delay: -40, layer: "mid", flip: true },
  { top: "40%", w: 320, dur: 120, delay: -95, layer: "mid" },
  { top: "62%", w: 560, dur: 80, delay: -10, layer: "near" },
  { top: "74%", w: 480, dur: 95, delay: -60, layer: "near", flip: true },
];

function CloudShape({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 240 100" className="h-auto w-full" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#f1f6fd" />
          <stop offset="100%" stopColor="#c9dbf2" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>
        <circle cx="62" cy="62" r="30" />
        <circle cx="100" cy="44" r="38" />
        <circle cx="146" cy="50" r="33" />
        <circle cx="182" cy="64" r="24" />
        <ellipse cx="120" cy="74" rx="100" ry="22" />
      </g>
    </svg>
  );
}

export default function Sky() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Sky gradients */}
      <div className="sh-day absolute inset-0 bg-[linear-gradient(180deg,#0b47a8_0%,#1c6fdb_38%,#5aa6f2_70%,#a9d3fb_88%,#ffd9a8_100%)]" />
      <div className="sh-night absolute inset-0 bg-[linear-gradient(180deg,#030a22_0%,#0a1d4c_40%,#16336f_75%,#2a3f7a_92%,#4a4473_100%)]" />

      {/* Morning haze near the horizon / night moon */}
      <div className="sh-day absolute inset-x-0 bottom-0 h-[40%] bg-[radial-gradient(70%_100%_at_60%_100%,rgb(255_220_170/0.55),transparent_70%)]" />
      <div className="sh-night sh-moon absolute right-[12%] top-[10%] h-14 w-14 rounded-full md:right-[52%] md:top-[14%] md:h-20 md:w-20" />

      {/* Clouds */}
      {CLOUDS.map((c, i) => (
        <div
          key={i}
          className={`sky-cloud sky-${c.layer} absolute left-0`}
          style={{ top: c.top, width: c.w, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }}
        >
          <div style={{ transform: c.flip ? "scaleX(-1)" : undefined }}>
            <CloudShape id={`cg${i}`} />
          </div>
        </div>
      ))}
    </div>
  );
}
