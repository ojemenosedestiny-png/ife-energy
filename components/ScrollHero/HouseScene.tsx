/**
 * Scene 1–2 artwork: warm golden sky, glowing sun, modern Nigerian duplex
 * with dark solar panels on the roof. Pure SVG, drawn in a 1600×900 world.
 * Classes prefixed `sh-` are animated by ScrollHero (GSAP).
 */

export const SUN = { x: 1340, y: 120 };
/** Roof panel area corners (TL, TR, BR, BL) in world units. */
const ROOF = { tl: [950, 412], tr: [1200, 412], br: [1240, 494], bl: [910, 494] } as const;
export const PANEL_CENTER = { x: 1075, y: 453 };

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
function at(u: number, v: number): [number, number] {
  const top = [lerp(ROOF.tl[0], ROOF.tr[0], u), lerp(ROOF.tl[1], ROOF.tr[1], u)];
  const bot = [lerp(ROOF.bl[0], ROOF.br[0], u), lerp(ROOF.bl[1], ROOF.br[1], u)];
  return [lerp(top[0], bot[0], v), lerp(top[1], bot[1], v)];
}
const poly = (pts: [number, number][]) => pts.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ");

const COLS = 5;
const ROWS = 2;
const panels: { outline: string; lines: string[] }[] = [];
for (let r = 0; r < ROWS; r++) {
  for (let c = 0; c < COLS; c++) {
    const u0 = c / COLS + 0.008, u1 = (c + 1) / COLS - 0.008;
    const v0 = r / ROWS + 0.03, v1 = (r + 1) / ROWS - 0.03;
    const lines: string[] = [];
    for (let i = 1; i < 3; i++) {
      const u = lerp(u0, u1, i / 3);
      const [x1, y1] = at(u, v0), [x2, y2] = at(u, v1);
      lines.push(`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`);
    }
    for (let i = 1; i < 4; i++) {
      const v = lerp(v0, v1, i / 4);
      const [x1, y1] = at(u0, v), [x2, y2] = at(u1, v);
      lines.push(`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`);
    }
    panels.push({ outline: poly([at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)]), lines });
  }
}
const roofPanelArea = poly([at(0, 0), at(1, 0), at(1, 1), at(0, 1)]);

const BEAMS: [number, number, number, number][] = [
  [960, 430, 1010, 446],
  [1030, 424, 1082, 440],
  [1100, 428, 1152, 448],
  [1168, 446, 1218, 474],
];

function Palm({ x, flip = false }: { x: number; flip?: boolean }) {
  const s = flip ? -1 : 1;
  return (
    <g transform={`translate(${x} 0) scale(${s} 1)`}>
      <path d="M0 790 C 6 700, 18 620, 34 548" stroke="#7A5634" strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M0 790 C 6 700, 18 620, 34 548" stroke="#9B7146" strokeWidth="4" strokeDasharray="3 14" fill="none" />
      <g fill="#2F7A2A">
        <path d="M34 548 C 0 520, -50 530, -86 570 C -40 548, 0 548, 34 552Z" />
        <path d="M34 548 C 10 500, -26 480, -70 486 C -30 500, 4 520, 34 552Z" />
        <path d="M34 548 C 60 500, 104 490, 142 506 C 100 510, 66 528, 36 552Z" />
        <path d="M34 548 C 76 540, 118 560, 140 596 C 104 572, 70 562, 36 554Z" />
        <path d="M34 548 C 36 500, 56 470, 84 458 C 64 486, 48 516, 36 552Z" />
      </g>
      <g fill="#3E9A35" opacity="0.8">
        <path d="M34 548 C 14 530, -20 528, -50 540 C -20 540, 8 544, 34 552Z" />
        <path d="M34 548 C 58 528, 88 524, 112 532 C 86 536, 60 542, 36 552Z" />
      </g>
    </g>
  );
}

