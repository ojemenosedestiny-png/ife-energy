"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/components/StoreProvider";
import { CartIcon, HeartIcon, WhatsAppGlyph } from "@/components/Icons";
import { formatPrice, whatsappLink, type Product } from "@/lib/site";
import { btnGreen, btnPrimary } from "@/lib/ui";

export function Gallery({ product }: { product: Product }) {
  const [i, setI] = useState(0);
  const img = product.gallery[i] ?? { src: product.image, alt: product.alt };
  const isCutout = img.src === product.image;
  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-[24px] bg-white shadow-card ring-1 ring-ink/[0.04]">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_100%,rgb(255_106_0/0.12),transparent)]" />
        <AnimatePresence mode="wait">
          <motion.div key={img.src} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="absolute inset-0">
            <Image src={img.src} alt={img.alt} fill priority sizes="(min-width: 1024px) 560px, 100vw" className={isCutout ? "object-contain p-8 md:p-12" : "object-cover"} />
          </motion.div>
        </AnimatePresence>
        {product.badge && <span className="absolute left-5 top-5 rounded-full bg-sun px-3.5 py-1.5 text-xs font-bold text-ink">{product.badge}</span>}
      </div>
      {product.gallery.length > 1 && (
        <ul className="mt-4 grid grid-cols-4 gap-3">
          {product.gallery.map((g, n) => (
            <li key={g.src}>
              <button
                onClick={() => setI(n)}
                aria-label={`Show image ${n + 1}`}
                aria-pressed={n === i}
                className={`relative block aspect-square w-full overflow-hidden rounded-2xl bg-white ring-2 transition ${n === i ? "ring-sun" : "ring-transparent hover:ring-line"}`}
              >
                <Image src={g.src} alt="" fill sizes="120px" className={g.src === product.image ? "object-contain p-2" : "object-cover"} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function BuyBox({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, inWishlist } = useStore();
  const [qty, setQty] = useState(1);
  const router = useRouter();
  const saved = inWishlist(product.id);

  return (
    <div>
      <div className="flex items-end gap-3">
        <p className="font-sans text-[34px] font-extrabold leading-none tracking-tight">{formatPrice(product)}</p>
        <p className="pb-1 text-[13.5px] font-semibold text-muted">VAT included [CONFIRM]</p>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <div className="flex h-[52px] items-center rounded-xl border-2 border-line bg-white">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="grid h-full w-12 place-items-center text-xl font-bold hover:text-sun-deep">−</button>
          <span aria-live="polite" className="w-10 text-center text-[16px] font-bold">{qty}</span>
          <button onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Increase quantity" className="grid h-full w-12 place-items-center text-xl font-bold hover:text-sun-deep">+</button>
        </div>
        <button onClick={() => addToCart(product.id, qty)} className={`${btnGreen} flex-1`}>
          <CartIcon width={19} height={19} strokeWidth={2} /> Add to Cart
        </button>
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={saved}
          aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
          className={`grid h-[52px] w-[52px] place-items-center rounded-xl border-2 border-line bg-white transition hover:border-ink ${saved ? "text-sun-red" : "text-ink"}`}
        >
          <HeartIcon filled={saved} width={20} height={20} />
        </button>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <button
          onClick={() => {
            addToCart(product.id, qty);
            router.push("/checkout");
          }}
          className={btnPrimary}
        >
          Buy Now
        </button>
        <a
          href={whatsappLink(`Hello Ifé Energy, I'd like to order ${qty} × ${product.name} (${product.capacity}).`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-[#25D366] bg-white px-6 text-[15px] font-bold text-ink transition hover:bg-[#25D366]"
        >
          <WhatsAppGlyph width={20} height={20} className="text-[#128C3E]" /> Order on WhatsApp
        </a>
      </div>
    </div>
  );
}
