import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Motion";
import { CtaBand, Label, PageHero, Title } from "@/components/ui";
import { AwardIcon, BoltIcon, PeopleIcon, ShieldIcon, WrenchIcon } from "@/components/Icons";
import { cardHover, imgZoom } from "@/lib/motion-classes";
import { founder, recognition } from "@/lib/site";
import { btnOutlineLight, btnPrimary, card } from "@/lib/ui";

export const metadata: Metadata = {
  title: "About Ifé Energy & Founder Christianah Madu",
  description:
    "Ifé Energy is a woman-led, youth-led Nigerian solar company founded by COREN-certified engineer Christianah Madu. Our mission: dependable, clean power for the people the grid left behind.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: ShieldIcon, title: "Dependable first", text: "We'd rather size a system honestly than sell one that lets you down." },
  { icon: PeopleIcon, title: "Access for all", text: "Power for coastal communities, students and small businesses, not just the few." },
  { icon: WrenchIcon, title: "We own the work", text: "We install, maintain and run every system ourselves. No hand-offs." },
  { icon: BoltIcon, title: "Women in energy", text: "We train and hire women and girls, and build careers in solar." },
];

const team = Array.from({ length: 4 }, (_, i) => ({ name: "[TEAM MEMBER NAME]", role: "[ROLE]", key: i }));

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="About Ifé Energy"
        title={<>Energy Always <span className="text-sun">&amp; Everywhere.</span></>}
        sub="A woman-led, youth-led Nigerian solar company. We design, install and maintain clean power for the people the grid left behind."
        aside={
          <div className="relative mx-auto w-full max-w-[380px]">
            <div aria-hidden className="absolute -inset-3 rounded-full border-2 border-dashed border-leaf/50" />
            <div aria-hidden className="absolute -right-2 top-8 h-24 w-24 rounded-full bg-sun/80 blur-2xl" />
            <div className="relative aspect-square overflow-hidden rounded-full border-[6px] border-white/90">
              <Image src={founder.photo} alt={`${founder.name}, ${founder.role} of Ifé Energy`} fill priority sizes="380px" className="object-cover" />
            </div>
            <div className="absolute -bottom-4 left-1/2 w-max -translate-x-1/2 rounded-2xl bg-white px-5 py-3 text-center text-ink shadow-card">
              <p className="font-display text-lg font-bold leading-tight">{founder.name}</p>
              <p className="text-[13px] font-semibold text-leaf-deep">{founder.role} · COREN-certified engineer</p>
            </div>
          </div>
        }
      >
        <a href="#story" className={btnPrimary}>Read our story</a>
        <Link href="/impact" className={btnOutlineLight}>See our impact</Link>
      </PageHero>

      {/* Story */}
      <section id="story" className="scroll-mt-32 container-x py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-40 lg:self-start">
            <Label>Our story</Label>
            <h2 className="mt-3 text-[34px] font-bold leading-[1.04] md:text-[50px]">{founder.headline}</h2>
          </Reveal>
          <Reveal delay={0.08} className="space-y-6 text-[18px] font-medium leading-[1.75] text-ink/80">
            <p className="first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[68px] first-letter:font-bold first-letter:leading-[0.85] first-letter:text-sun">
              {founder.story}
            </p>
            <p>{founder.bio}</p>
            <p>
              In 2022, at 19, she founded PrimeVolts Solar. By 20 she was a COREN-certified engineer. In 2025 her team built the 20 kWp Light Up Lives mini-grid in Ilaje, Ondo State, and in 2026 PrimeVolts became part of Ifé Energy.
            </p>
            <figure className="rounded-[20px] border-l-4 border-sun bg-warm p-6 md:p-8">
              <blockquote className="font-display text-[24px] font-bold leading-snug text-ink md:text-[28px]">&ldquo;{founder.vision}&rdquo;</blockquote>
              <figcaption className="mt-3 text-[14.5px] font-semibold text-muted">Our vision · {founder.name}</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="container-x pb-20 md:pb-28">
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal className={`${card} relative overflow-hidden p-8 md:p-12`}>
            <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgb(27_95_209/0.12),transparent_65%)]" />
            <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-sky">Our mission</p>
            <p className="relative mt-4 font-display text-[26px] font-bold leading-snug md:text-[32px]">{founder.mission}</p>
          </Reveal>
          <Reveal delay={0.08} className="relative overflow-hidden rounded-[20px] bg-navy p-8 text-white md:p-12">
            <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgb(255_106_0/0.4),transparent_65%)]" />
            <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-leaf">Our vision</p>
            <p className="relative mt-4 font-display text-[26px] font-bold leading-snug md:text-[32px]">{founder.vision}</p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-warm py-20 md:py-28">
        <div className="container-x">
          <Title eyebrow="What we stand for">How we work.</Title>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 0.06} className={`${card} p-7`}>
                <span className="font-display text-[15px] font-bold text-sun-deep">0{i + 1}</span>
                <Icon width={30} height={30} strokeWidth={1.7} className="mt-5 text-sky" />
                <h3 className="mt-4 font-sans text-[19px] font-bold">{title}</h3>
                <p className="mt-2 text-[15px] font-medium leading-relaxed text-muted">{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Journey */}
      <section className="relative overflow-hidden bg-navy-deep text-white">
        <div aria-hidden className="absolute -left-40 top-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgb(92_184_46/0.16),transparent_62%)]" />
        <div className="container-x relative py-20 md:py-28">
          <Title light eyebrow="Milestones">The journey so far.</Title>
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {founder.journey.map((j, i) => (
              <Reveal as="li" key={j.when} delay={i * 0.05} className="relative rounded-[20px] border border-white/10 bg-white/[0.04] p-7 transition hover:border-sun/50 hover:bg-white/[0.07]">
                <span className="absolute right-6 top-6 font-display text-[44px] font-bold leading-none text-white/[0.07]">0{i + 1}</span>
                <p className="font-display text-[22px] font-bold text-sun">{j.when}</p>
                <p className="mt-3 text-[16px] font-medium leading-relaxed text-white/80">{j.what}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Team */}
      <section className="container-x py-20 md:py-28">
        <Title eyebrow="Our team" sub="90% youth- and women-led. We install, maintain and run every system ourselves.">
          The people behind the power.
        </Title>
        <div className="mt-14 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="group relative aspect-[4/5] overflow-hidden rounded-[24px] shadow-card lg:aspect-auto lg:min-h-[520px]">
            <Image src="/images/team-nef.webp" alt="Two members of the team at the Nigeria Energy Forum, holding a solar mini-grid model" fill sizes="(min-width: 1024px) 470px, 100vw" className={`object-cover object-[50%_30%] ${imgZoom}`} />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/90 to-transparent p-6 pt-20 text-white">
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-leaf">On the road</p>
              <p className="mt-1 font-display text-xl font-bold">Showing our mini-grid model at the Nigeria Energy Forum.</p>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="group relative aspect-[4/3] overflow-hidden rounded-[24px] shadow-card lg:aspect-auto">
            <Image src="/images/roof-install.webp" alt="Ifé engineers in safety vests installing solar panels on a red roof" fill sizes="(min-width: 1024px) 700px, 100vw" className={`object-cover ${imgZoom}`} />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/90 to-transparent p-6 pt-20 text-white">
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-leaf">On the roof</p>
              <p className="mt-1 font-display text-xl font-bold">We install every system ourselves. No subcontractors.</p>
            </div>
          </Reveal>
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-5 lg:grid-cols-4">
          <Reveal as="li" className={`group overflow-hidden ${card} ${cardHover}`}>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src={founder.photo} alt={founder.name} fill sizes="(min-width: 1024px) 280px, 50vw" className={`object-cover ${imgZoom}`} />
            </div>
            <div className="p-5">
              <p className="font-display text-lg font-bold leading-tight">{founder.name}</p>
              <p className="mt-1 text-[13.5px] font-semibold text-leaf-deep">{founder.role}</p>
            </div>
          </Reveal>
          {team.slice(1).map((t, i) => (
            <Reveal as="li" key={t.key} delay={(i + 1) * 0.06} className={`overflow-hidden ${card}`}>
              <div className="grid aspect-[4/5] place-items-center bg-warm">
                <PeopleIcon width={44} height={44} className="text-muted/40" />
              </div>
              <div className="p-5">
                <p className="font-display text-lg font-bold leading-tight">{t.name}</p>
                <p className="mt-1 text-[13.5px] font-semibold text-leaf-deep">{t.role}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Recognition marquee */}
      <section aria-label="Recognition" className="overflow-hidden border-y border-line bg-white py-8">
        <div className="marquee flex w-max">
          {[...recognition, ...recognition].map((r, i) => (
            <span key={i} aria-hidden={i >= recognition.length} className="flex items-center gap-3 whitespace-nowrap pr-12 font-display text-[22px] font-bold text-navy/70">
              <AwardIcon width={22} height={22} className="text-sun" /> {r}
            </span>
          ))}
        </div>
      </section>

      <CtaBand title="Let's power what matters to you." sub="Buy a power station, plan a full system or partner on our next project.">
        <Link href="/solutions" className={btnPrimary}>Get a Solar Plan</Link>
        <Link href="/contact#partner" className={btnOutlineLight}>Partner with us</Link>
      </CtaBand>
    </>
  );
}
