import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Motion";
import { Label, PageHero, PhotoPlaceholder, Title } from "@/components/ui";
import EnquiryForm from "@/components/EnquiryForm";
import { ArrowRight, BoltIcon, ChevronDown } from "@/components/Icons";
import { imgZoom } from "@/lib/motion-classes";
import { process, solutions, whatsappLink } from "@/lib/site";
import { btnOutlineLight, btnPrimary, card } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Solar Solutions for Homes, Businesses, Schools & Communities",
  description:
    "Solar systems designed, installed and maintained by Ifé Energy engineers: homes, shops, schools and campuses, health facilities and community mini-grids across Nigeria.",
  alternates: { canonical: "/solutions" },
};

const faqs = [
  { q: "How much does a solar system cost?", a: "It depends on what you want to power and for how long. After a short assessment we send a clear quote. [PRICING GUIDANCE]" },
  { q: "Do I need to own my roof?", a: "Not always. Portable power stations need no installation, and we can advise on systems for rented spaces." },
  { q: "Can I pay in instalments?", a: "[INSTALMENT / FINANCING OPTIONS]" },
  { q: "Which areas do you cover?", a: "We deliver nationwide. Installation coverage: [INSTALLATION AREAS]." },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
        eyebrow="Solar Solutions"
        title={<>Power, designed <span className="text-sun">around you.</span></>}
        sub="Every building uses power differently. Our engineers size each system to what you actually run, then install, monitor and maintain it."
        aside={
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[28px] ring-1 ring-white/10">
            <Image src="/images/house-solar.webp" alt="A home at dusk with solar panels on its roof" fill priority sizes="420px" className="object-cover object-[50%_35%]" />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-navy-deep/70 p-4 backdrop-blur-md">
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-leaf">From the team behind</p>
              <p className="mt-1 font-display text-lg font-bold leading-snug">A 20 kWp mini-grid powering two communities.</p>
            </div>
          </div>
        }
      >
        <a href="#plan" className={btnPrimary}>Get a Solar Plan</a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={btnOutlineLight}>Talk to an engineer</a>
      </PageHero>

      {/* Segment jump links */}
      <nav aria-label="Solutions" className="border-b border-line bg-white">
        <ul className="container-x flex gap-2 overflow-x-auto py-3">
          {solutions.map((s) => (
            <li key={s.id} className="shrink-0">
              <a href={`#${s.id}`} className="block rounded-full bg-warm px-4 py-2 text-[14px] font-bold transition hover:bg-navy hover:text-white">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Solutions */}
      <div className="container-x space-y-20 py-20 md:space-y-28 md:py-28">
        {solutions.map((s, i) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-t`} className="scroll-mt-40">
            <div className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <Reveal className="group relative">
                {s.image ? (
                  <div className="relative aspect-[5/4] overflow-hidden rounded-[24px] shadow-card">
                    <Image
                      src={s.image}
                      alt={s.alt}
                      fill
                      sizes="(min-width: 1024px) 560px, 100vw"
                      className={`object-cover ${imgZoom}`}
                    />
                  </div>
                ) : (
                  <PhotoPlaceholder className="aspect-[5/4]" label={`[PHOTO: ${s.title}]`} sub="Supply a real project photo" />
                )}
                <span className="absolute -bottom-5 left-6 rounded-2xl bg-white px-4 py-2.5 font-display text-[15px] font-bold shadow-card ring-1 ring-ink/5">
                  0{i + 1} <span className="text-muted">/ 0{solutions.length}</span>
                </span>
              </Reveal>
              <Reveal delay={0.08}>
                <Label>{s.kicker}</Label>
                <h2 id={`${s.id}-t`} className="mt-3 text-[34px] font-bold leading-[1.04] md:text-[48px]">{s.title}</h2>
                <p className="mt-5 text-[17px] font-medium leading-relaxed text-muted">{s.text}</p>
                <ul className="mt-7 space-y-3">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-[16px] font-semibold">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-leaf-soft text-leaf-deep">
                        <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden><path d="m3.5 8.5 3 3 6-7" /></svg>
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <a href="#plan" className="mt-8 inline-flex items-center gap-2 text-[15px] font-bold text-sky hover:gap-3">
                  Plan a system for {s.title.toLowerCase()} <ArrowRight width={18} height={18} strokeWidth={2.2} />
                </a>
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      {/* Process */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div aria-hidden className="absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgb(255_106_0/0.18),transparent_62%)]" />
        <div className="container-x relative py-20 md:py-28">
          <Title light eyebrow="How it works" sub="One team from first call to final check-up. No subcontractors.">
            From first call to switched on.
          </Title>
          <Reveal className="group relative mt-12 aspect-[16/9] overflow-hidden rounded-[24px] ring-1 ring-white/10 md:aspect-[21/8]">
            <Image src="/images/roof-install.webp" alt="Two Ifé engineers fixing solar panels onto a red corrugated roof" fill sizes="(min-width: 1240px) 1176px, 100vw" className={`object-cover object-[50%_40%] ${imgZoom}`} />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 max-w-sm text-[15px] font-bold md:bottom-7 md:left-7 md:text-lg">Our own engineers on the roof. Every install, every time.</p>
          </Reveal>
          <ol className="relative mt-14 grid gap-6 md:grid-cols-5 md:gap-4">
            <span aria-hidden className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-sun/0 via-sun/60 to-leaf/0 md:block" />
            {process.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08} className="relative">
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-sun font-display text-xl font-bold text-ink shadow-[0_12px_30px_-10px_rgb(255_106_0/0.8)]">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-sans text-[18px] font-bold">{p.title}</h3>
                <p className="mt-2 text-[15px] font-medium leading-relaxed text-white/70">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Plan form */}
      <section id="plan" className="scroll-mt-32 bg-warm">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <Label>Get a Solar Plan</Label>
            <h2 className="mt-3 text-[34px] font-bold leading-[1.04] md:text-[48px]">Tell us what you want to power.</h2>
            <p className="mt-5 text-[17px] font-medium leading-relaxed text-muted">
              Answer a few questions and an engineer will come back with a recommendation and a clear quote.
            </p>
            <div className="mt-8 flex items-center gap-4 rounded-2xl bg-navy p-5 text-white">
              <BoltIcon width={34} height={34} className="shrink-0 text-sun-yellow" />
              <p className="text-[15px] font-semibold leading-snug">Free assessment. No obligation. Real engineers, not salespeople.</p>
            </div>
          </Reveal>
          <Reveal delay={0.08} className={`${card} p-6 md:p-9`}>
            <EnquiryForm
              id="plan"
              subject="Hello Ifé Energy, I'd like a solar plan."
              fields={[
                { name: "name", label: "Full name", required: true, autoComplete: "name", half: true },
                { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel", half: true },
                { name: "type", label: "Building type", type: "select", required: true, options: solutions.map((s) => s.title), half: true },
                { name: "location", label: "City / State", required: true, placeholder: "e.g. Ikeja, Lagos", half: true },
                { name: "loads", label: "What do you want to power?", type: "textarea", placeholder: "e.g. 2 fans, fridge, TV, lights, laptop" },
                { name: "budget", label: "Budget range (optional)", placeholder: "₦" },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x py-20 md:py-24">
        <Title>Frequently asked</Title>
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className={`${card} group px-6 py-5 [&_summary::-webkit-details-marker]:hidden`}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-bold">
                {f.q}
                <ChevronDown width={20} height={20} className="shrink-0 transition group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-[15.5px] font-medium leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-10 text-center text-[15px] font-semibold text-muted">
          Prefer to buy a ready-made unit? <Link href="/shop" className="text-sky underline underline-offset-4">Shop power stations</Link>
        </p>
      </section>
    </>
  );
}
