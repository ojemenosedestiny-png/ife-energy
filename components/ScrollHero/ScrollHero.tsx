"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import StationLayers, { EXPLODE, EXPLODE_ROT, LAYER_LABELS, type LayerKey } from "./StationLayers";
import CellShimmer from "./CellShimmer";
import Sky from "./Sky";
import { MoonIcon, SunIcon } from "../Icons";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Hero photos and the centre of their roof panels, as fractions of the image. */
const PHOTO = { w: 736, h: 1318 }; // night: the cabin under the moon
const PANELS = { fx: 0.605, fy: 0.529 };
const PHOTO_DAY = { w: 1200, h: 1500 }; // morning: the rooftop array and the sun's path
const PANELS_DAY = { fx: 0.55, fy: 0.56 };

/** Energy line path (scene 4), in a 1000×600 stage-covering viewBox. */
const LINE = "M 1060 60 C 880 30, 780 230, 620 190 S 300 60, 190 230 S 250 330, 345 300";

const btnPrimary =
  "inline-flex h-[52px] items-center justify-center gap-2 rounded-xl bg-sun px-7 text-[15px] font-bold text-ink shadow-[0_12px_28px_-12px_rgb(255_106_0/0.9)] transition hover:bg-[#ff7d1f] active:scale-[0.98]";
const btnOutline =
  "inline-flex h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-white/80 bg-white/10 px-7 text-[15px] font-bold text-white backdrop-blur transition hover:bg-white hover:text-ink active:scale-[0.98]";

