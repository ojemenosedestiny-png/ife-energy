import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Counter, RayDivider, Reveal } from "@/components/Motion";
import { CtaBand, Label, PageHero, Title } from "@/components/ui";
import { AwardIcon, BoltIcon, PeopleIcon, PinIcon } from "@/components/Icons";
import { imgZoom } from "@/lib/motion-classes";
import { founder, impact, partners, recognition } from "@/lib/site";
import { btnOutlineLight, btnPrimary, card } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Our Impact: Light Up Lives & Clean Energy Access",
  description:
    "How Ifé Energy is bringing clean, dependable power to communities the grid left behind, from the 20 kWp Light Up Lives mini-grid in Ilaje to training 300+ women and girls in solar.",
  alternates: { canonical: "/impact" },
};

const facts = [
  { k: "20 kWp", v: "Solar mini-grid" },
  { k: "2", v: "Fishing communities" },
  { k: "Dec 2025", v: "Switched on" },
  { k: "Ilaje", v: "Ondo State" },
];

const pillars = [
  {
    icon: BoltIcon,
    tone: "bg-sun text-ink",
    title: "Energy access",
    text: "Mini-grids and solar systems for coastal communities, schools and small businesses the national grid doesn't reach.",
  },
  {
    icon: PeopleIcon,
    tone: "bg-leaf-deep text-white",
    title: "Women in energy",
    text: "Hands-on solar training for women and girls, so they can build careers in STEM and the energy sector.",
  },
  {
    icon: AwardIcon,
    tone: "bg-sky text-white",
    title: "Education",
    text: "Light for children to study after dark, and power for classrooms, labs and campus study spaces.",
  },
];

const quotes = [
  { quote: "[QUOTE FROM A COMMUNITY MEMBER IN ODUNBEEKU]", name: "[NAME]", role: "[ROLE], Odunbeeku" },
  { quote: "[QUOTE FROM A TRAINEE]", name: "[NAME]", role: "Solar training graduate" },
  { quote: "[QUOTE FROM A PARTNER]", name: "[NAME]", role: "[ORGANISATION]" },
];

