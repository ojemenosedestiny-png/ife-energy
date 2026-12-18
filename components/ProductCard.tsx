"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/site";
import { useStore } from "./StoreProvider";
import { CartIcon, HeartIcon } from "./Icons";

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { addToCart, toggleWishlist, inWishlist } = useStore();
  const saved = inWishlist(product.id);
  const href = `/shop/${product.slug}`;

  return (
    <article className="group relative flex h-full flex-col rounded-[20px] bg-white p-4 shadow-card ring-1 ring-ink/[0.04] transition duration-500 ease-out hover:-translate-y-1.5 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-5">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-2 transition duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_100%,rgb(255_106_0/0.14),transparent)] opacity-0 transition duration-500 group-hover:opacity-100" />
        {product.badge && (
          <span className="absolute left-0 top-0 rounded-full bg-sun px-3 py-1 text-xs font-bold text-ink">{product.badge}</span>
        )}
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={saved}
          aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
          className={`absolute right-0 top-0 z-10 grid h-10 w-10 place-items-center rounded-full bg-white shadow-card ring-1 ring-ink/5 transition hover:scale-105 ${saved ? "text-sun-red" : "text-ink"}`}
        >
          <HeartIcon filled={saved} width={19} height={19} />
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className="text-[13px] font-semibold text-sky">{product.category}</p>
        <h3 className="mt-1 font-sans text-lg font-bold leading-snug text-ink">
          <Link href={href} className="after:absolute after:inset-0 after:content-[''] hover:text-sun-deep">
            {product.name}
          </Link>
        </h3>
        <p className="mt-0.5 text-sm font-medium text-muted">{product.capacity}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {product.highlights.map((h) => (
            <li key={h} className="rounded-md bg-warm px-2.5 py-1 text-xs font-medium text-ink/80">{h}</li>
          ))}
        </ul>
        <p className="mt-auto pt-4 font-sans text-2xl font-extrabold tracking-tight">{formatPrice(product)}</p>
        <button
          onClick={() => addToCart(product.id)}
          className="relative z-10 mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-leaf-deep text-[15px] font-bold text-white transition hover:bg-[#246b17] active:scale-[0.98]"
        >
          <CartIcon width={19} height={19} strokeWidth={2} /> Add to Cart
        </button>
      </div>
    </article>
  );
}