export default function ScrollHero() {
  const root = useRef<HTMLElement>(null);
  const shimmerActive = useRef(false);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<"day" | "night">("day");
  const setOriginRef = useRef<() => void>(() => {});

  useIsoLayoutEffect(() => {
    // Start on the visitor's own time of day: morning 6am–6pm, night otherwise.
    const h = new Date().getHours();
    setMode(h >= 6 && h < 18 ? "day" : "night");
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !root.current) return;
    const mm = gsap.matchMedia(root);

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        motionOK: "(prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const { isDesktop, motionOK } = ctx.conditions as { isDesktop: boolean; motionOK: boolean };
        if (!motionOK) return;

        const q = gsap.utils.selector(root);
        const stage = q(".sh-stage")[0] as HTMLElement;
        const world = q(".sh-world")[0] as HTMLElement;
        const studio = q(".sh-studio")[0] as HTMLElement;
        const lineCore = q(".sh-linecore")[0] as unknown as SVGPathElement;
        const pctEl = q(".sh-pct")[0] as HTMLElement;
        const bars = q(".sh-bar") as HTMLElement[];
        const m = isDesktop ? 1 : 0.5;

        // Zoom origin = the roof panels of the photo on show, mapped through its object-cover fit.
        const setOrigin = () => {
          const day = root.current?.dataset.mode === "day";
          const photo = q(day ? ".sh-photo-day" : ".sh-photo")[0] as HTMLElement;
          const P = day ? PHOTO_DAY : PHOTO, F = day ? PANELS_DAY : PANELS;
          const w = photo.offsetWidth, h = photo.offsetHeight;
          const s = Math.max(w / P.w, h / P.h);
          const ox = (w - P.w * s) / 2, oy = (h - P.h * s) / 2;
          gsap.set(world, {
            transformOrigin: `${photo.offsetLeft + ox + F.fx * P.w * s}px ${photo.offsetTop + oy + F.fy * P.h * s}px`,
          });
        };
        setOrigin();
        setOriginRef.current = setOrigin;
        ScrollTrigger.addEventListener("refreshInit", setOrigin);

        // Thin lines from each layer to its label (desktop only).
        const placeLabels = () => {
          if (!isDesktop) return;
          const sr = stage.getBoundingClientRect();
          const right = Math.max(...(q("[data-layer]") as HTMLElement[]).map((el) => el.getBoundingClientRect().right));
          const items = LAYER_LABELS.map((l) => {
            const a = (q(`[data-anchor="${l.key}"]`)[0] as HTMLElement).getBoundingClientRect();
            return { ...l, ax: a.left + a.width / 2 - sr.left, ay: a.top + a.height / 2 - sr.top };
          });
          let lastY = -Infinity;
          items
            .filter((i) => i.side === "right")
            .sort((a, b) => a.ay - b.ay)
            .forEach((i) => {
              const y = Math.max(i.ay, lastY + 50);
              lastY = y;
              const lx = Math.min(right - sr.left + 32, sr.width - 200);
              setLabel(i.key, lx, y, `${i.ax},${i.ay} ${lx - 28},${y} ${lx - 8},${y}`);
            });
          items
            .filter((i) => i.side === "left")
            .forEach((i) => {
              // "below" label: drop straight down from the casing, text to the right of the line
              const y = Math.min(i.ay + 120, sr.height - 48);
              const lx = i.ax + 14;
              setLabel(i.key, lx, y, `${i.ax},${i.ay} ${i.ax},${y} ${lx - 4},${y}`);
            });
        };
        const setLabel = (key: LayerKey, x: number, y: number, pts: string) => {
          const label = q(`[data-label="${key}"]`)[0] as HTMLElement;
          const line = q(`[data-line="${key}"]`)[0] as unknown as SVGPolylineElement;
          label.style.transform = `translate(${x}px, ${y - 12}px)`;
          line.setAttribute("points", pts);
        };

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: isDesktop ? 1 : 0.6,
            onUpdate: (self) => {
              const p = self.progress;
              shimmerActive.current = p > 0.4 && p < 0.62;
              if (p > 0.84) placeLabels();
            },
          },
        });

        // Progress line
        tl.fromTo(q(".sh-progress"), { scaleY: 0 }, { scaleY: 1, duration: 100 }, 0);

        // Scene 1 → 2: headline leaves, the shade lifts, panels glow, camera zooms into the roof
        tl.to(q(".sh-s1"), { autoAlpha: 0, y: -60, duration: 7 }, 12);
        tl.to(q(".sh-shade"), { opacity: 0, duration: 10 }, 12);
        tl.fromTo(q(".sh-panelglow"), { opacity: 0 }, { opacity: 1, duration: 10 }, 24);
        tl.fromTo(world, { scale: 1 }, { scale: isDesktop ? 3.4 : 2.6, duration: 20, ease: "power1.in" }, 20);
        tl.to(world, { scale: 16, duration: 12, ease: "power2.in" }, 40);
        tl.to(world, { opacity: 0, duration: 6 }, 46);

        // Scene 3: solar cell grid fills the screen
        tl.fromTo(q(".sh-black"), { opacity: 0 }, { opacity: 1, duration: 4 }, 44);
        tl.fromTo(q(".sh-grid"), { opacity: 0 }, { opacity: 1, duration: 6 }, 44);
        tl.fromTo(q(".sh-grid"), { scale: 2.2 }, { scale: 1, duration: 13, ease: "power2.out" }, 44);
        tl.fromTo(q(".sh-s3"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 4 }, 46);
        tl.to(q(".sh-s3"), { autoAlpha: 0, y: -30, duration: 4 }, 53);

        // Scene 4: fade to black, energy line travels
        tl.to(q(".sh-grid"), { opacity: 0, duration: 6 }, 55);
        tl.fromTo(q(".sh-linewrap"), { opacity: 0 }, { opacity: 1, duration: 2 }, 57);
        tl.fromTo(q(".sh-linepath"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 15 }, 57);
        tl.to(q(".sh-spark"), { motionPath: { path: lineCore, align: lineCore, alignOrigin: [0.5, 0.5] }, duration: 15 }, 57);
        tl.to(q(".sh-linewrap"), { opacity: 0, duration: 4 }, 76);

        // Scene 5: power station rises on a dark studio, battery fills
        tl.fromTo(studio, { y: "45vh", autoAlpha: 0, scale: 0.9 }, { y: 0, autoAlpha: 1, scale: 1, duration: 11, ease: "power2.out" }, 68);
        tl.fromTo(q(".sh-rim"), { opacity: 0 }, { opacity: 1, duration: 8 }, 72);
        tl.fromTo(q(".sh-reflect"), { opacity: 0 }, { opacity: 0.3, duration: 6 }, 74);
        const batt = { v: 0 };
        tl.to(
          batt,
          {
            v: 100,
            duration: 10,
            onUpdate: () => {
              const v = Math.round(batt.v);
              pctEl.textContent = `${v}%`;
              bars.forEach((b, i) => (b.style.opacity = v >= (i + 1) * 20 - 10 ? "1" : "0.15"));
            },
          },
          75
        );

        // Scene 6: explode into labelled 3D layers
        tl.to(q(".sh-reflect"), { opacity: 0, duration: 4 }, 85);
        tl.to(studio, { x: isDesktop ? "6vw" : "-7vw", y: isDesktop ? 0 : "4vh", duration: 8, ease: "power2.inOut" }, 86);
        tl.fromTo(
          q(".sh-explode"),
          { rotationX: 0, rotationY: 0 },
          { rotationX: EXPLODE_ROT.x, rotationY: isDesktop ? EXPLODE_ROT.y : -20, duration: 9, ease: "power2.inOut" },
          86
        );
        (Object.keys(EXPLODE) as LayerKey[]).forEach((k) => {
          const o = EXPLODE[k];
          const target = q(`[data-layer="${k}"]`);
          const to = { x: o.x * m * (isDesktop ? 0.75 : 0.5), y: o.y * m * (isDesktop ? 1 : 1.6), z: o.z * m, duration: 9, ease: "power2.inOut" };
          if (k === "casing") tl.fromTo(target, { x: 0, y: 0, z: 0 }, to, 86);
          else tl.fromTo(target, { x: 0, y: 0, z: 0, opacity: 0 }, { ...to, opacity: 1 }, 86);
        });
        tl.fromTo(q(".sh-anchor"), { opacity: 0 }, { opacity: 1, duration: 3, stagger: 0.6 }, 92);
        tl.fromTo(q(".sh-label, .sh-legend"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 3, stagger: 0.6 }, 92);
        tl.fromTo(q(".sh-s6"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 5 }, 89);
        tl.to({}, { duration: 0.01 }, 100);

        return () => ScrollTrigger.removeEventListener("refreshInit", setOrigin);
      }
    );

    return () => mm.revert();
  }, [ready]);

  // Re-aim the zoom when the photo changes with Morning / Night.
  useEffect(() => {
    setOriginRef.current();
  }, [mode]);

  return (
    <section ref={root} aria-label="Ifé Energy: from sunlight to stored power" data-mode={mode} className="relative h-[300vh] bg-navy-deep md:h-[500vh]">
      <div className="sh-stage sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Scenes 1–2: the solar home under a blue sky */}
        <div className={`sh-world absolute inset-0 will-change-transform transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}>
          <Sky />
          {/* Night: stars over the sky */}
          <div aria-hidden className="sh-night sh-stars pointer-events-none absolute inset-x-0 top-0 h-[45%]" />
          {/* Desktop: the photo's land, continued to both edges below the horizon */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 top-[42%] hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%)] md:block">
            <div className="sh-night absolute inset-0 bg-[linear-gradient(to_bottom,#141f33,#0d1524_30%,#070b14)]" />
          </div>
          {/* Morning: the rooftop photo's own sky and light, continued to the left edge */}
          <div aria-hidden className="sh-day pointer-events-none absolute inset-0">
            <Image src="/images/rooftop-fill.webp" alt="" fill sizes="10vw" className="object-fill" />
          </div>
          {/* Morning: rooftop array charging along the sun's path */}
          <div className="sh-day sh-photo-day absolute inset-x-0 bottom-0 top-[46%] md:bottom-auto md:left-auto md:right-0 md:top-[-8%] md:h-[115svh] md:w-[92svh]">
            <Image
              src="/images/rooftop-day.webp"
              alt="Solar panels on a flat rooftop at sunrise, with the sun's path across the sky drawn above"
              fill
              priority
              sizes="(min-width: 768px) 92vh, 100vw"
              className="object-cover sh-photo-mask"
            />
            {/* a light band sweeping across the charging panels */}
            <div
              aria-hidden
              className="pointer-events-none absolute overflow-hidden mix-blend-screen [mask-image:radial-gradient(closest-side,black_55%,transparent)]"
              style={{ left: `${PANELS_DAY.fx * 100 - 40}%`, top: `${PANELS_DAY.fy * 100 - 16}%`, width: "80%", height: "32%" }}
            >
              <span className="sh-panelsweep absolute inset-y-0 -left-1/2 w-1/3" />
            </div>
            <div
              aria-hidden
              className="sh-panelglow pointer-events-none absolute mix-blend-screen"
              style={{
                opacity: 0,
                left: `${PANELS_DAY.fx * 100 - 40}%`,
                top: `${PANELS_DAY.fy * 100 - 18}%`,
                width: "80%",
                height: "36%",
                background: "radial-gradient(closest-side, rgb(255 184 0 / 0.5), rgb(255 106 0 / 0.16) 60%, transparent)",
              }}
            />
          </div>
          {/* Night: the cabin under the moon */}
          <div className="sh-night sh-photo absolute inset-x-0 bottom-0 top-[46%] md:bottom-auto md:left-auto md:right-0 md:top-[-12.6%] md:h-[128svh] md:w-[71.5svh]">
            <Image
              src="/images/house-night.webp"
              alt="A timber home at night under the moon and stars, solar panels on the roof and warm light in every window"
              fill
              priority
              sizes="(min-width: 768px) 72vh, 100vw"
              className="object-cover sh-photo-mask"
            />
            {/* warm glow over the roof panels */}
            <div
              aria-hidden
              className="sh-panelglow pointer-events-none absolute mix-blend-screen"
              style={{
                opacity: 0,
                left: `${PANELS.fx * 100 - 28}%`,
                top: `${PANELS.fy * 100 - 8}%`,
                width: "56%",
                height: "16%",
                background: "radial-gradient(closest-side, rgb(255 184 0 / 0.55), rgb(255 106 0 / 0.18) 60%, transparent)",
              }}
            />
          </div>
          {/* shade behind the headline */}
          <div aria-hidden className="sh-shade absolute inset-0">
            <div className="sh-night absolute inset-0 bg-[linear-gradient(to_bottom,rgb(5_30_88/0.72),rgb(5_30_88/0.4)_45%,transparent_64%)] md:bg-[linear-gradient(to_right,rgb(5_30_88/0.72),rgb(5_30_88/0.35)_30%,transparent_42%)]" />
            {/* Morning: a bright haze behind the navy headline */}
            <div className="sh-day absolute inset-0 bg-[linear-gradient(to_bottom,rgb(255_255_255/0.85),rgb(238_246_255/0.6)_44%,transparent_64%)] md:bg-[linear-gradient(to_right,rgb(255_255_255/0.62),rgb(236_245_255/0.3)_26%,transparent_38%)]" />
          </div>
        </div>

        {/* Black studio */}
        <div className="sh-black absolute inset-0 bg-[#050608]" style={{ opacity: 0 }} />

        {/* Scene 3: solar cell grid */}
        <div className="sh-grid sh-cells absolute inset-0 will-change-transform" style={{ opacity: 0 }}>
          <CellShimmer activeRef={shimmerActive} />
        </div>
        <div className="sh-s3 invisible absolute inset-0 grid place-items-center px-6 text-center">
          <p className="max-w-3xl font-display text-[38px] font-bold leading-[1.05] text-white drop-shadow-[0_4px_30px_rgb(0_0_0/0.35)] md:text-[72px]">
            Every cell, catching the Nigerian sun.
          </p>
        </div>

        {/* Scene 4: energy line */}
        <svg className="sh-linewrap pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" style={{ opacity: 0 }} aria-hidden>
          <defs>
            <filter id="sh-blur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
            <radialGradient id="sh-sparkg">
              <stop offset="0%" stopColor="#FFF6D6" />
              <stop offset="40%" stopColor="#FFB800" />
              <stop offset="100%" stopColor="#FF6A00" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path className="sh-linepath" d={LINE} pathLength={1} strokeDasharray="1 1" stroke="#FF6A00" strokeWidth="12" fill="none" strokeLinecap="round" opacity="0.55" filter="url(#sh-blur)" />
          <path className="sh-linepath sh-linecore" d={LINE} pathLength={1} strokeDasharray="1 1" stroke="#FFC24A" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle className="sh-spark" r="16" fill="url(#sh-sparkg)" />
        </svg>

        {/* Scenes 5–6: the power station */}
        <div className="absolute left-1/2 top-1/2 w-[min(80vw,420px)] -translate-x-1/2 -translate-y-[42%] md:w-[min(34vw,500px)] md:-translate-y-1/2">
          <div className="sh-studio invisible relative">
            <div aria-hidden className="sh-rim pointer-events-none absolute -inset-[30%] rounded-full bg-[radial-gradient(closest-side,rgb(255_140_40/0.35),rgb(255_106_0/0.08)_55%,transparent)]" style={{ opacity: 0 }} />
            <div className="sh-float relative" style={{ perspective: 1600 }}>
              <StationLayers />
            </div>
            {/* reflection */}
            <div aria-hidden className="sh-reflect pointer-events-none absolute inset-x-0 top-full -mt-[6%] h-[50%] overflow-hidden [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" style={{ opacity: 0 }}>
              <div className="relative aspect-[1100/788] w-full -scale-y-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/station-orange-studio.webp" alt="" className="h-full w-full object-contain" loading="lazy" />
              </div>
            </div>
            <div aria-hidden className="absolute inset-x-[8%] -bottom-[10%] h-[10%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(255_120_30/0.35),transparent)]" />
          </div>
        </div>

        {/* Scene 6 labels (desktop): thin leader lines */}
        <svg className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" aria-hidden>
          {LAYER_LABELS.map((l) => (
            <polyline key={l.key} data-line={l.key} className="sh-label invisible" points="0,0" fill="none" stroke="rgb(255 255 255 / 0.55)" strokeWidth="1" />
          ))}
        </svg>
        {LAYER_LABELS.map((l) => (
          <p
            key={l.key}
            data-label={l.key}
            className="sh-label invisible absolute left-0 top-0 hidden w-[200px] md:block"
          >
            <span className="inline-block rounded-md bg-black/55 px-2 py-1 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-white/90 backdrop-blur-sm">{l.text}</span>
          </p>
        ))}
        {/* Scene 6 legend (mobile) */}
        <ol className="sh-legend invisible absolute inset-x-4 bottom-24 grid grid-cols-2 gap-x-3 gap-y-2 rounded-2xl border border-white/10 bg-white/[0.06] p-3 text-[12px] font-semibold text-white/90 backdrop-blur md:hidden">
          {LAYER_LABELS.map((l, i) => (
            <li key={l.key} className="flex items-center gap-2">
              <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-white text-[9px] font-bold text-ink">{i + 1}</span>
              {l.text}
            </li>
          ))}
        </ol>

        {/* Scene 1 copy */}
        <div className="sh-s1 absolute inset-x-0 top-0 pt-24 [text-shadow:0_2px_18px_rgb(4_24_70/0.45)] md:inset-y-0 md:flex md:items-center md:pt-24">
          <div className="container-x md:flex md:items-center md:justify-between md:gap-8">
            <div className="max-w-[560px] md:max-w-[290px] lg:max-w-[400px]">
              <p className="sh-eyebrow text-[13px] font-bold uppercase tracking-[0.12em] text-sun-yellow">Energy Always &amp; Everywhere</p>
              <h1 className="sh-h1 mt-3 text-[44px] font-bold leading-[0.98] text-white sm:text-[60px] md:text-[44px] lg:text-[56px]">Solar energy, by <span className="sh-accent">design.</span></h1>
              <p className="sh-lead mt-5 max-w-[460px] text-[17px] md:max-w-[360px] font-semibold leading-relaxed text-white/80 md:text-lg">
                Solar power stations and systems for homes, schools, businesses and the communities the grid left behind.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
                <Link href="/shop?category=power-stations" className={btnPrimary}>Shop Power Stations</Link>
                <Link href="/solutions" className={`${btnOutline} sh-ghost`}>Get a Solar Plan</Link>
              </div>
              <DayNight mode={mode} setMode={setMode} className="mt-6 flex flex-wrap items-center gap-3 md:mt-8" />
              <p className="sh-hint mt-6 hidden items-center gap-2 text-sm font-semibold text-white/60">
                <span className="inline-block h-6 w-[2px] animate-pulse rounded-full bg-white/50" /> Scroll to see how it works
              </p>
            </div>
          </div>
        </div>

        {/* Scene 6 copy */}
        <div className="sh-s6 invisible absolute inset-x-0 top-0 pt-24 md:inset-y-0 md:flex md:items-center md:pt-20">
          <div className="container-x">
            <div className="max-w-[380px] lg:max-w-[440px]">
              <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-leaf">The Ifé Power Station</p>
              <h2 className="mt-3 text-[34px] font-bold leading-[1.02] text-white md:text-[52px]">Engineered to power every hour.</h2>
              <Link href="/shop/orange-power-station" className={`${btnPrimary} mt-6`}>
                Explore the Ifé Power Station
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll progress */}
        <div aria-hidden className="absolute bottom-[14%] left-3 top-[22%] w-[2px] overflow-hidden rounded-full bg-white/20 md:left-5">
          <div className="sh-progress h-full w-full origin-top scale-y-0 bg-sun" />
        </div>
      </div>
    </section>
  );
}

/** Morning / Night switch with a live status chip: panels charging by day, running on stored sun at night. */
function DayNight({ mode, setMode, className }: { mode: "day" | "night"; setMode: (m: "day" | "night") => void; className: string }) {
  const day = mode === "day";
  return (
    <div className={className}>
      <div role="radiogroup" aria-label="Time of day" className="sh-toggle relative flex rounded-full border border-white/20 bg-black/30 p-1 backdrop-blur-md">
        <span
          aria-hidden
          className={`absolute inset-y-1 w-[calc(50%-4px)] rounded-full transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
            day ? "left-1 bg-sun-yellow" : "left-1/2 bg-[#1e3a8a]"
          }`}
        />
        {(["day", "night"] as const).map((m) => (
          <button
            key={m}
            role="radio"
            aria-checked={mode === m}
            onClick={() => setMode(m)}
            className={`relative z-10 flex h-9 w-[104px] items-center justify-center gap-1.5 rounded-full text-[13.5px] font-bold transition-colors ${
              mode === m ? (m === "day" ? "text-ink" : "text-white") : "text-white/70 hover:text-white"
            }`}
          >
            {m === "day" ? <SunIcon width={16} height={16} strokeWidth={2} /> : <MoonIcon width={16} height={16} strokeWidth={2} />}
            {m === "day" ? "Morning" : "Night"}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sh-chip flex items-center gap-2.5 rounded-full border border-white/15 bg-black/30 py-2 pl-3 pr-4 text-[13px] font-bold text-white backdrop-blur-md">
        <span className="sh-batt relative flex h-3.5 w-7 items-center rounded-[3px] border-2 border-white/80 p-[1px] after:absolute after:-right-[4px] after:h-1.5 after:w-[2px] after:rounded-r after:bg-white/80">
          <span className={`block h-full rounded-[1px] ${day ? "sh-charge bg-[#4ADE80]" : "sh-drain bg-sun-yellow"}`} />
        </span>
        {day ? (
          <>Panels charging<span className="sh-flow ml-0.5 inline-flex gap-0.5"><i /><i /><i /></span></>
        ) : (
          <>Running on stored sun · silent</>
        )}
      </p>
    </div>
  );
}
