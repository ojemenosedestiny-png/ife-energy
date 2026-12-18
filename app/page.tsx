import Image from "next/image";
import Link from "next/link";
import SignatureHero from "@/components/ScrollHero";
import ProductCard from "@/components/ProductCard";
import CategoryArt from "@/components/CategoryArt";
import NewsletterForm from "@/components/Newsletter";
import { Counter, RayDivider, Reveal } from "@/components/Motion";
import { cardHover, imgZoom } from "@/lib/motion-classes";
import {
  ArrowRight,
  AwardIcon,
  BoltIcon,
  PeopleIcon,
  PhoneIcon,
  PinIcon,
  PulseIcon,
  ShieldIcon,
  TruckIcon,
  WrenchIcon,
} from "@/components/Icons";
import { articles, categories, founder, impact, partners, products, recognition } from "@/lib/site";

export default function Home() {
  return (
    <>
      <SignatureHero />
      <TrustStrip />
      <Categories />
      <RayDivider />
      <Featured />
      <WhyIfe />
      <RayDivider />
      <Founder />
      <LightUpLives />
      <CampusBanner />
      <WomanLed />
      <Partners />
      <Articles />
      <RayDivider className="container-x !max-w-[1176px]" />
      <Newsletter />
    </>
  );
}

/* ───────────────────────── Shared ───────────────────────── */

const btnPrimary =
  "inline-flex h-[52px] items-center justify-center gap-2 rounded-xl bg-sun px-7 text-[15px] font-bold text-ink shadow-[0_12px_28px_-12px_rgb(255_106_0/0.9)] transition hover:bg-[#ff7d1f] active:scale-[0.98]";
const btnOutline =
  "inline-flex h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-ink bg-white px-7 text-[15px] font-bold text-ink transition hover:bg-ink hover:text-white active:scale-[0.98]";
const btnOutlineLight =
  "inline-flex h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-white/80 px-7 text-[15px] font-bold text-white transition hover:bg-white hover:text-ink active:scale-[0.98]";

function Label({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`text-[13px] font-bold uppercase tracking-[0.12em] ${light ? "text-leaf" : "text-leaf-deep"}`}>{children}</p>
  );
}

/** Centred section title with a short accent bar, as in a classic store layout. */
function Title({ children, sub, light = false }: { children: React.ReactNode; sub?: string; light?: boolean }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <h2 className={`text-[30px] font-bold leading-tight md:text-[40px] ${light ? "text-white" : "text-ink"}`}>{children}</h2>
      <span aria-hidden className="mx-auto mt-4 flex w-max gap-1.5"><span className="h-[3px] w-10 rounded-full bg-leaf" /><span className="h-[3px] w-3 rounded-full bg-sky" /></span>
      {sub && <p className={`mt-5 text-[17px] font-medium leading-relaxed ${light ? "text-white/75" : "text-muted"}`}>{sub}</p>}
    </Reveal>
  );
}

/* ───────────────────────── 1. Trust strip (sits under the scroll hero) ───────────────────────── */

