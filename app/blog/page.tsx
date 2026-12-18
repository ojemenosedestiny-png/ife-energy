import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/ui";
import NewsletterForm from "@/components/Newsletter";
import { ArrowRight } from "@/components/Icons";
import { cardHover, imgZoom } from "@/lib/motion-classes";
import { articles } from "@/lib/site";
import BlogGrid from "./BlogGrid";

export const metadata: Metadata = {
  title: "Blog: Solar Guides, Impact Stories & Campus News",
  description: "Practical solar guides, impact stories from Light Up Lives and news from Solar Café and the Ifé Energy team.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [lead, ...rest] = articles;
  return (
    <>
      <PageHero
        compact
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        eyebrow="The Ifé Journal"
        title={<>Stories, guides <span className="text-sun">&amp; good energy.</span></>}
        sub="Practical solar advice, impact stories from the communities we power, and news from the team."
      />

      {/* Featured */}
      <section className="container-x pt-14 md:pt-20">
        <Reveal>
          <article className={`group relative grid overflow-hidden rounded-[28px] bg-white shadow-card ring-1 ring-ink/[0.04] lg:grid-cols-[1.25fr_1fr] ${cardHover}`}>
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[440px]">
              <Image src={lead.image} alt={lead.alt} fill priority sizes="(min-width: 1024px) 700px, 100vw" className={`object-cover ${imgZoom}`} />
              <span className="absolute left-5 top-5 rounded-full bg-sun px-3.5 py-1.5 text-xs font-bold text-ink">Featured</span>
            </div>
            <div className="flex flex-col justify-center p-7 md:p-12">
              <p className="flex items-center gap-2 text-[13.5px] font-semibold text-muted">
                <span className="text-leaf-deep">{lead.tag}</span> <span aria-hidden>·</span> {lead.date}
              </p>
              <h2 className="mt-3 text-[28px] font-bold leading-[1.1] md:text-[38px]">
                <Link href={`/blog/${lead.slug}`} className="after:absolute after:inset-0 after:content-['']">{lead.title}</Link>
              </h2>
              <p className="mt-4 text-[16.5px] font-medium leading-relaxed text-muted">{lead.excerpt}</p>
              <span className="mt-7 inline-flex items-center gap-2 text-[15px] font-bold text-sky">
                Read the story <ArrowRight width={18} height={18} strokeWidth={2.2} className="transition group-hover:translate-x-1" />
              </span>
            </div>
          </article>
        </Reveal>
      </section>

      <BlogGrid items={rest} />

      <section className="container-x pb-20 md:pb-24">
        <Reveal className="flex flex-col items-start gap-6 rounded-[24px] bg-leaf-soft p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div className="max-w-md">
            <h2 className="text-[28px] font-bold leading-tight md:text-[34px]">Get new stories first.</h2>
            <p className="mt-2 text-[15.5px] font-semibold text-muted">One email a month. Practical, never spammy.</p>
          </div>
          <NewsletterForm id="blog-newsletter" />
        </Reveal>
      </section>
    </>
  );
}
