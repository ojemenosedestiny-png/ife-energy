import Image from "next/image";

/**
 * Hero sky: a real cumulus photo (CC0, Wikimedia Commons "Cumulus clouds in the sky.jpg"),
 * colour-graded deep blue. It drifts slowly; at night the same clouds turn moonlit.
 */
export default function Sky() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0b47a8]">
      <div className="sky-photo absolute -inset-[6%]">
        <Image src="/images/sky-clouds.webp" alt="" fill priority sizes="110vw" className="object-cover object-[50%_60%]" />
      </div>

      {/* Morning: warm haze near the horizon */}
      <div className="sh-day absolute inset-x-0 bottom-0 h-[35%] bg-[radial-gradient(70%_100%_at_60%_100%,rgb(255_214_160/0.45),transparent_70%)]" />

      {/* Night: deep blue over the moonlit clouds, plus the moon */}
      <div className="sh-night absolute inset-0 bg-[linear-gradient(180deg,rgb(3_10_34/0.7),rgb(8_24_70/0.35)_55%,rgb(20_30_80/0.25))]" />
      <div className="sh-night sh-moon absolute right-[12%] top-[10%] h-14 w-14 rounded-full md:right-[52%] md:top-[14%] md:h-20 md:w-20" />
    </div>
  );
}