function TrustStrip() {
  const trust = [
    { icon: ShieldIcon, title: "Secure Payment", text: "Paystack checkout" },
    { icon: TruckIcon, title: "Nationwide Delivery", text: "Across Nigeria" },
    { icon: WrenchIcon, title: "Installation & Maintenance", text: "Done by our team" },
    { icon: PhoneIcon, title: "Real Engineers", text: "You can call us" },
  ];
  return (
    <section aria-label="Why shop with us" className="relative bg-white pt-8 md:pt-10">
      <div className="container-x">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line shadow-card ring-1 ring-ink/[0.04] lg:grid-cols-4">
          {trust.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 0.05} className="flex items-center gap-3 bg-white p-4 md:gap-4 md:p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sky-soft text-sky md:h-12 md:w-12">
                <Icon width={22} height={22} strokeWidth={1.9} />
              </span>
              <span>
                <span className="block text-sm font-bold leading-snug md:text-[15px]">{title}</span>
                <span className="block text-[13px] font-medium text-muted">{text}</span>
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── 2. Shop by category ───────────────────────── */

function Categories() {
  return (
    <section className="container-x pb-20 pt-16 md:pb-24 md:pt-24">
      <Title>Shop by Category</Title>
      <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {categories.map((c, i) => (
          <Reveal as="li" key={c.slug} delay={i * 0.05}>
            <Link
              href={`/shop?category=${c.slug}`}
              className={`group flex h-full flex-col items-center rounded-[20px] bg-white p-5 text-center shadow-card ring-1 ring-ink/[0.04] ${cardHover}`}
            >
              <span className="relative block h-24 w-full transition duration-500 group-hover:scale-105 md:h-28">
                {c.image ? (
                  <Image src={c.image} alt="" fill sizes="160px" className={c.photo ? "rounded-xl object-cover" : "object-contain"} />
                ) : (
                  <CategoryArt name={c.icon} />
                )}
              </span>
              <span className="mt-4 text-[15px] font-bold leading-snug">{c.name}</span>
              <span className="mt-1 text-[13px] font-semibold text-sun-deep md:opacity-0 md:transition md:group-hover:opacity-100">Shop now →</span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ───────────────────────── 3. Featured products ───────────────────────── */

function Featured() {
  return (
    <section className="bg-warm py-20 md:py-24">
      <div className="container-x">
        <Title sub="Designed and assembled by our engineers. Silent, fuel-free power for the home, the shop and the classroom.">
          Featured Products
        </Title>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <ProductCard product={p} />
            </Reveal>
          ))}
          <Reveal delay={0.16} className="sm:col-span-2 lg:col-span-1">
            <div className="relative flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-[20px] bg-navy p-7 text-white md:p-8">
              <div aria-hidden className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgb(255_106_0/0.45),transparent_65%)]" />
              <BoltIcon width={40} height={40} className="relative mb-auto text-sun-yellow" strokeWidth={1.8} />
              <h3 className="relative mt-10 text-[28px] font-bold leading-tight">Need a full solar system?</h3>
              <p className="relative mt-3 text-[15px] font-medium leading-relaxed text-white/70">
                Tell us what you want to power. Our engineers will size a system for your home, school or business.
              </p>
              <Link href="/solutions" className={`${btnPrimary} relative mt-6 self-start`}>
                Get a Solar Plan
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="mt-10 text-center">
          <Link href="/shop" className={btnOutline}>View All Products</Link>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 4. Why choose Ifé ───────────────────────── */

function WhyIfe() {
  const reasons = [
    { icon: BoltIcon, tone: "bg-sun text-ink", title: "Proven Engineering", text: "Built by the team behind a 20 kWp mini-grid that powers two communities." },
    { icon: PulseIcon, tone: "bg-sky text-white", title: "Monitoring & Maintenance", text: "Included with our systems. We keep an eye on yours and come back to service it." },
    { icon: PeopleIcon, tone: "bg-leaf-deep text-white", title: "Woman-led & Youth-led", text: "Founded and led by a woman engineer, built by young Nigerians." },
    { icon: AwardIcon, tone: "bg-navy text-sun-yellow", title: "Award-winning", text: "Recognised by UNDP, the Anzisha Prize, All On, Forbes Africa and WIMBIZ." },
  ];
  return (
    <section className="container-x py-20 md:py-24">
      <Title>Why Choose Ifé Energy?</Title>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map(({ icon: Icon, tone, title, text }, i) => (
          <Reveal as="li" key={title} delay={i * 0.06} className={`group rounded-[20px] bg-white p-7 text-center shadow-card ring-1 ring-ink/[0.04] ${cardHover}`}>
            <span className={`mx-auto grid h-16 w-16 place-items-center rounded-full shadow-[0_10px_24px_-10px_rgb(11_37_69/0.5)] transition-transform duration-500 group-hover:scale-110 motion-reduce:group-hover:scale-100 ${tone}`}>
              <Icon width={28} height={28} strokeWidth={1.8} />
            </span>
            <h3 className="mt-5 font-sans text-[17px] font-bold">{title}</h3>
            <p className="mt-2 text-[15px] font-medium leading-relaxed text-muted">{text}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ───────────────────────── Founder story ───────────────────────── */

function Founder() {
  return (
    <section aria-labelledby="founder-title" className="relative overflow-hidden bg-leaf-soft/60">
      <div aria-hidden className="pointer-events-none absolute -right-32 top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgb(27_95_209/0.10),transparent_62%)]" />
      <div className="container-x relative py-20 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Portrait */}
          <Reveal className="group relative mx-auto w-full max-w-[420px]">
            <div aria-hidden className="absolute -inset-3 rounded-full border-2 border-dashed border-leaf/50" />
            <div aria-hidden className="absolute -right-2 top-6 h-20 w-20 rounded-full bg-sun/90 blur-2xl" />
            <div className="relative aspect-square overflow-hidden rounded-full border-[6px] border-white shadow-[0_30px_60px_-24px_rgb(11_37_69/0.45)]">
              <Image src={founder.photo} alt={`${founder.name}, ${founder.role} of Ifé Energy`} fill sizes="(min-width: 1024px) 420px, 80vw" className={`object-cover ${imgZoom}`} />
            </div>
            <div className="absolute -bottom-4 left-1/2 w-max -translate-x-1/2 rounded-2xl bg-white px-5 py-3 text-center shadow-card ring-1 ring-ink/5">
              <p className="font-display text-lg font-bold leading-tight">{founder.name}</p>
              <p className="text-[13px] font-semibold text-leaf-deep">{founder.role} · COREN-certified engineer</p>
            </div>
          </Reveal>

          {/* Story */}
          <Reveal delay={0.08}>
            <Label>Meet our founder</Label>
            <h2 id="founder-title" className="mt-4 text-[32px] font-bold leading-[1.08] md:text-[46px]">
              {founder.headline}
            </h2>
            <p className="mt-6 text-lg font-medium leading-relaxed text-ink/80">{founder.story}</p>
            <p className="mt-4 text-[16px] font-medium leading-relaxed text-muted">{founder.bio}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-5 shadow-card ring-1 ring-ink/[0.04]">
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-sky">Our mission</p>
                <p className="mt-2 text-[15px] font-semibold leading-snug">{founder.mission}</p>
              </div>
              <div className="rounded-2xl bg-navy p-5 text-white">
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-leaf">Our vision</p>
                <p className="mt-2 font-display text-xl font-bold leading-snug">{founder.vision}</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Journey timeline */}
        <div className="mt-20">
          <Reveal>
            <h3 className="text-center text-[24px] font-bold md:text-[30px]">The journey so far</h3>
          </Reveal>
          <ol className="relative mt-10 grid gap-8 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            <span aria-hidden className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-leaf/30 md:hidden lg:block lg:left-0 lg:right-0 lg:top-[11px] lg:bottom-auto lg:h-0.5 lg:w-auto" />
            {founder.journey.map((j, i) => (
              <Reveal as="li" key={j.when} delay={i * 0.06} className="relative pl-10 lg:pl-0 lg:pt-10">
                <span aria-hidden className="absolute left-0 top-0 grid h-6 w-6 place-items-center rounded-full bg-leaf-deep ring-4 ring-leaf-soft">
                  <span className="h-2 w-2 rounded-full bg-white" />
                </span>
                <p className="font-display text-lg font-bold text-leaf-deep">{j.when}</p>
                <p className="mt-1.5 text-[14.5px] font-medium leading-relaxed text-ink/80">{j.what}</p>
              </Reveal>
            ))}
          </ol>
          <div className="mt-12 text-center">
            <Link href="/about" className={btnOutline}>Read Christianah&apos;s story</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 5. Light Up Lives + impact numbers ───────────────────────── */

function LightUpLives() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-0 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgb(255_106_0/0.18),transparent_62%)]" />
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgb(92_184_46/0.16),transparent_62%)]" />
      <div className="container-x relative py-20 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Label light>Light Up Lives</Label>
            <h2 className="mt-4 text-[34px] font-bold leading-[1.05] md:text-[52px]">
              Two fishing communities. One mini-grid. No more dark nights.
            </h2>
            <p className="mt-6 text-lg font-medium leading-relaxed text-white/75">
              Since December 2025, our 20 kWp mini-grid has powered Odunbeeku and Ogungbeje, two coastal fishing communities in Ilaje, Ondo State.
            </p>
            <Link href="/impact" className={`${btnPrimary} mt-8`}>
              Read the Story <ArrowRight width={18} height={18} strokeWidth={2.2} />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="group relative aspect-[4/3] overflow-hidden rounded-[20px] ring-1 ring-white/10">
              <Image
                src="/images/light-up-lives.webp"
                alt="A woman in a Light Up Lives shirt celebrating beside the mini-grid's solar panels"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className={`object-cover ${imgZoom}`}
              />
              <p className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-navy-deep/70 px-4 py-2 text-[13px] font-bold backdrop-blur-md">
                <PinIcon width={16} height={16} className="text-sun-yellow" /> Ilaje, Ondo State
              </p>
            </div>
          </Reveal>
        </div>

        <RayDivider className="mt-16 !bg-white/10" />

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {impact.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="flex flex-col-reverse justify-end gap-2">
              <dt className="text-[15px] font-medium leading-snug text-white/65">{s.label}</dt>
              <dd className="font-display text-[44px] font-bold leading-none md:text-[56px]">
                <span aria-hidden className="mb-4 block h-1 w-8 rounded-full bg-leaf" />
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ───────────────────────── 6. Full-width campus banner ───────────────────────── */

function CampusBanner() {
  return (
    <section className="group relative isolate overflow-hidden">
      <Image
        src="/images/students.webp"
        alt="Four students at an outdoor school table exploring orange and red Ifé power stations"
        fill
        sizes="100vw"
        className="-z-10 object-cover object-[65%_40%] transition-transform duration-[1600ms] ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/95 via-navy/55 to-navy/10 md:bg-gradient-to-r md:from-navy/90 md:via-navy/55 md:to-transparent" />
      <div className="container-x flex min-h-[560px] items-end py-14 md:min-h-[600px] md:items-center md:py-20">
        <Reveal className="max-w-xl text-white">
          <Label light>Schools &amp; Campuses</Label>
          <h2 className="mt-4 text-[34px] font-bold leading-[1.05] md:text-[52px]">Power for campuses and schools.</h2>
          <p className="mt-5 text-lg font-medium leading-relaxed text-white/80">
            Reliable solar for classrooms, labs, hostels and study spaces, so learning doesn&apos;t stop when the grid does.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/solutions#institutions" className={btnPrimary}>Get a Solar Plan</Link>
            <Link href="/solar-cafe" className={btnOutlineLight}>See Solar Café</Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── 7. Woman-led + recognition ───────────────────────── */

function WomanLed() {
  return (
    <section className="container-x py-20 md:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Label>Our Team</Label>
          <h2 className="mt-4 text-[34px] font-bold leading-[1.05] md:text-[48px]">
            Woman-led. Youth-led. <span className="text-leaf-deep">Award-winning.</span>
          </h2>
          <p className="mt-5 text-lg font-medium leading-relaxed text-muted">
            Our team is 90% youth- and women-led. We install, maintain and run every system ourselves.
          </p>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {recognition.map((r) => (
              <li key={r} className="flex items-center gap-4 py-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-leaf-soft text-leaf-deep">
                  <AwardIcon width={18} height={18} strokeWidth={2} />
                </span>
                <span className="text-[16px] font-bold">{r}</span>
              </li>
            ))}
          </ul>
          <Link href="/about" className={`${btnOutline} mt-8`}>Meet the Team</Link>
        </Reveal>
        <Reveal delay={0.1} className="group relative mx-auto w-full max-w-[560px] overflow-hidden">
          <Image
            src="/images/woman-orange.webp"
            alt="Smiling young woman holding an orange Ifé portable power station"
            width={1200}
            height={800}
            sizes="(min-width: 1024px) 560px, 100vw"
            className={`relative h-auto w-full ${imgZoom}`}
          />
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── 8. Partners ───────────────────────── */

function Partners() {
  return (
    <section aria-labelledby="partners-title" className="border-y border-sky/10 bg-sky-soft/60 py-12">
      <div className="container-x flex flex-col items-center gap-8 md:flex-row md:justify-between">
        <h2 id="partners-title" className="shrink-0 font-sans text-sm font-bold uppercase tracking-[0.12em] text-muted">
          Our Partners
        </h2>
        {/* TODO: replace text with partner logo files once approved for use */}
        <ul className="grid w-full grid-cols-2 items-center gap-6 md:flex md:w-auto md:gap-14">
          {partners.map((p) => (
            <li key={p} className="text-center font-display text-xl font-bold text-navy/45 transition hover:text-navy md:text-2xl">
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── 9. Articles ───────────────────────── */

function Articles() {
  return (
    <section className="container-x py-20 md:py-24">
      <Title>Latest Articles</Title>
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {articles.map((a, i) => (
          <Reveal as="li" key={a.slug} delay={i * 0.07}>
            <article className={`group relative flex h-full flex-col overflow-hidden rounded-[20px] bg-white shadow-card ring-1 ring-ink/[0.04] ${cardHover}`}>
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line/70 bg-white">
                <Image
                  src={a.image}
                  alt={a.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className={`${"cover" in a && a.cover ? "object-cover" : "object-contain p-4"} ${imgZoom}`}
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="flex items-center gap-2 text-[13px] font-semibold text-muted">
                  <span>{a.date}</span>
                  <span aria-hidden>|</span>
                  <span className="text-leaf-deep">{a.tag}</span>
                </p>
                <h3 className="mt-2 font-sans text-lg font-bold leading-snug">
                  <Link href={`/blog/${a.slug}`} className="after:absolute after:inset-0 after:content-['']">
                    {a.title}
                  </Link>
                </h3>
                <p className="mt-2 text-[15px] font-medium leading-relaxed text-muted">{a.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-sky">
                  Read More <ArrowRight width={16} height={16} strokeWidth={2.2} className="transition group-hover:translate-x-1" />
                </span>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <Link href="/blog" className={btnOutline}>View All Articles</Link>
      </div>
    </section>
  );
}

/* ───────────────────────── 10. Newsletter ───────────────────────── */

function Newsletter() {
  return (
    <section className="container-x pb-20 md:pb-24">
      <Reveal className="relative overflow-hidden rounded-[24px] bg-navy px-6 py-10 md:px-14 md:py-14">
        <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgb(255_184_0/0.45),transparent_65%)]" />
        <div aria-hidden className="absolute -bottom-28 left-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgb(92_184_46/0.35),transparent_65%)]" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-lg">
            <h2 className="text-[30px] font-bold leading-tight text-white md:text-[40px]">Good energy. <span className="text-leaf">In your inbox.</span></h2>
            <p className="mt-2 text-[16px] font-semibold text-white/70">New products, impact stories and practical solar tips. No spam.</p>
          </div>
          <NewsletterForm variant="onNavy" />
        </div>
      </Reveal>
    </section>
  );
}
