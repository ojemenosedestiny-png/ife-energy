import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { Breadcrumbs, CtaBand, Label, Title } from "@/components/ui";
import { Reveal } from "@/components/Motion";
import { ShieldIcon, TruckIcon, WrenchIcon, PulseIcon, ChevronDown } from "@/components/Icons";
import { categories, products, site, specRows, whatsappLink } from "@/lib/site";
import { btnOutlineLight, btnPrimary, card } from "@/lib/ui";
import BuyBox, { Gallery } from "./BuyBox";
import ExplodedView from "./ExplodedView";
import Link from "next/link";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name} ${p.capacity} ${p.category.replace(/s$/, "")}`,
    description: `${p.alt}. ${p.highlights.join(", ")}. Delivered across Nigeria with installation and support from Ifé Energy.`,
    alternates: { canonical: `/shop/${p.slug}` },
    openGraph: { images: [p.image] },
  };
}

const faqs = [
  { q: "How long does delivery take?", a: "[DELIVERY TIMES — e.g. Lagos and Abuja, other states.]" },
  { q: "Can it charge from solar panels?", a: "[SOLAR CHARGING DETAILS — compatible panels and input.]" },
  { q: "What does the warranty cover?", a: "[WARRANTY TERMS]" },
  { q: "Do you install and service it?", a: "Yes. Our own engineers install, monitor and maintain the systems we sell. Message us to book a visit." },
];

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const cat = categories.find((c) => c.name === product.category);
  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: `${site.url}${product.image}`,
    description: product.description,
    brand: { "@type": "Brand", name: site.name },
    category: product.category,
    ...(product.priceNGN != null && {
      offers: { "@type": "Offer", priceCurrency: "NGN", price: product.priceNGN, availability: "https://schema.org/InStock", url: `${site.url}/shop/${product.slug}` },
    }),
  };

  const perks = [
    { icon: TruckIcon, title: "Nationwide delivery", text: "[DELIVERY TIME]" },
    { icon: WrenchIcon, title: "Installation available", text: "By our own engineers" },
    { icon: ShieldIcon, title: "Secure checkout", text: "Paid through Paystack" },
    { icon: PulseIcon, title: "Warranty", text: "[WARRANTY PERIOD]" },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-warm/60">
        <div className="container-x pb-16 pt-8 md:pb-24 md:pt-10">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Shop", href: "/shop" },
              ...(cat ? [{ label: cat.name, href: `/shop?category=${cat.slug}` }] : []),
              { label: product.name },
            ]}
          />
          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Gallery product={product} />
            </Reveal>
            <Reveal delay={0.08} className="lg:pt-4">
              <p className="text-[14px] font-bold text-sky">{product.category}</p>
              <h1 className="mt-2 text-[38px] font-bold leading-[1.02] md:text-[52px]">{product.name}</h1>
              <p className="mt-2 text-lg font-semibold text-muted">{product.capacity}</p>
              <p className="mt-5 text-[16.5px] font-medium leading-relaxed text-ink/80">{product.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {product.highlights.map((h) => (
                  <li key={h} className="rounded-lg bg-white px-3 py-1.5 text-[13.5px] font-bold text-ink/85 ring-1 ring-ink/[0.06]">{h}</li>
                ))}
              </ul>
              <div className="my-7 h-px bg-line" />
              <BuyBox product={product} />
              <ul className="mt-8 grid grid-cols-2 gap-3">
                {perks.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex items-start gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-ink/[0.05]">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sky-soft text-sky">
                      <Icon width={20} height={20} strokeWidth={1.9} />
                    </span>
                    <span>
                      <span className="block text-[14px] font-bold leading-snug">{title}</span>
                      <span className="block text-[12.5px] font-medium text-muted">{text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {product.exploded && (
        <section className="relative overflow-hidden bg-[#07090c] text-white">
          <div className="container-x py-20 md:py-28">
            <Title light eyebrow="Inside the station" sub="Four layers, engineered to work together and built to last.">
              Engineered to power every hour.
            </Title>
            <div className="mt-12">
              <ExplodedView />
            </div>
          </div>
        </section>
      )}

      <section className="container-x py-20 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <Label>Specifications</Label>
            <h2 className="mt-3 text-[30px] font-bold leading-tight md:text-[40px]">The technical details.</h2>
            <dl className={`${card} mt-8 divide-y divide-line overflow-hidden`}>
              {specRows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-2 gap-4 px-6 py-4">
                  <dt className="text-[15px] font-semibold text-muted">{k}</dt>
                  <dd className="text-[15px] font-bold">{k === "Battery capacity" ? product.capacity : v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.08}>
            <Label>Good to know</Label>
            <h2 className="mt-3 text-[30px] font-bold leading-tight md:text-[40px]">Questions, answered.</h2>
            <div className="mt-8 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className={`${card} group px-6 py-5 [&_summary::-webkit-details-marker]:hidden`}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-bold">
                    {f.q}
                    <ChevronDown width={20} height={20} className="shrink-0 transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-[15px] font-medium leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-warm py-20 md:py-24">
          <div className="container-x">
            <Title>You might also like</Title>
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <Reveal as="li" key={p.id} delay={i * 0.06}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand title="Need more power than one station?" sub="Our engineers design full solar systems for homes, shops and schools.">
        <Link href="/solutions" className={btnPrimary}>Get a Solar Plan</Link>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={btnOutlineLight}>Talk to an engineer</a>
      </CtaBand>
    </>
  );
}
