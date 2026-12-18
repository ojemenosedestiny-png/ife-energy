/**
 * Flat product illustrations for shop categories that don't have photos yet.
 * Swap any of these for a real product photo once available
 * (set `image` on the category in lib/site.ts).
 */
export default function CategoryArt({ name }: { name: string }) {
  const common = { viewBox: "0 0 120 96", className: "h-full w-full", "aria-hidden": true } as const;
  switch (name) {
    case "panel":
      return (
        <svg {...common}>
          <ellipse cx="60" cy="90" rx="40" ry="3" fill="#0B0B0B" opacity=".08" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${22 + i * 8} ${8 + i * 3})`}>
              <rect width="58" height="76" rx="2" fill="#C9CED6" />
              <rect x="2" y="2" width="54" height="72" rx="1" fill={i === 2 ? "#14203A" : "#1C2A44"} />
              {[1, 2, 3].map((c) => <line key={c} x1={2 + c * 13.5} y1="2" x2={2 + c * 13.5} y2="74" stroke="#3A4C6B" strokeWidth=".8" />)}
              {[1, 2, 3, 4, 5].map((r) => <line key={r} x1="2" y1={2 + r * 12} x2="56" y2={2 + r * 12} stroke="#3A4C6B" strokeWidth=".8" />)}
            </g>
          ))}
          <path d="M42 15 l10 0" stroke="#fff" strokeOpacity=".4" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "inverter":
      return (
        <svg {...common}>
          <ellipse cx="60" cy="90" rx="30" ry="3" fill="#0B0B0B" opacity=".08" />
          <rect x="30" y="6" width="60" height="80" rx="6" fill="#F1F2F4" stroke="#D5D9DF" />
          <rect x="30" y="6" width="60" height="10" rx="5" fill="#E3E6EA" />
          <rect x="44" y="28" width="32" height="18" rx="3" fill="#0F1113" />
          <path d="M48 40h6l3-6 4 10 3-4h8" fill="none" stroke="#4ADE80" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="60" cy="58" r="4" fill="#FF6A00" />
          <rect x="44" y="70" width="32" height="4" rx="2" fill="#D5D9DF" />
        </svg>
      );
    case "battery":
      return (
        <svg {...common}>
          <ellipse cx="60" cy="90" rx="44" ry="3" fill="#0B0B0B" opacity=".08" />
          <rect x="22" y="16" width="16" height="8" rx="2" fill="#2A2F38" />
          <rect x="82" y="16" width="16" height="8" rx="2" fill="#2A2F38" />
          <rect x="14" y="22" width="92" height="64" rx="6" fill="#1E2228" />
          <rect x="14" y="22" width="92" height="10" rx="5" fill="#2A2F38" />
          <rect x="26" y="44" width="44" height="24" rx="3" fill="#22C55E" />
          <path d="M50 47l-9 12h7l-3 7 10-12h-7l2-7Z" fill="#0B0B0B" />
          <rect x="78" y="44" width="16" height="24" rx="2" fill="none" stroke="#4ADE80" strokeWidth="1.5" />
          <rect x="81" y="56" width="10" height="9" rx="1" fill="#4ADE80" />
        </svg>
      );
    case "light":
      return (
        <svg {...common}>
          <ellipse cx="48" cy="90" rx="20" ry="3" fill="#0B0B0B" opacity=".08" />
          <circle cx="48" cy="34" r="26" fill="#FFB800" opacity=".18" />
          <path d="M48 12a20 20 0 0 0-12 36v8h24v-8a20 20 0 0 0-12-36Z" fill="#FFD54A" stroke="#F2A900" />
          <rect x="37" y="58" width="22" height="6" rx="2" fill="#9AA1AA" />
          <rect x="39" y="66" width="18" height="6" rx="2" fill="#7B828C" />
          <rect x="74" y="34" width="28" height="52" rx="6" fill="#1E2228" />
          <rect x="79" y="40" width="18" height="10" rx="2" fill="#FF6A00" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={80 + i * 4.5} y="72" width="3" height="6" rx="1" fill={i < 3 ? "#22C55E" : "#3A3F47"} />)}
        </svg>
      );
    case "kit":
      return (
        <svg {...common}>
          <ellipse cx="60" cy="90" rx="46" ry="3" fill="#0B0B0B" opacity=".08" />
          <path d="M14 46 60 12l46 34" fill="none" stroke="#2A2F38" strokeWidth="4" strokeLinejoin="round" />
          <path d="M22 42 60 14l38 28v44H22Z" fill="#F6F4F1" />
          <path d="M30 34 50 20l20 14H30Z" fill="#1C2A44" />
          <path d="M40 27l20 0M35 31l30 0" stroke="#3A4C6B" strokeWidth=".8" />
          <rect x="30" y="56" width="18" height="30" rx="2" fill="#2A2F38" />
          <rect x="58" y="54" width="20" height="26" rx="3" fill="#FF6A00" />
          <rect x="63" y="58" width="10" height="5" rx="1" fill="#0F1113" />
          <rect x="82" y="60" width="12" height="20" rx="2" fill="#1E2228" />
        </svg>
      );
    default:
      return null;
  }
}
