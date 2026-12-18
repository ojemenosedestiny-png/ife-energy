"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import CategoryArt from "@/components/CategoryArt";
import { SearchIcon, WhatsAppGlyph } from "@/components/Icons";
import { categories, products, whatsappLink } from "@/lib/site";
import { btnWhatsApp, card } from "@/lib/ui";

/** Reads ?category= and ?q= so the page itself can stay static. */
export function ShopFromParams() {
  const sp = useSearchParams();
  const category = sp.get("category") ?? "";
  const q = sp.get("q") ?? "";
  return <ShopView key={`${category}|${q}`} initialCategory={category} initialQuery={q} />;
}

type Sort = "featured" | "name" | "price-asc" | "price-desc";

export default function ShopView({ initialCategory, initialQuery }: { initialCategory: string; initialQuery: string }) {
  const [cat, setCat] = useState(categories.some((c) => c.slug === initialCategory) ? initialCategory : "");
  const [q, setQ] = useState(initialQuery);
  const [sort, setSort] = useState<Sort>("featured");
  const hasPrices = products.every((p) => p.priceNGN != null);

  const catName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? "";
  const count = (slug: string) => products.filter((p) => p.category === catName(slug)).length;

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    let out = products.filter(
      (p) =>
        (!cat || p.category === catName(cat)) &&
        (!term || [p.name, p.category, p.capacity, ...p.highlights].join(" ").toLowerCase().includes(term))
    );
    if (sort === "name") out = [...out].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "price-asc") out = [...out].sort((a, b) => (a.priceNGN ?? 0) - (b.priceNGN ?? 0));
    if (sort === "price-desc") out = [...out].sort((a, b) => (b.priceNGN ?? 0) - (a.priceNGN ?? 0));
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cat, q, sort]);

  const pick = (slug: string) => {
    setCat(slug);
    const params = new URLSearchParams();
    if (slug) params.set("category", slug);
    if (q) params.set("q", q);
    window.history.replaceState(null, "", `/shop${params.size ? `?${params}` : ""}`);
  };

  const active = categories.find((c) => c.slug === cat);

  return (
    <section className="bg-warm/60">
      <div className="container-x grid gap-8 py-12 md:py-16 lg:grid-cols-[260px_1fr] lg:gap-10">
        {/* Sidebar */}
        <aside className="lg:sticky lg:top-40 lg:self-start">
          <h2 className="sr-only">Categories</h2>
          <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
            {[{ slug: "", name: "All products" }, ...categories].map((c) => {
              const on = c.slug === cat;
              const n = c.slug ? count(c.slug) : products.length;
              return (
                <li key={c.slug || "all"} className="shrink-0">
                  <button
                    onClick={() => pick(c.slug)}
                    aria-pressed={on}
                    className={`flex w-full items-center justify-between gap-4 whitespace-nowrap rounded-xl px-4 py-2.5 text-left text-[15px] font-bold transition lg:py-3 ${
                      on ? "bg-navy text-white shadow-card" : "bg-white text-ink ring-1 ring-ink/[0.06] hover:ring-ink/20 lg:bg-transparent lg:ring-0 lg:hover:bg-white"
                    }`}
                  >
                    {c.name}
                    <span className={`rounded-full px-2 py-0.5 text-[12px] ${on ? "bg-white/15" : "bg-warm text-muted"}`}>{n}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 hidden overflow-hidden rounded-[20px] bg-navy p-6 text-white lg:block">
            <p className="font-display text-xl font-bold leading-snug">Not sure what you need?</p>
            <p className="mt-2 text-[14.5px] font-medium leading-relaxed text-white/70">
              Tell an engineer what you want to power. We&apos;ll recommend the right size.
            </p>
            <a
              href={whatsappLink("Hello Ifé Energy, I need help choosing a solar product.")}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnWhatsApp} mt-5 h-12 w-full px-4 text-[14px]`}
            >
              <WhatsAppGlyph width={20} height={20} /> Ask on WhatsApp
            </a>
          </div>
        </aside>

        {/* Results */}
        <div>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-[26px] font-bold leading-tight md:text-[32px]">{active ? active.name : "All products"}</h2>
              <p className="mt-1 text-[14.5px] font-semibold text-muted" aria-live="polite">
                {list.length} {list.length === 1 ? "product" : "products"}
                {q && <> for &ldquo;{q}&rdquo;</>}
              </p>
            </div>
            <div className="flex gap-2">
              <label className="relative flex-1 md:w-64 md:flex-none">
                <span className="sr-only">Search the shop</span>
                <SearchIcon width={18} height={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search products"
                  className="h-12 w-full rounded-xl border-2 border-line bg-white pl-10 pr-3 text-[15px] font-medium outline-none focus:border-sun"
                />
              </label>
              <label>
                <span className="sr-only">Sort by</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                  className="h-12 rounded-xl border-2 border-line bg-white px-3 text-[14.5px] font-bold outline-none focus:border-sun"
                >
                  <option value="featured">Featured</option>
                  <option value="name">Name A–Z</option>
                  {hasPrices && <option value="price-asc">Price: low to high</option>}
                  {hasPrices && <option value="price-desc">Price: high to low</option>}
                </select>
              </label>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {list.length > 0 ? (
              <motion.ul
                key={`${cat}|${sort}|${q}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
              >
                {list.map((p, i) => (
                  <li key={p.id}>
                    <ProductCard product={p} priority={i < 2} />
                  </li>
                ))}
              </motion.ul>
            ) : (
              <motion.div
                key={`empty-${cat}-${q}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`${card} mt-8 flex flex-col items-center px-6 py-14 text-center`}
              >
                {active?.photo && active.image ? (
                  <span className="relative block aspect-[16/9] w-full max-w-md overflow-hidden rounded-2xl">
                    <Image src={active.image} alt="" fill sizes="448px" className="object-cover" />
                  </span>
                ) : (
                  <span className="block h-28 w-28">{active && <CategoryArt name={active.icon} />}</span>
                )}
                <h3 className="mt-4 font-display text-2xl font-bold">
                  {q ? "No matches yet." : `${active?.name ?? "This range"} are coming to the store.`}
                </h3>
                <p className="mt-2 max-w-md text-[15.5px] font-medium leading-relaxed text-muted">
                  We supply and install these today. Message an engineer and we&apos;ll quote you directly.
                </p>
                <a
                  href={whatsappLink(`Hello Ifé Energy, I'm interested in ${active?.name ?? q}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${btnWhatsApp} mt-6`}
                >
                  <WhatsAppGlyph width={20} height={20} /> Ask on WhatsApp
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
