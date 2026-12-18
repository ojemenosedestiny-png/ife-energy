import Image from "next/image";

/**
 * Scenes 5–6: the orange power station (product photo, background removed)
 * plus three illustrated inner layers that fan out in 3D.
 * Used live by ScrollHero (GSAP sets transforms) and as a still frame
 * by StaticHero (`exploded` applies the final transforms inline).
 */

export type LayerKey = "casing" | "battery" | "pcb" | "display";

export const LAYER_LABELS: { key: LayerKey; text: string; side: "left" | "right" }[] = [
  { key: "casing", text: "Aluminium casing", side: "left" },
  { key: "battery", text: "LiFePO4 battery cells", side: "right" },
  { key: "pcb", text: "Pure sine-wave inverter", side: "right" },
  { key: "display", text: "Smart LCD display", side: "right" },
];

/** Final exploded offsets (desktop). Mobile scales these down. */
export const EXPLODE: Record<LayerKey, { x: number; y: number; z: number }> = {
  casing: { x: -60, y: 36, z: 150 },
  battery: { x: 10, y: -4, z: 10 },
  pcb: { x: 80, y: -44, z: -130 },
  display: { x: 150, y: -84, z: -270 },
};
export const EXPLODE_ROT = { x: 10, y: -32 };

/** Where the photo's display sits within the cutout (percent of image). */
const DISPLAY_BOX = { left: "68.3%", top: "11.9%", width: "14.1%", height: "10.8%" };
/** The orange body inside the cutout (straps excluded). */
const BODY = { left: "15%", top: "0.5%", width: "73%", height: "86%" };

function t3d(k: LayerKey) {
  const o = EXPLODE[k];
  return `translate3d(${o.x}px, ${o.y}px, ${o.z}px)`;
}

const ANCHOR: Record<LayerKey, React.CSSProperties> = {
  casing: { left: "26%", top: "78%" },
  battery: { left: "96%", top: "18%" },
  pcb: { left: "97%", top: "30%" },
  display: { left: "92%", top: "8%" },
};

function Anchor({ k, n, show }: { k: LayerKey; n: number; show: boolean }) {
  return (
    <span data-anchor={k} className="sh-anchor absolute z-10 grid h-4 w-4 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_0_0_4px_rgb(255_255_255/0.18)]" style={{ ...ANCHOR[k], opacity: show ? 1 : 0 }}>
      <span className="text-[9px] font-bold leading-none text-ink md:hidden">{n}</span>
    </span>
  );
}

