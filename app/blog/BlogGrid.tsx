"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "@/components/Icons";
import { cardHover, imgZoom } from "@/lib/motion-classes";
import type { articles } from "@/lib/site";

type Article = (typeof articles)[number];

export default function BlogGrid({ items }: { items: Article[] }) {
  const tags = ["All", ...Array.from(new Set(items.map((a) => a.tag)))];
  const [tag, setTag] = useState("All");
  const list = tag === "All" ? items : items.filter((a) => a.tag === tag);

  return (
    <section className="container-x py-14 md:py-20">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-[26px] font-bold md:text-[32px]">Latest articles</h2>
        <ul className="flex flex-wrap gap-2" aria-label="Filter by topic">
          {tags.map((t) => (
            <li key={t}>
              <button
                onClick={() => setTag(t)}
                aria-pressed={t === tag}
                className={`rounded-full px-4 py-2 text-[14px] font-bold transition ${t === tag ? "bg-navy text-white" : "bg-warm text-ink hover:bg-line"}`}
              >
                {t}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <motion.ul layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((a) => (
            <motion.li key={a.slug} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35 }}>
              <article className={`group relative flex h-full flex-col overflow-hidden rounded-[20px] bg-white shadow-card ring-1 ring-ink/[0.04] ${cardHover}`}>
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line/70 bg-white">
                  <Image src={a.image} alt={a.alt} fill sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw" className={`${"cover" in a && a.cover ? "object-cover" : "object-contain p-5"} ${imgZoom}`} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex items-center gap-2 text-[13px] font-semibold text-muted">
                    <span className="text-leaf-deep">{a.tag}</span> <span aria-hidden>·</span> {a.date}
                  </p>
                  <h3 className="mt-2 font-sans text-[19px] font-bold leading-snug">
                    <Link href={`/blog/${a.slug}`} className="after:absolute after:inset-0 after:content-['']">{a.title}</Link>
                  </h3>
                  <p className="mt-2 text-[15px] font-medium leading-relaxed text-muted">{a.excerpt}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-sky">
                    Read more <ArrowRight width={16} height={16} strokeWidth={2.2} className="transition group-hover:translate-x-1" />
                  </span>
                </div>
              </article>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
