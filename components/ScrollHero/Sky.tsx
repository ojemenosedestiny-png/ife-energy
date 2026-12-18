import Image from "next/image";

/**
 * Hero sky (both photos CC0, Wikimedia Commons):
 *  - Morning: golden sunrise with sunbeams ("Sun Sunset Sky.jpg", cropped to the sky).
 *  - Night: real cumulus clouds ("Cumulus clouds in the sky.jpg"), darkened to moonlight.
 * Both drift very slowly; the section's data-mode crossfades between them.
 */
export default function Sky() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0b47a8]">
      {/* Morning: golden sunrise */}
      <div className="sh-day sky-photo absolute -inset-x-[6%] -top-[6%] bottom-0 origin-bottom">
        <Image src="/images/sky-sunrise-v3.webp" alt="" fill priority sizes="110vw" className="object-cover object-[50%_100%] md:object-[26%_100%]" />
      </div>
      <div className="sh-day absolute inset-x-0 top-0 h-[55%] bg-[linear-gradient(180deg,#0a3f9e_0%,rgb(16_86_196/0.75)_35%,transparent)]" />
      <div className="sh-day absolute inset-x-0 bottom-0 h-[30%] bg-[radial-gradient(60%_100%_at_50%_100%,rgb(255_190_90/0.35),transparent_70%)]" />

      {/* Night: moonlit clouds under a deep blue sky, plus the moon */}
      <div className="sh-night sky-photo sky-night absolute -inset-[6%]">
        <Image src="/images/sky-clouds.webp" alt="" fill sizes="110vw" className="object-cover object-[50%_60%]" />
      </div>
      <div className="sh-night absolute inset-0 bg-[linear-gradient(180deg,rgb(3_10_34/0.7),rgb(8_24_70/0.35)_55%,rgb(20_30_80/0.25))]" />
      <div className="sh-night sh-moon absolute right-[12%] top-[10%] h-14 w-14 rounded-full md:right-[52%] md:top-[14%] md:h-20 md:w-20" />
    </div>
  );
}