export default function HouseScene() {
  return (
    <>
      <defs>
        <linearGradient id="sh-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F59A2F" />
          <stop offset="32%" stopColor="#FFBE5C" />
          <stop offset="68%" stopColor="#FFE1A8" />
          <stop offset="100%" stopColor="#FFF0D6" />
        </linearGradient>
        <radialGradient id="sh-sunglow">
          <stop offset="0%" stopColor="#FFF3C4" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#FFD15A" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFB800" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sh-suncore" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF6D6" />
          <stop offset="45%" stopColor="#FFD24D" />
          <stop offset="100%" stopColor="#FF8A00" />
        </linearGradient>
        <linearGradient id="sh-beam" gradientUnits="userSpaceOnUse" x1={SUN.x} y1={SUN.y} x2="1080" y2="450">
          <stop offset="0%" stopColor="#FFF3C4" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#FFD15A" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id="sh-lawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#86C65E" />
          <stop offset="100%" stopColor="#4E9A2E" />
        </linearGradient>
        <linearGradient id="sh-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B4A5C" />
          <stop offset="55%" stopColor="#1E2733" />
          <stop offset="100%" stopColor="#2C3A4A" />
        </linearGradient>
        <linearGradient id="sh-panel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1B3566" />
          <stop offset="100%" stopColor="#0C1B36" />
        </linearGradient>
        <linearGradient id="sh-panelglow" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE07A" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FF8A00" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      {/* Sky + distant hills */}
      <rect x="-400" y="-500" width="2400" height="1600" fill="url(#sh-sky)" />
      <path d="M-400 740 C 0 660, 300 700, 560 670 S 1100 640, 1400 680 S 1800 650, 2000 690 V 900 H -400Z" fill="#F0C27E" opacity="0.55" />

      {/* Sun */}
      <circle cx={SUN.x} cy={SUN.y} r="320" fill="url(#sh-sunglow)" className="sh-sun-pulse" />
      <circle cx={SUN.x} cy={SUN.y} r="76" fill="url(#sh-suncore)" />

      {/* Golden rays (scene 2) */}
      <g className="sh-rays" style={{ opacity: 0 }}>
        {BEAMS.map(([x1, y1, x2, y2]) => (
          <polygon key={x1} points={`${SUN.x},${SUN.y} ${x1},${y1} ${x2},${y2}`} fill="url(#sh-beam)" />
        ))}
      </g>

      {/* Background trees */}
      <g fill="#3F8A33" opacity="0.9">
        <circle cx="850" cy="560" r="70" />
        <circle cx="800" cy="600" r="54" />
        <circle cx="1310" cy="560" r="64" />
        <circle cx="1360" cy="610" r="50" />
      </g>

      {/* Lawn + driveway */}
      <rect x="-400" y="770" width="2400" height="400" fill="url(#sh-lawn)" />
      <polygon points="1180,780 1292,780 1380,1000 1110,1000" fill="#E6D6BE" />

      {/* Left wing */}
      <rect x="770" y="650" width="130" height="130" fill="#EFE1CB" />
      <rect x="762" y="640" width="146" height="14" fill="#D6C2A2" />
      <rect x="792" y="684" width="86" height="54" rx="2" fill="url(#sh-glass)" />

      {/* Ground floor */}
      <rect x="888" y="640" width="384" height="140" fill="#F6EADB" />
      <rect x="926" y="668" width="156" height="112" fill="url(#sh-glass)" />
      <path d="M978 668 V780 M1030 668 V780" stroke="#C9B89E" strokeWidth="3" />
      <rect x="1114" y="674" width="120" height="68" fill="url(#sh-glass)" />
      <path d="M1174 674 V742" stroke="#C9B89E" strokeWidth="3" />

      {/* First floor */}
      <rect x="904" y="500" width="352" height="146" fill="#FBF2E6" />
      <rect x="930" y="530" width="124" height="80" fill="url(#sh-glass)" />
      <path d="M992 530 V610" stroke="#E5D6C0" strokeWidth="3" />
      <rect x="1080" y="500" width="52" height="146" fill="#B5643A" />
      {[512, 532, 552, 572, 592, 612, 632].map((y) => (
        <path key={y} d={`M1080 ${y} H1132`} stroke="#9A522D" strokeWidth="2" />
      ))}
      <rect x="1150" y="530" width="82" height="80" fill="url(#sh-glass)" />
      <path d="M940 540 l40 -6 M1160 540 l30 -4" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" />

      {/* Balcony */}
      <rect x="868" y="636" width="300" height="12" fill="#D6C2A2" />
      <rect x="874" y="602" width="288" height="34" fill="#CFE9F5" opacity="0.4" stroke="#FFFFFF" strokeOpacity="0.7" />

      {/* Roof + solar panels */}
      <polygon points="878,502 1282,502 1240,402 920,402" fill="#3A3F47" />
      <rect x="870" y="496" width="420" height="10" fill="#2A2E34" />
      <g>
        {panels.map((p, i) => (
          <g key={i}>
            <polygon points={p.outline} fill="url(#sh-panel)" stroke="#9DA9BC" strokeWidth="1.2" />
            <path d={p.lines.join("")} stroke="#3C64A8" strokeWidth="0.8" />
          </g>
        ))}
        <polygon className="sh-panelglow" points={roofPanelArea} fill="url(#sh-panelglow)" style={{ opacity: 0, mixBlendMode: "screen" }} />
      </g>

      {/* Compound wall + gate */}
      <rect x="690" y="730" width="480" height="50" fill="#EADBC4" />
      <rect x="684" y="722" width="492" height="10" fill="#D4BF9F" />
      <rect x="1300" y="730" width="240" height="50" fill="#EADBC4" />
      <rect x="1294" y="722" width="252" height="10" fill="#D4BF9F" />
      <g stroke="#22262B" strokeWidth="4">
        <path d="M1172 726 H1298 M1172 778 H1298" />
        {Array.from({ length: 13 }).map((_, i) => (
          <path key={i} d={`M${1176 + i * 9.6} 726 V778`} strokeWidth="2.5" />
        ))}
      </g>
      <g fill="#4FA33B">
        <ellipse cx="760" cy="724" rx="40" ry="16" />
        <ellipse cx="840" cy="726" rx="32" ry="13" />
        <ellipse cx="1360" cy="724" rx="38" ry="15" />
        <ellipse cx="1480" cy="726" rx="34" ry="13" />
      </g>

      <Palm x={806} flip />
      <Palm x={1460} />
    </>
  );
}
