"use client";

import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { useStore } from "@/components/StoreProvider";
import { HeartIcon } from "@/components/Icons";
import { products } from "@/lib/site";
import { btnPrimary, card } from "@/lib/ui";

export default function WishlistPage() {
  const { wishlist, ready } = useStore();
  const saved = products.filter((p) => wishlist.includes(p.id));

  return (
    <>
      <section className="relative overflow-hidden bg-navy-deep text-white">
        <div aria-hidden className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgb(255_106_0/0.28),transparent_62%)]" />
        <div className="container-x relative py-14 md:py-16">
          <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-leaf">Saved for later</p>
          <h1 className="mt-4 text-[40px] font-bold leading-none md:text-[56px]">Your wishlist.</h1>
        </div>
      </section>
      <section className="bg-warm/60">
        <div className="container-x min-h-[40vh] py-12 md:py-16">
          {!ready ? null : saved.length ? (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {saved.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          ) : (
            <div className={`${card} mx-auto flex max-w-xl flex-col items-center px-6 py-16 text-center`}>
              <span className="grid h-20 w-20 place-items-center rounded-full bg-warm text-sun-red">
                <HeartIcon width={34} height={34} />
              </span>
              <h2 className="mt-6 text-[28px] font-bold">Nothing saved yet.</h2>
              <p className="mt-2 text-[16px] font-medium text-muted">Tap the heart on any product to keep it here.</p>
              <Link href="/shop" className={`${btnPrimary} mt-8`}>Browse the shop</Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
