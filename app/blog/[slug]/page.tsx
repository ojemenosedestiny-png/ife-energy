import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Motion";
import { Breadcrumbs, CtaBand } from "@/components/ui";
import { ArrowRight } from "@/components/Icons";
import { articles, founder, site } from "@/lib/site";
import { btnOutlineLight, btnPrimary, card } from "@/lib/ui";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) return {};
  return { title: a.title, description: a.excerpt, alternates: { canonical: `/blog/${a.slug}` }, openGraph: { type: "article", images: [a.image] } };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    image: `${site.url}${a.image}`,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article>
        <header className="relative overflow-hidden bg-navy-deep text-white">
          <div aria-hidden className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgb(255_106_0/0.28),transparent_62%)]" />
          <div className="container-x relative max-w-[860px] pb-40 pt-12 md:pb-52 md:pt-16">
            <Breadcrumbs light items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: a.tag }]} />
            <Reveal>
              <p className="mt-10 text-[13px] font-bold uppercase tracking-[0.12em] text-leaf">{a.tag}</p>
              <h1 className="mt-4 text-[36px] font-bold leading-[1.05] md:text-[56px]">{a.title}</h1>
              <div className="mt-8 flex items-center gap-3">
                <span className="relative h-11 w-11 overflow-hidden rounded-full ring-2 ring-white/30">
                  <Image src={founder.photo} alt="" fill sizes="44px" className="object-cover" />
                </span>
                <span className="text-[14.5px] font-semibold">
                  <span className="block">[AUTHOR NAME]</span>
                  <span className="block text-white/60">{a.date} · [READ TIME]</span>
                </span>
              </div>
            </Reveal>
          </div>
        </header>

        <div className="container-x max-w-[1000px]">
          <Reveal className="relative -mt-28 aspect-[16/9] overflow-hidden rounded-[24px] bg-white shadow-card ring-1 ring-ink/[0.04] md:-mt-40">
            <Image src={a.image} alt={a.alt} fill priority sizes="1000px" className={"cover" in a && a.cover ? "object-cover" : "object-contain p-10"} />
          </Reveal>
        </div>

        <div className="container-x max-w-[720px] py-14 md:py-20">
          <div className="space-y-6 text-[18px] font-medium leading-[1.8] text-ink/85">
            <p className="text-[21px] font-semibold leading-relaxed text-ink">{a.excerpt}</p>
            <p>[ARTICLE BODY — paragraph one.]</p>
            <h2 className="pt-4 text-[28px] font-bold leading-tight text-ink">[SUBHEADING]</h2>
            <p>[ARTICLE BODY — paragraph two.]</p>
            <blockquote className="rounded-[20px] border-l-4 border-sun bg-warm p-6 font-display text-[22px] font-bold leading-snug text-ink">[PULL QUOTE]</blockquote>
            <p>[ARTICLE BODY — paragraph three.]</p>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-line pt-8">
            <span className="text-[14px] font-bold text-muted">Share:</span>
            {["WhatsApp", "LinkedIn", "X"].map((s) => (
              <a
                key={s}
                href={
                  s === "WhatsApp"
                    ? `https://wa.me/?text=${encodeURIComponent(`${a.title} ${site.url}/blog/${a.slug}`)}`
                    : s === "LinkedIn"
                      ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${site.url}/blog/${a.slug}`)}`
                      : `https://x.com/intent/post?text=${encodeURIComponent(a.title)}&url=${encodeURIComponent(`${site.url}/blog/${a.slug}`)}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-warm px-4 py-2 text-[14px] font-bold transition hover:bg-navy hover:text-white"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="bg-warm py-16 md:py-20">
          <div className="container-x max-w-[1000px]">
            <h2 className="text-[26px] font-bold md:text-[32px]">Keep reading</h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-2">
              {more.map((m) => (
                <li key={m.slug}>
                  <Link href={`/blog/${m.slug}`} className={`${card} group flex items-center gap-5 p-4 transition hover:shadow-lift`}>
                    <span className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-white">
                      <Image src={m.image} alt="" fill sizes="112px" className={"cover" in m && m.cover ? "object-cover" : "object-contain p-2"} />
                    </span>
                    <span>
                      <span className="block text-[13px] font-semibold text-leaf-deep">{m.tag}</span>
                      <span className="mt-1 block text-[16px] font-bold leading-snug">{m.title}</span>
                      <span className="mt-2 inline-flex items-center gap-1 text-[13.5px] font-bold text-sky">
                        Read <ArrowRight width={15} height={15} strokeWidth={2.2} className="transition group-hover:translate-x-1" />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand title="Ready to go solar?" sub="Shop a power station or talk to an engineer about a full system.">
        <Link href="/shop" className={btnPrimary}>Shop now</Link>
        <Link href="/solutions" className={btnOutlineLight}>Get a Solar Plan</Link>
      </CtaBand>
    </>
  );
}
