import Link from "next/link";
import StationLayers, { LAYER_LABELS } from "./StationLayers";

/** Reduced-motion version of the scroll hero: Scene 6 as a still image, plus the main headline and actions. */
export default function StaticHero() {
  return (
    <section aria-label="Ifé Energy" className="relative overflow-hidden bg-[#050608] text-white">
      <div aria-hidden className="absolute right-0 top-1/2 h-[700px] w-[700px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_120_30/0.28),transparent)]" />
      <div className="container-x relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-sun-yellow">Energy Always &amp; Everywhere</p>
          <h1 className="mt-3 text-[44px] font-bold leading-[0.98] sm:text-[60px] lg:text-[72px]">Solar energy, by design.</h1>
          <p className="mt-5 max-w-[460px] text-lg font-medium leading-relaxed text-white/75">
            Solar power stations and systems for homes, schools, businesses and the communities the grid left behind.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/shop?category=power-stations" className="inline-flex h-[52px] items-center justify-center rounded-xl bg-sun px-7 text-[15px] font-bold text-ink">
              Shop Power Stations
            </Link>
            <Link href="/solutions" className="inline-flex h-[52px] items-center justify-center rounded-xl border-2 border-white/80 px-7 text-[15px] font-bold text-white">
              Get a Solar Plan
            </Link>
          </div>
          <h2 className="mt-14 text-[28px] font-bold leading-tight md:text-[36px]">Engineered to power every hour.</h2>
          <Link href="/shop/orange-power-station" className="mt-4 inline-flex font-bold text-sun-yellow underline-offset-4 hover:underline">
            Explore the Ifé Power Station →
          </Link>
        </div>
        <div>
          <div className="mx-auto w-full max-w-[520px] px-6" style={{ perspective: 1600 }}>
            <StationLayers exploded />
          </div>
          <ol className="mx-auto mt-14 grid max-w-[520px] grid-cols-2 gap-3 text-sm font-semibold text-white/85">
            {LAYER_LABELS.map((l, i) => (
              <li key={l.key} className="flex items-center gap-2">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white text-[10px] font-bold text-ink">{i + 1}</span>
                {l.text}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
