import Image from "next/image";

/**
 * Hero sky (both photos CC0, Wikimedia Commons):
 *  - Morning: bright blue sky with white clouds ("Clouds in blue sky.jpg", public domain).
 *  - Night: real cumulus clouds ("Cumulus clouds in the sky.jpg"), darkened to moonlight.
 * Both drift very slowly; the section's data-mode crossfades between them.
 */
export default function Sky() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0b47a8]">
      {/* Morning: bright blue sky, white clouds high up (public domain, Wikimedia Commons "Clouds in blue sky.jpg") */}
      <div className="sh-day absolute inset-0 bg-[linear-gradient(180deg,#2a72d4_0%,#3c86dc_55%,#7db6ee_100%)]" />
      <div className="sh-day sky-photo absolute -inset-x-[6%] -top-[40%] h-[112%] origin-top [mask-image:linear-gradient(to_bottom,black_68%,transparent_96%)]">
        <Image src="/images/sky-day.webp" alt="" fill priority sizes="110vw" className="object-cover object-[50%_0%]" />
      </div>

      {/* Night: moonlit clouds under a deep blue sky, plus the moon */}
      <div className="sh-night sky-photo sky-night absolute -inset-[6%]">
        <Image src="/images/sky-clouds.webp" alt="" fill sizes="110vw" className="object-cover object-[50%_60%]" />
      </div>
      <div className="sh-night absolute inset-0 bg-[linear-gradient(180deg,rgb(3_10_34/0.7),rgb(8_24_70/0.35)_55%,rgb(20_30_80/0.25))]" />
      <div className="sh-night sh-moon absolute right-[12%] top-[10%] h-14 w-14 rounded-full md:right-[52%] md:top-[14%] md:h-20 md:w-20" />
    </div>
  );
}
