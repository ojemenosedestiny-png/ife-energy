import ScrollHero from "./ScrollHero";
import StaticHero from "./StaticHero";

/**
 * Signature home hero. The scroll story renders for everyone; people who
 * prefer reduced motion get the still Scene 6 instead (pure CSS switch, no flash).
 */
export default function SignatureHero() {
  return (
    <>
      <div className="motion-reduce:hidden">
        <ScrollHero />
      </div>
      <div className="hidden motion-reduce:block">
        <StaticHero />
      </div>
    </>
  );
}