export default function ImpactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Our Impact" }]}
        eyebrow="Our Impact"
        title={<>Power for the people <span className="text-sun">the grid left behind.</span></>}
        sub="We measure success in lit homes, study hours and skills, not just kilowatts. Here's what clean, dependable power has changed so far."
      >
        <Link href="/contact#partner" className={btnPrimary}>Partner with us</Link>
        <a href="#light-up-lives" className={btnOutlineLight}>Read the story</a>
      </PageHero>

      {/* Numbers */}
      <section aria-label="Impact in numbers" className="relative bg-white">
        <div className="container-x -mt-px py-16 md:py-20">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-line shadow-card ring-1 ring-ink/[0.04] md:grid-cols-3 lg:grid-cols-5">
            {impact.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06} className="flex flex-col-reverse justify-end gap-2 bg-white p-6 md:p-7">
                <dt className="text-[14.5px] font-semibold leading-snug text-muted">{s.label}</dt>
                <dd className="font-display text-[40px] font-bold leading-none text-ink md:text-[50px]">
                  <span aria-hidden className="mb-4 block h-1 w-8 rounded-full bg-leaf" />
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Light Up Lives */}
      <section id="light-up-lives" className="scroll-mt-32 bg-warm">
        <div className="container-x grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Label>Light Up Lives</Label>
            <h2 className="mt-3 text-[34px] font-bold leading-[1.04] md:text-[50px]">Two fishing communities. One mini-grid. No more dark nights.</h2>
            <p className="mt-6 text-[17px] font-medium leading-relaxed text-muted">
              Since December 2025, our 20 kWp solar mini-grid has powered Odunbeeku and Ogungbeje, two coastal fishing communities in Ilaje, Ondo State, that had never been connected to the national grid.
            </p>
            <p className="mt-4 text-[17px] font-medium leading-relaxed text-muted">[STORY — what changed for families, fishers and traders since the grid went live.]</p>
            <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {facts.map((f) => (
                <div key={f.v} className="rounded-2xl bg-white p-4 ring-1 ring-ink/[0.05]">
                  <dt className="sr-only">{f.v}</dt>
                  <dd className="font-display text-[22px] font-bold leading-none">{f.k}</dd>
                  <p aria-hidden className="mt-1.5 text-[12.5px] font-semibold text-muted">{f.v}</p>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.08} className="grid grid-cols-2 gap-4">
            <div className="group relative col-span-2 aspect-[16/10] overflow-hidden rounded-[20px] shadow-card">
              <Image src="/images/light-up-lives.webp" alt="A woman in a Light Up Lives shirt celebrating beside the mini-grid's solar panels" fill sizes="(min-width: 1024px) 560px, 100vw" className={`object-cover ${imgZoom}`} />
              <p className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-navy-deep/70 px-4 py-2 text-[13px] font-bold text-white backdrop-blur-md">
                <PinIcon width={16} height={16} className="text-sun-yellow" /> Odunbeeku &amp; Ogungbeje, Ilaje
              </p>
            </div>
            <div className="group relative aspect-square overflow-hidden rounded-[20px] shadow-card">
              <Image src="/images/roof-install.webp" alt="Ifé engineers installing solar panels on a roof" fill sizes="(min-width: 1024px) 270px, 50vw" className={`object-cover object-[30%_50%] ${imgZoom}`} />
            </div>
            <div className="group relative aspect-square overflow-hidden rounded-[20px] shadow-card">
              <Image src="/images/team-nef.webp" alt="Two members of the team at the Nigeria Energy Forum with a solar mini-grid model" fill sizes="(min-width: 1024px) 270px, 50vw" className={`object-cover object-[50%_35%] ${imgZoom}`} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pillars */}
      <section className="container-x py-20 md:py-28">
        <Title eyebrow="What we focus on" sub="Three areas where reliable power changes the most.">
          Impact that lasts.
        </Title>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {pillars.map(({ icon: Icon, tone, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 0.07} className={`${card} group p-8`}>
              <span className={`grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:scale-110 ${tone}`}>
                <Icon width={26} height={26} strokeWidth={1.8} />
              </span>
              <h3 className="mt-6 font-display text-[24px] font-bold">{title}</h3>
              <p className="mt-3 text-[15.5px] font-medium leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Women in energy */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div aria-hidden className="absolute -left-40 bottom-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgb(92_184_46/0.18),transparent_62%)]" />
        <div className="container-x relative grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
          <Reveal className="group relative overflow-hidden rounded-[24px]">
            <Image src="/images/woman-orange.webp" alt="Young woman holding an orange Ifé power station" width={1200} height={800} sizes="(min-width: 1024px) 560px, 100vw" className={`h-auto w-full ${imgZoom}`} />
          </Reveal>
          <Reveal delay={0.08}>
            <Label light>Women in energy</Label>
            <h2 className="mt-3 text-[34px] font-bold leading-[1.04] md:text-[50px]">
              <Counter value={300} suffix="+" /> women and girls trained in solar.
            </h2>
            <p className="mt-6 text-[17px] font-medium leading-relaxed text-white/75">
              Our founder discovered solar at a bootcamp at 16. Since 2023, with partner organisations, we&apos;ve passed that on: practical training in solar technology and climate awareness for women and girls.
            </p>
            <p className="mt-4 text-[17px] font-medium leading-relaxed text-white/75">Our team is 90% youth- and women-led.</p>
            <Link href="/contact#partner" className={`${btnPrimary} mt-8`}>Sponsor a training cohort</Link>
          </Reveal>
        </div>
      </section>

      {/* Voices */}
      <section className="container-x py-20 md:py-28">
        <Title eyebrow="Voices">In their words.</Title>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {quotes.map((q, i) => (
            <Reveal as="li" key={i} delay={i * 0.07} className={`${card} flex flex-col p-8`}>
              <span aria-hidden className="font-display text-[64px] leading-[0.6] text-sun">&ldquo;</span>
              <blockquote className="mt-4 flex-1 text-[18px] font-semibold leading-relaxed">{q.quote}</blockquote>
              <p className="mt-6 text-[15px] font-bold">{q.name}</p>
              <p className="text-[13.5px] font-semibold text-muted">{q.role}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Timeline */}
      <section className="bg-leaf-soft/60">
        <div className="container-x py-20 md:py-28">
          <Title eyebrow="Milestones">The journey so far.</Title>
          <ol className="relative mx-auto mt-14 max-w-3xl">
            <span aria-hidden className="absolute bottom-2 left-[11px] top-2 w-0.5 bg-leaf/40 md:left-1/2 md:-translate-x-1/2" />
            {founder.journey.map((j, i) => (
              <Reveal
                as="li"
                key={j.when}
                delay={i * 0.05}
                className={`relative pb-10 pl-12 last:pb-0 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12 md:text-right"}`}
              >
                <span aria-hidden className={`absolute left-0 top-1 grid h-6 w-6 place-items-center rounded-full bg-leaf-deep ring-4 ring-leaf-soft ${i % 2 ? "md:-left-3" : "md:left-auto md:-right-3"}`}>
                  <span className="h-2 w-2 rounded-full bg-white" />
                </span>
                <p className="font-display text-xl font-bold text-leaf-deep">{j.when}</p>
                <p className="mt-1.5 text-[15.5px] font-medium leading-relaxed text-ink/80">{j.what}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Recognition & partners */}
      <section className="container-x py-20 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Label>Recognition</Label>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {recognition.map((r) => (
                <li key={r} className="flex items-center gap-4 py-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-leaf-soft text-leaf-deep">
                    <AwardIcon width={19} height={19} strokeWidth={2} />
                  </span>
                  <span className="text-[17px] font-bold">{r}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <Label>Partners</Label>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {partners.map((p) => (
                <li key={p} className="grid min-h-[110px] place-items-center rounded-2xl bg-sky-soft/70 p-5 text-center font-display text-xl font-bold text-navy/70">
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-center gap-2 text-[13.5px] font-medium text-muted">
              <PinIcon width={16} height={16} /> Partner logos to be added once approved for use.
            </p>
          </Reveal>
        </div>
        <RayDivider className="mt-20" />
      </section>

      <div className="-mt-20">
        <CtaBand title="Help us light up the next community." sub="Fund a mini-grid, sponsor a training cohort or bring solar to your campus.">
          <Link href="/contact#partner" className={btnPrimary}>Partner with us</Link>
          <Link href="/solar-cafe" className={btnOutlineLight}>See Solar Café</Link>
        </CtaBand>
      </div>
    </>
  );
}
