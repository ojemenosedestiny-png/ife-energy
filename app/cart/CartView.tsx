"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/components/StoreProvider";
import { CartIcon, CloseIcon, ShieldIcon, TruckIcon } from "@/components/Icons";
import { DELIVERY_FEE, naira, resolveLines, subtotal } from "@/lib/cart";
import { formatPrice } from "@/lib/site";
import { btnOutline, btnPrimary, card } from "@/lib/ui";

export function Qty({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div className="flex h-11 items-center rounded-xl border-2 border-line bg-white">
      <button onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity" className="grid h-full w-10 place-items-center text-lg font-bold hover:text-sun-deep disabled:opacity-30">−</button>
      <span className="w-8 text-center text-[15px] font-bold">{value}</span>
      <button onClick={() => onChange(value + 1)} aria-label="Increase quantity" className="grid h-full w-10 place-items-center text-lg font-bold hover:text-sun-deep">+</button>
    </div>
  );
}

export default function CartView() {
  const { cart, ready, setQty, removeFromCart } = useStore();
  const lines = resolveLines(cart);
  const sub = subtotal(lines);

  if (!ready) {
    return <div className="container-x min-h-[40vh] py-16" aria-busy="true" />;
  }

  if (lines.length === 0) {
    return (
      <section className="container-x py-20 md:py-28">
        <div className={`${card} mx-auto flex max-w-xl flex-col items-center px-6 py-16 text-center`}>
          <span className="grid h-20 w-20 place-items-center rounded-full bg-warm text-sun-deep">
            <CartIcon width={36} height={36} />
          </span>
          <h2 className="mt-6 text-[30px] font-bold">Your cart is empty.</h2>
          <p className="mt-2 text-[16px] font-medium text-muted">Find a power station that fits your home, shop or campus.</p>
          <Link href="/shop" className={`${btnPrimary} mt-8`}>Start shopping</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-warm/60">
      <div className="container-x grid gap-8 py-12 md:py-16 lg:grid-cols-[1fr_380px] lg:gap-10">
        <div>
          <h2 className="sr-only">Items</h2>
          <ul className="space-y-4">
            <AnimatePresence initial={false}>
              {lines.map(({ product: p, qty }) => (
                <motion.li
                  key={p.id}
                  layout
                  exit={{ opacity: 0, x: -30, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`${card} flex gap-4 overflow-hidden p-4 md:gap-6 md:p-5`}
                >
                  <Link href={`/shop/${p.slug}`} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-white ring-1 ring-ink/[0.05] md:h-32 md:w-32">
                    <Image src={p.image} alt={p.alt} fill sizes="128px" className="object-contain p-2" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-sky">{p.category}</p>
                        <Link href={`/shop/${p.slug}`} className="mt-0.5 block text-[17px] font-bold leading-snug hover:text-sun-deep">{p.name}</Link>
                        <p className="text-[14px] font-medium text-muted">{p.capacity}</p>
                      </div>
                      <button onClick={() => removeFromCart(p.id)} aria-label={`Remove ${p.name}`} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted transition hover:bg-warm hover:text-ink">
                        <CloseIcon width={18} height={18} />
                      </button>
                    </div>
                    <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
                      <Qty value={qty} onChange={(n) => setQty(p.id, n)} />
                      <p className="text-[18px] font-extrabold">
                        {p.priceNGN != null ? naira(p.priceNGN * qty) : formatPrice(p)}
                        {p.priceNGN == null && qty > 1 && <span className="ml-1 text-[13px] font-semibold text-muted">× {qty}</span>}
                      </p>
                    </div>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <Link href="/shop" className="mt-6 inline-flex text-[15px] font-bold text-sky hover:underline">← Continue shopping</Link>
        </div>

        <aside className="lg:sticky lg:top-40 lg:self-start">
          <div className={`${card} p-6 md:p-7`}>
            <h2 className="font-display text-[24px] font-bold">Order summary</h2>
            <dl className="mt-6 space-y-3 text-[15px] font-semibold">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd>{sub != null ? naira(sub) : "₦[SUBTOTAL]"}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Delivery</dt>
                <dd>{DELIVERY_FEE != null ? naira(DELIVERY_FEE) : "Calculated at checkout"}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-4 text-[18px] font-extrabold">
                <dt>Total</dt>
                <dd>{sub != null ? naira(sub + (DELIVERY_FEE ?? 0)) : "₦[TOTAL]"}</dd>
              </div>
            </dl>
            <Link href="/checkout" className={`${btnPrimary} mt-6 w-full`}>Proceed to checkout</Link>
            <Link href="/solutions" className={`${btnOutline} mt-3 w-full`}>Need installation?</Link>
            <ul className="mt-6 space-y-3 border-t border-line pt-5 text-[13.5px] font-semibold text-muted">
              <li className="flex items-center gap-2.5"><ShieldIcon width={18} height={18} className="text-sky" /> Secure payment by Paystack</li>
              <li className="flex items-center gap-2.5"><TruckIcon width={18} height={18} className="text-sky" /> Nationwide delivery across Nigeria</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
