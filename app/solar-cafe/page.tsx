import type { Metadata } from "next";
import Image from "next/image";
import { Counter, Reveal } from "@/components/Motion";
import { Label, PageHero, PhotoPlaceholder, Title } from "@/components/ui";
import EnquiryForm from "@/components/EnquiryForm";
import { AwardIcon, BoltIcon, PeopleIcon, PhoneIcon } from "@/components/Icons";
import { imgZoom } from "@/lib/motion-classes";
import { btnOutlineLight, btnPrimary, card } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Solar Café: Solar Power for Campuses",
  description:
    "Solar Café brings clean, reliable power to campus life. A Top 10 All On TIEC innovation, piloted with Campus Slate units at AUST Abuja.",
  alternates: { canonical: "/solar-cafe" },
};

const features = [
  { icon: PhoneIcon, tone: "bg-sun text-ink", title: "Charge", text: "Phones and laptops topped up on clean solar power, even during outages." },
  { icon: BoltIcon, tone: "bg-sky text-white", title: "Study", text: "Light and power for study sessions that don't end when the grid does." },
  { icon: PeopleIcon, tone: "bg-leaf-deep text-white", title: "Connect", text: "A shared space on campus where students meet, work and plan together." },
  { icon: AwardIcon, tone: "bg-navy text-sun-yellow", title: "Learn", text: "A live solar system students can see, study and learn to maintain." },
];

export default function SolarCafePage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Solar Café" }]}
        eyebrow="Solar Café"
        title={<>Where campus life <span className="text-sun">runs on sunlight.</span></>}
        sub="Solar Café brings clean, dependable power to students: a place to charge, study and connect, whatever the grid is doing."
        aside={
          <div className="group relative mx-auto w-full max-w-[520px]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] ring-1 ring-white/10">
              <Image src="/images/students.webp" alt="Students at an outdoor table using Ifé power stations" fill priority sizes="520px" className={`object-cover ${imgZoom}`} />
            </div>
            <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-white p-4 text-ink shadow-card md:-left-8">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-leaf-soft text-leaf-deep">
                <AwardIcon width={22} height={22} strokeWidth={2} />
              </span>
              <span>
                <span className="block text-[15px] font-bold leading-tight">All On TIEC 3.0</span>
                <span className="block text-[13px] font-semibold text-muted">Top 10 innovation</span>
              </span>
            </div>
          </div>
        }
      >
        <a href="#bring" className={btnPrimary}>Bring it to your campus</a>
        <a href="#pilot" className={btnOutlineLight}>See the AUST pilot</a>
      </PageHero>

      {/* Intro */}
      <section className="container-x py-20 md:py-28">
        <div className="grid items-end gap-8 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Label>Why Solar Café</Label>
            <h2 className="mt-3 text-[34px] font-bold leading-[1.04] md:text-[50px]">Students shouldn&apos;t have to study by phone torch.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-[17px] font-medium leading-relaxed text-muted">
              Our founder couldn&apos;t study at night growing up because the power kept going out. Solar Café is our answer for campuses: dependable solar power right where students learn and live.
            </p>
            <p className="mt-4 text-[17px] font-medium leading-relaxed text-muted">[SOLAR CAFÉ DESCRIPTION — confirm the setup, capacity and what each café includes.]</p>
          </Reveal>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, tone, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 0.06} className={`${card} group p-7`}>
              <span className={`grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:scale-110 ${tone}`}>
                <Icon width={26} height={26} strokeWidth={1.8} />
              </span>
              <h3 className="mt-6 font-display text-[24px] font-bold">{title}</h3>
              <p className="mt-2 text-[15.5px] font-medium leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Pilot */}
      <section id="pilot" className="relative scroll-mt-32 overflow-hidden bg-navy text-white">
        <div aria-hidden className="absolute -right-40 -top-20 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgb(255_106_0/0.22),transparent_62%)]" />
        <div className="container-x relative grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <Label light>The pilot · AUST Abuja</Label>
            <h2 className="mt-3 text-[34px] font-bold leading-[1.04] md:text-[50px]">Built, tested and running on campus.</h2>
            <p className="mt-6 text-[17px] font-medium leading-relaxed text-white/75">
              In 2026 we built Campus Slate units and piloted them at the African University of Science and Technology in Abuja.
            </p>
            <p className="mt-4 text-[17px] font-medium leading-relaxed text-white/75">[CAMPUS SLATE DESCRIPTION — what each unit does and what the pilot showed.]</p>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
              <div className="flex flex-col-reverse">
                <dt className="mt-2 text-[14px] font-semibold text-white/60">Campus Slate units</dt>
                <dd className="font-display text-[44px] font-bold leading-none"><Counter value={3} /></dd>
              </div>
              <div className="flex flex-col-reverse">
                <dt className="mt-2 text-[14px] font-semibold text-white/60">Students served</dt>
                <dd className="font-display text-[44px] font-bold leading-none">[N]</dd>
              </div>
              <div className="flex flex-col-reverse">
                <dt className="mt-2 text-[14px] font-semibold text-white/60">All On TIEC 3.0</dt>
                <dd className="font-display text-[44px] font-bold leading-none">Top 10</dd>
              </div>
            </dl>
          </Reveal>
          <Reveal delay={0.08} className="grid grid-cols-2 gap-4">
            <PhotoPlaceholder dark className="col-span-2 aspect-[16/10]" label="[PHOTO: Solar Café at AUST]" sub="Campus Slate units in use" />
            <PhotoPlaceholder dark className="aspect-square" label="[PHOTO: Students]" />
            <PhotoPlaceholder dark className="aspect-square" label="[PHOTO: Build]" />
          </Reveal>
        </div>
      </section>

      {/* Bring it */}
      <section id="bring" className="scroll-mt-32 bg-warm">
        <div className="container-x py-20 md:py-28">
          <Title eyebrow="For universities, schools & student unions" sub="Tell us about your campus and we'll plan a Solar Café that fits.">
            Bring Solar Café to your campus.
          </Title>
          <Reveal className={`${card} mx-auto mt-12 max-w-3xl p-6 md:p-10`}>
            <EnquiryForm
              id="cafe"
              subject="Hello Ifé Energy, we'd like a Solar Café on our campus."
              fields={[
                { name: "name", label: "Your name", required: true, autoComplete: "name", half: true },
                { name: "role", label: "Your role", placeholder: "e.g. Facilities manager, SU president", half: true },
                { name: "institution", label: "Institution", required: true, half: true },
                { name: "location", label: "City / State", required: true, half: true },
                { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel", half: true },
                { name: "students", label: "Number of students", half: true },
                { name: "notes", label: "Anything else we should know?", type: "textarea" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
