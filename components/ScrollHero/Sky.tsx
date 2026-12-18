import Image from "next/image";

/**
 * Hero sky (both photos CC0, Wikimedia Commons):
 *  - Morning: bright blue sky with white clouds ("Clouds in blue sky (35165446143).jpg").
 *  - Night: real cumulus clouds ("Cumulus clouds in the sky.jpg"), darkened to moonlight.
 * Both drift very slowly; the section's data-mode crossfades between them.
 */
export default function Sky() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0b47a8]">
      {/* Morning: bright blue sky, white clouds high up (CC0, Wikimedia Commons "Clouds in blue sky (35165446143).jpg") */}
      <div className="sh-day absolute inset-0 bg-[linear-gradient(180deg,#1a5fd4_0%,#3a8be6_36%,#86c1f4_70%,#e2f1ff_100%)]" />
      <div className="sh-day sky-photo absolute -inset-x-[6%] top-0 h-[50%] origin-top [mask-image:linear-gradient(to_bottom,black_45%,transparent)]">
        <Image src="/images/sky-day.webp" alt="" fill priority sizes="110vw" className="object-cover object-[50%_0%] [filter:brightness(1.1)_saturate(1.04)]" />
      </div>
      {/* soft haze toward the horizon */}
      <div className="sh-day absolute inset-x-0 bottom-0 h-[48%] bg-[linear-gradient(to_top,rgb(228_242_255/0.8),rgb(200_228_255/0.35)_55%,transparent)]" />

      {/* Night: moonlit clouds under a deep blue sky, plus the moon */}
      <div className="sh-night sky-photo sky-night absolute -inset-[6%]">
        <Image src="/images/sky-clouds.webp" alt="" fill sizes="110vw" className="object-cover object-[50%_60%]" />
      </div>
      <div className="sh-night absolute inset-0 bg-[linear-gradient(180deg,rgb(3_10_34/0.7),rgb(8_24_70/0.35)_55%,rgb(20_30_80/0.25))]" />
      <div className="sh-night sh-moon absolute right-[12%] top-[10%] h-14 w-14 rounded-full md:right-[14%] md:top-[14%] md:h-20 md:w-20" />
    </div>
  );
}