export default function StationLayers({ exploded = false, priority = false }: { exploded?: boolean; priority?: boolean }) {
  const backStyle = (k: LayerKey): React.CSSProperties => ({
    ...BODY,
    position: "absolute",
    transform: exploded ? t3d(k) : undefined,
    opacity: exploded ? 1 : 0,
  });

  return (
    <div
      className="sh-explode relative aspect-[1100/788] w-full"
      style={{
        transformStyle: "preserve-3d",
        transform: exploded ? `rotateX(${EXPLODE_ROT.x}deg) rotateY(${EXPLODE_ROT.y}deg)` : undefined,
      }}
    >
      {/* Display panel — back */}
      <div className="sh-layer" data-layer="display" style={backStyle("display")}>
        <svg viewBox="0 0 820 680" className="h-full w-full" aria-hidden>
          <rect x="4" y="4" width="812" height="672" rx="26" fill="#14171B" stroke="#3A414C" strokeWidth="3" />
          <rect x="40" y="40" width="740" height="600" rx="18" fill="#1B1F25" />
          <rect x="470" y="80" width="250" height="110" rx="10" fill="#07090B" stroke="#2E343C" strokeWidth="4" />
          <text x="492" y="152" fontFamily="ui-monospace,monospace" fontSize="44" fontWeight="700" fill="#4ADE80">100%</text>
          <rect x="652" y="98" width="44" height="74" rx="6" fill="none" stroke="#4ADE80" strokeWidth="4" />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="660" y={158 - i * 13} width="28" height="9" rx="2" fill="#22C55E" />)}
          <circle cx="595" cy="260" r="20" fill="#2A2F36" stroke="#5A626D" strokeWidth="3" />
          <circle cx="500" cy="260" r="12" fill="#2A2F36" stroke="#5A626D" strokeWidth="3" />
          <path d="M80 600 H360" stroke="#2E343C" strokeWidth="6" strokeLinecap="round" />
        </svg>
        <Anchor k="display" n={4} show={exploded} />
      </div>

      {/* Circuit board — inverter */}
      <div className="sh-layer" data-layer="pcb" style={backStyle("pcb")}>
        <svg viewBox="0 0 820 680" className="h-full w-full" aria-hidden>
          <rect x="4" y="4" width="812" height="672" rx="22" fill="#0E4D31" stroke="#1F7A4D" strokeWidth="3" />
          <g stroke="#2FB673" strokeWidth="3" fill="none" opacity="0.75">
            <path d="M60 120 H300 V240 H520" />
            <path d="M60 200 H220 V420 H460 V560" />
            <path d="M760 120 H600 V300 H420" />
            <path d="M760 520 H620 V400 H300 V600" />
            <path d="M120 600 V480 H200" />
          </g>
          <g fill="#C9A227">
            {[120, 200, 600, 120, 760, 760, 300, 460].map((x, i) => (
              <circle key={i} cx={x} cy={[120, 200, 120, 600, 120, 520, 600, 560][i]} r="9" />
            ))}
          </g>
          <circle cx="600" cy="460" r="78" fill="none" stroke="#C77B30" strokeWidth="34" />
          <circle cx="600" cy="460" r="78" fill="none" stroke="#E39A4D" strokeWidth="6" strokeDasharray="4 7" />
          <rect x="300" y="200" width="130" height="130" rx="8" fill="#111" />
          <rect x="460" y="190" width="80" height="60" rx="5" fill="#1A1A1A" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={90 + i * 34} y="300" width="24" height="70" rx="3" fill="#2B2F35" />
          ))}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle cx={180 + i * 70} cy="520" r="28" fill="#1E3A8A" />
              <circle cx={180 + i * 70} cy="520" r="18" fill="#9AA4B2" />
            </g>
          ))}
          <rect x="660" y="190" width="110" height="140" rx="6" fill="#9AA1AA" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={666 + i * 15} y="196" width="8" height="128" fill="#7B828C" />
          ))}
        </svg>
        <Anchor k="pcb" n={3} show={exploded} />
      </div>

      {/* Battery cell pack */}
      <div className="sh-layer" data-layer="battery" style={backStyle("battery")}>
        <svg viewBox="0 0 820 680" className="h-full w-full" aria-hidden>
          <rect x="4" y="4" width="812" height="672" rx="22" fill="#1B2027" stroke="#3A414C" strokeWidth="3" />
          {Array.from({ length: 5 }).map((_, r) =>
            Array.from({ length: 8 }).map((__, c) => {
              const cx = 90 + c * 92, cy = 100 + r * 120;
              return (
                <g key={`${r}-${c}`}>
                  <circle cx={cx} cy={cy} r="40" fill="#2563EB" />
                  <circle cx={cx} cy={cy} r="32" fill="#C9D2DC" />
                  <circle cx={cx} cy={cy} r="12" fill="#E8EDF2" />
                </g>
              );
            })
          )}
          <g fill="#D9DEE4" opacity="0.85">
            {[100, 220, 340, 460, 580].map((y) => <rect key={y} x="60" y={y - 7} width="700" height="14" rx="4" />)}
          </g>
        </svg>
        <Anchor k="battery" n={2} show={exploded} />
      </div>

      {/* Orange casing — front (real product photo) */}
      <div
        className="sh-layer absolute inset-0"
        data-layer="casing"
        style={{ transform: exploded ? t3d("casing") : undefined }}
      >
        <Image
          src="/images/station-orange-studio.webp"
          alt="Ifé orange portable power station"
          fill
          priority={priority}
          sizes="(min-width: 768px) 560px, 82vw"
          className="object-contain"
        />
        {/* Live battery display overlaid on the photo's own display */}
        <div className="absolute flex items-center justify-between rounded-[3px] bg-[#07090B] px-[6%]" style={DISPLAY_BOX}>
          <span className="sh-pct font-mono text-[clamp(8px,1.25vw,17px)] font-bold leading-none text-[#4ADE80]">
            {exploded ? "100%" : "0%"}
          </span>
          <span className="flex h-[70%] flex-col-reverse justify-between rounded-[2px] border border-[#4ADE80] p-[1px]" style={{ width: "18%" }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="sh-bar block h-[14%] rounded-[1px] bg-[#22C55E]" style={{ opacity: exploded ? 1 : 0.15 }} />
            ))}
          </span>
        </div>
        <Anchor k="casing" n={1} show={exploded} />
      </div>
    </div>
  );
}
