import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = (p: P) => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...p,
});

export const SearchIcon = (p: P) => (
  <svg {...base(p)}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
);
export const CartIcon = (p: P) => (
  <svg {...base(p)}><path d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.3h8.6a1.5 1.5 0 0 0 1.5-1.2L20.5 8H6.2" /><circle cx="9.5" cy="20" r="1.2" /><circle cx="17" cy="20" r="1.2" /></svg>
);
export const HeartIcon = ({ filled, ...p }: P & { filled?: boolean }) => (
  <svg {...base(p)} fill={filled ? "currentColor" : "none"}><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" /></svg>
);
export const MenuIcon = (p: P) => (
  <svg {...base(p)}><path d="M4 7h16M4 12h16M4 17h10" /></svg>
);
export const CloseIcon = (p: P) => (
  <svg {...base(p)}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const ArrowRight = (p: P) => (
  <svg {...base(p)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ShieldIcon = (p: P) => (
  <svg {...base(p)}><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></svg>
);
export const TruckIcon = (p: P) => (
  <svg {...base(p)}><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17.5" cy="17.5" r="1.8" /></svg>
);
export const WrenchIcon = (p: P) => (
  <svg {...base(p)}><path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5a4 4 0 0 0-2-2Z" /><path d="M14.5 6.5 17 4l3 3-2.5 2.5" /></svg>
);
export const PhoneIcon = (p: P) => (
  <svg {...base(p)}><path d="M5 4h3l1.5 4-2 1.3a11 11 0 0 0 7.2 7.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
);
export const BoltIcon = (p: P) => (
  <svg {...base(p)}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></svg>
);
export const PulseIcon = (p: P) => (
  <svg {...base(p)}><path d="M3 12h4l2-5 4 10 2-5h6" /></svg>
);
export const PeopleIcon = (p: P) => (
  <svg {...base(p)}><circle cx="9" cy="8" r="3.2" /><path d="M3 19a6 6 0 0 1 12 0" /><circle cx="17" cy="9" r="2.4" /><path d="M15.5 14.2A4.8 4.8 0 0 1 21 19" /></svg>
);
export const AwardIcon = (p: P) => (
  <svg {...base(p)}><circle cx="12" cy="9" r="5.5" /><path d="m8.5 13.5-1.5 7.5 5-2.5 5 2.5-1.5-7.5" /></svg>
);
export const MailIcon = (p: P) => (
  <svg {...base(p)}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg>
);
export const PinIcon = (p: P) => (
  <svg {...base(p)}><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></svg>
);
export const SunIcon = (p: P) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" /></svg>
);
export const MoonIcon = (p: P) => (
  <svg {...base(p)}><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" /></svg>
);
export const ChevronDown = (p: P) => (
  <svg {...base(p)}><path d="m6 9 6 6 6-6" /></svg>
);

/* Category illustrations — larger, slightly more detailed line icons */
export const CatIcon = ({ name, ...p }: P & { name: string }) => {
  const s = { ...base({ width: 56, height: 56, strokeWidth: 1.3, ...p }), viewBox: "0 0 48 48" };
  switch (name) {
    case "panel":
      return (
        <svg {...s}><path d="M10 10h28l4 20H6l4-20Z" /><path d="M8 20h32M18.5 10l-1.5 20M29.5 10l1.5 20" /><path d="M24 30v8M16 38h16" /></svg>
      );
    case "inverter":
      return (
        <svg {...s}><rect x="12" y="6" width="24" height="36" rx="3" /><rect x="17" y="12" width="14" height="8" rx="1.5" /><circle cx="24" cy="30" r="3" /><path d="M18 37h12" /></svg>
      );
    case "battery":
      return (
        <svg {...s}><rect x="6" y="14" width="36" height="24" rx="3" /><path d="M13 14v-4h6v4M29 14v-4h6v4" /><path d="M14 26h6M30 26h6M33 23v6" /></svg>
      );
    case "light":
      return (
        <svg {...s}><path d="M24 8a10 10 0 0 0-6 18v4h12v-4a10 10 0 0 0-6-18Z" /><path d="M19 34h10M20 38h8" /><path d="M24 2v2M38 16h2M8 16h2M34 6l-1.5 1.5M14 6l1.5 1.5" /></svg>
      );
    case "kit":
      return (
        <svg {...s}><path d="M4 22 24 8l20 14" /><path d="M9 19v21h30V19" /><path d="M14 22h12l2 8H12l2-8Z" /><rect x="31" y="27" width="5" height="9" rx="1" /></svg>
      );
    default:
      return (
        <svg {...s}><rect x="8" y="12" width="32" height="28" rx="4" /><path d="M16 12V8h16v4" /><rect x="26" y="17" width="9" height="5" rx="1" /><path d="M14 30h8M18 26v8" /></svg>
      );
  }
};

export const WhatsAppGlyph = (p: P) => (
  <svg viewBox="0 0 32 32" width={28} height={28} aria-hidden fill="currentColor" {...p}>
    <path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.3Z" />
  </svg>
);

export const SocialIcon = ({ name, ...p }: P & { name: string }) => {
  const s = base({ width: 18, height: 18, ...p });
  switch (name) {
    case "instagram":
      return <svg {...s}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></svg>;
    case "linkedin":
      return <svg {...s}><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8 10.5V16M8 7.8v.1M11.5 16v-5.5M11.5 13c0-1.5 1-2.6 2.4-2.6S16 11.3 16 13v3" /></svg>;
    case "x":
      return <svg {...s}><path d="M4 4l16 16M20 4 4 20" /></svg>;
    case "facebook":
      return <svg {...s}><path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9a.5.5 0 0 1 .5-.5Z" /></svg>;
    default:
      return <svg {...s}><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="m10 9 5 3-5 3V9Z" /></svg>;
  }
};
