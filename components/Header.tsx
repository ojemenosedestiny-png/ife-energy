"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { categories, nav, site } from "@/lib/site";
import { useStore } from "./StoreProvider";
import { CartIcon, CloseIcon, HeartIcon, MenuIcon, PhoneIcon, SearchIcon, TruckIcon } from "./Icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { cartCount, wishlist } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      {/* Top bar */}
      <div className="bg-leaf-deep text-[13px] font-medium text-white">
        <div className="container-x flex h-9 items-center justify-between gap-4">
          <p className="flex items-center gap-2 truncate">
            <TruckIcon width={15} height={15} className="shrink-0" />
            Nationwide delivery across Nigeria
          </p>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hidden items-center gap-2 hover:underline sm:flex">
            <PhoneIcon width={14} height={14} />
            Talk to an engineer: {site.phone}
          </a>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
          scrolled
            ? "bg-white/75 shadow-[0_1px_0_rgb(11_11_11/0.06),0_8px_24px_-12px_rgb(11_11_11/0.12)] backdrop-blur-xl backdrop-saturate-150"
            : "bg-white"
        }`}
      >
        <div className="container-x flex h-16 items-center gap-4 md:h-20 md:gap-10">
          <Link href="/" aria-label="Ifé Energy home" className="shrink-0">
            <Image src="/images/logo.png" alt="Ifé Energy" width={600} height={295} priority className="h-10 w-auto md:h-12" />
          </Link>

          <SearchBar className="hidden flex-1 md:flex" />

          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <Link href="/wishlist" className="flex items-center gap-2.5 rounded-xl p-2.5 hover:bg-warm md:px-3" aria-label={`Wishlist, ${wishlist.length} items`}>
              <span className="relative">
                <HeartIcon width={24} height={24} />
                <Badge n={wishlist.length} />
              </span>
              <span className="hidden text-sm font-semibold leading-tight xl:block">Wishlist</span>
            </Link>
            <Link href="/cart" className="flex items-center gap-2.5 rounded-xl p-2.5 hover:bg-warm md:px-3" aria-label={`Cart, ${cartCount} items`}>
              <span className="relative">
                <CartIcon width={24} height={24} />
                <Badge n={cartCount} />
              </span>
              <span className="hidden text-sm font-semibold leading-tight xl:block">Cart</span>
            </Link>
            <button
              className="rounded-full p-2.5 hover:bg-warm lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <MenuIcon width={24} height={24} />
            </button>
          </div>
        </div>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden border-t border-line/70 lg:block">
          <ul className="container-x flex h-[52px] items-center justify-center gap-10 text-[15px] font-semibold">
            {nav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-3.5 transition-colors hover:text-leaf-deep ${active ? "text-leaf-deep" : "text-ink"}`}
                  >
                    {item.label}
                    {active && <span className="absolute inset-x-0 bottom-1 h-[3px] rounded-full bg-leaf" />}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link href="/contact#partner" className="text-ink hover:text-sun-deep">
                Partner with us
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[70] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col bg-white p-6 shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <div className="flex items-center justify-between">
                <Image src="/images/logo.png" alt="Ifé Energy" width={600} height={295} className="h-8 w-auto" />
                <button className="rounded-full p-2 hover:bg-warm" aria-label="Close menu" onClick={() => setOpen(false)} autoFocus>
                  <CloseIcon />
                </button>
              </div>
              <SearchBar className="mt-6 flex" compact />
              <nav aria-label="Mobile" className="mt-6 flex-1 overflow-y-auto">
                <ul className="divide-y divide-line">
                  {nav.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="block py-3.5 font-display text-lg font-medium">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/contact#partner" className="block py-3.5 font-display text-lg font-medium text-sun-deep">
                      Partner with us
                    </Link>
                  </li>
                </ul>
              </nav>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-4 flex items-center gap-2 rounded-2xl bg-warm p-4 text-sm">
                <PhoneIcon width={18} height={18} /> Talk to an engineer: {site.phone}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Badge({ n }: { n: number }) {
  return (
    <span className="absolute -right-2 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-leaf-deep px-1 text-[11px] font-bold text-white">
      {n}
    </span>
  );
}

function SearchBar({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  return (
    <form
      role="search"
      className={`h-12 items-center overflow-hidden rounded-xl border-2 border-line bg-white focus-within:border-sun ${className}`}
      onSubmit={(e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (q) params.set("q", q);
        if (cat) params.set("category", cat);
        router.push(`/shop${params.size ? `?${params}` : ""}`);
      }}
    >
      {!compact && (
        <>
          <label htmlFor="search-cat" className="sr-only">Category</label>
          <select
            id="search-cat"
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            className="h-full max-w-[180px] cursor-pointer border-r border-line bg-warm pl-4 pr-2 text-sm font-semibold outline-none"
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </>
      )}
      <label htmlFor={compact ? "search-m" : "search-d"} className="sr-only">Search products</label>
      <input
        id={compact ? "search-m" : "search-d"}
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search power stations, panels, batteries…"
        className="h-full min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-muted/70"
      />
      <button type="submit" aria-label="Search" className="grid h-full w-14 shrink-0 place-items-center bg-sun text-ink transition hover:bg-sun-yellow">
        <SearchIcon width={20} height={20} strokeWidth={2.2} />
      </button>
    </form>
  );
}
