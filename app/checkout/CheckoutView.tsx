"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { useStore } from "@/components/StoreProvider";
import { ShieldIcon, WhatsAppGlyph } from "@/components/Icons";
import { DELIVERY_FEE, naira, resolveLines, subtotal } from "@/lib/cart";
import { formatPrice, nigerianStates, whatsappLink } from "@/lib/site";
import { btnPrimary, btnWhatsApp, card, field, fieldLabel } from "@/lib/ui";

declare global {
  interface Window {
    PaystackPop?: new () => {
      newTransaction: (opts: {
        key: string;
        email: string;
        amount: number;
        currency?: string;
        reference?: string;
        metadata?: Record<string, unknown>;
        onSuccess: (t: { reference: string }) => void;
        onCancel?: () => void;
        onError?: (e: { message: string }) => void;
      }) => void;
    };
  }
}

const PAYSTACK_KEY = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY ?? "";

function loadPaystack(): Promise<void> {
  if (window.PaystackPop) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://js.paystack.co/v2/inline.js";
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Could not load Paystack"));
    document.body.appendChild(s);
  });
}

type Status = { kind: "idle" } | { kind: "paying" } | { kind: "error"; msg: string } | { kind: "done"; ref: string };

const steps = ["Cart", "Details", "Payment"];

export default function CheckoutView() {
  const { cart, ready, clearCart } = useStore();
  const lines = resolveLines(cart);
  const sub = subtotal(lines);
  const total = sub != null ? sub + (DELIVERY_FEE ?? 0) : null;
  const canPay = Boolean(PAYSTACK_KEY) && total != null && total > 0;
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const orderText = (d?: FormData) =>
    [
      "Hello Ifé Energy, I'd like to place this order:",
      ...lines.map((l) => `• ${l.qty} × ${l.product.name} (${l.product.capacity}) ${formatPrice(l.product)}`),
      d && `\nName: ${d.get("name")}\nPhone: ${d.get("phone")}\nAddress: ${d.get("address")}, ${d.get("city")}, ${d.get("state")}\nInstallation: ${d.get("install") ? "Yes" : "No"}`,
    ]
      .filter(Boolean)
      .join("\n");

  async function pay(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    if (!canPay) {
      window.open(whatsappLink(orderText(d)), "_blank", "noopener,noreferrer");
      return;
    }
    setStatus({ kind: "paying" });
    try {
      await loadPaystack();
      new window.PaystackPop!().newTransaction({
        key: PAYSTACK_KEY,
        email: String(d.get("email")),
        amount: Math.round(total! * 100), // kobo
        currency: "NGN",
        metadata: {
          name: d.get("name"),
          phone: d.get("phone"),
          address: `${d.get("address")}, ${d.get("city")}, ${d.get("state")}`,
          installation: Boolean(d.get("install")),
          notes: d.get("notes"),
          cart: cart.map((l) => ({ id: l.id, qty: l.qty })),
        },
        onSuccess: async ({ reference }) => {
          const res = await fetch(`/api/paystack/verify?reference=${encodeURIComponent(reference)}`);
          const json = await res.json().catch(() => ({}));
          if (res.ok && json.verified) {
            clearCart();
            setStatus({ kind: "done", ref: reference });
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else {
            setStatus({ kind: "error", msg: `We received your payment (ref ${reference}) but couldn't confirm it automatically. We'll contact you shortly.` });
          }
        },
        onCancel: () => setStatus({ kind: "idle" }),
        onError: (err) => setStatus({ kind: "error", msg: err.message }),
      });
    } catch (err) {
      setStatus({ kind: "error", msg: (err as Error).message });
    }
  }

  if (status.kind === "done") {
    return (
      <section className="container-x py-20 md:py-28">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`${card} mx-auto max-w-xl px-6 py-14 text-center`}>
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-leaf-soft text-leaf-deep">
            <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
          </span>
          <h1 className="mt-6 text-[34px] font-bold">Order confirmed.</h1>
          <p className="mt-3 text-[16px] font-medium text-muted">Thank you! Your payment reference is <strong className="text-ink">{status.ref}</strong>. We&apos;ll call you to arrange delivery.</p>
          <Link href="/" className={`${btnPrimary} mt-8`}>Back to home</Link>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="bg-warm/60">
      <div className="container-x py-10 md:py-14">
        {/* Steps */}
        <ol className="flex items-center gap-3 text-[14px] font-bold" aria-label="Checkout progress">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-3">
              <span className={`grid h-8 w-8 place-items-center rounded-full ${i === 0 ? "bg-leaf-deep text-white" : i === 1 ? "bg-sun text-ink" : "bg-white text-muted ring-1 ring-line"}`}>
                {i === 0 ? "✓" : i + 1}
              </span>
              <span className={i === 2 ? "text-muted" : ""} aria-current={i === 1 ? "step" : undefined}>{s}</span>
              {i < steps.length - 1 && <span aria-hidden className="h-px w-8 bg-line md:w-16" />}
            </li>
          ))}
        </ol>
        <h1 className="mt-8 text-[38px] font-bold leading-tight md:text-[52px]">Checkout</h1>

        {ready && lines.length === 0 ? (
          <div className={`${card} mt-8 max-w-xl p-10 text-center`}>
            <p className="text-[18px] font-bold">Your cart is empty.</p>
            <Link href="/shop" className={`${btnPrimary} mt-6`}>Go to the shop</Link>
          </div>
        ) : (
          <form onSubmit={pay} className="mt-8 grid gap-8 lg:grid-cols-[1fr_400px] lg:gap-10">
            <div className="space-y-6">
              <fieldset className={`${card} p-6 md:p-8`}>
                <legend className="float-left mb-6 w-full font-display text-[22px] font-bold">Contact details</legend>
                <div className="clear-both grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="co-name" className={fieldLabel}>Full name *</label>
                    <input id="co-name" name="name" required autoComplete="name" className={field} />
                  </div>
                  <div>
                    <label htmlFor="co-email" className={fieldLabel}>Email *</label>
                    <input id="co-email" name="email" type="email" required autoComplete="email" className={field} />
                  </div>
                  <div>
                    <label htmlFor="co-phone" className={fieldLabel}>Phone *</label>
                    <input id="co-phone" name="phone" type="tel" required autoComplete="tel" placeholder="080..." className={field} />
                  </div>
                </div>
              </fieldset>

              <fieldset className={`${card} p-6 md:p-8`}>
                <legend className="float-left mb-6 w-full font-display text-[22px] font-bold">Delivery address</legend>
                <div className="clear-both grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="co-address" className={fieldLabel}>Street address *</label>
                    <input id="co-address" name="address" required autoComplete="street-address" className={field} />
                  </div>
                  <div>
                    <label htmlFor="co-city" className={fieldLabel}>City / Town *</label>
                    <input id="co-city" name="city" required autoComplete="address-level2" className={field} />
                  </div>
                  <div>
                    <label htmlFor="co-state" className={fieldLabel}>State *</label>
                    <select id="co-state" name="state" required defaultValue="" className={field}>
                      <option value="" disabled>Choose a state</option>
                      {nigerianStates.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="co-notes" className={fieldLabel}>Delivery notes (optional)</label>
                    <textarea id="co-notes" name="notes" rows={3} placeholder="Landmark, best time to call..." className={`${field} h-auto py-3`} />
                  </div>
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-leaf-soft/70 p-4 sm:col-span-2">
                    <input type="checkbox" name="install" className="mt-1 h-5 w-5 accent-[#2b7f1c]" />
                    <span>
                      <span className="block text-[15px] font-bold">I&apos;d like installation by an Ifé engineer</span>
                      <span className="block text-[13.5px] font-medium text-muted">We&apos;ll call to schedule a visit. [INSTALLATION FEE]</span>
                    </span>
                  </label>
                </div>
              </fieldset>
            </div>

            <aside className="lg:sticky lg:top-40 lg:self-start">
              <div className={`${card} p-6 md:p-7`}>
                <h2 className="font-display text-[22px] font-bold">Your order</h2>
                <ul className="mt-5 space-y-4">
                  {lines.map(({ product: p, qty }) => (
                    <li key={p.id} className="flex items-center gap-3">
                      <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-ink/[0.06]">
                        <Image src={p.image} alt="" fill sizes="64px" className="object-contain p-1" />
                        <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-navy px-1 text-[11px] font-bold text-white">{qty}</span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[15px] font-bold">{p.name}</span>
                        <span className="block text-[13px] font-medium text-muted">{p.capacity}</span>
                      </span>
                      <span className="text-[15px] font-bold">{p.priceNGN != null ? naira(p.priceNGN * qty) : formatPrice(p)}</span>
                    </li>
                  ))}
                </ul>
                <dl className="mt-6 space-y-2.5 border-t border-line pt-5 text-[15px] font-semibold">
                  <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{sub != null ? naira(sub) : "₦[SUBTOTAL]"}</dd></div>
                  <div className="flex justify-between"><dt className="text-muted">Delivery</dt><dd>{DELIVERY_FEE != null ? naira(DELIVERY_FEE) : "[DELIVERY FEE]"}</dd></div>
                  <div className="flex justify-between border-t border-line pt-3 text-[19px] font-extrabold"><dt>Total</dt><dd>{total != null ? naira(total) : "₦[TOTAL]"}</dd></div>
                </dl>

                {canPay ? (
                  <button type="submit" disabled={status.kind === "paying"} className={`${btnPrimary} mt-6 w-full`}>
                    <ShieldIcon width={19} height={19} strokeWidth={2} /> {status.kind === "paying" ? "Opening Paystack…" : `Pay ${naira(total!)} with Paystack`}
                  </button>
                ) : (
                  <>
                    <button type="submit" className={`${btnWhatsApp} mt-6 w-full`}>
                      <WhatsAppGlyph width={20} height={20} /> Place order on WhatsApp
                    </button>
                    <p className="mt-3 text-[12.5px] font-medium leading-relaxed text-muted">
                      Online card payment switches on once prices and the Paystack key are added. Until then, orders are confirmed on WhatsApp.
                    </p>
                  </>
                )}
                {status.kind === "error" && (
                  <p role="alert" className="mt-3 rounded-xl bg-[#fff1ec] p-3 text-[13.5px] font-semibold text-sun-deep">{status.msg}</p>
                )}
                <p className="mt-5 flex items-center justify-center gap-2 text-[12.5px] font-semibold text-muted">
                  <ShieldIcon width={15} height={15} /> Payments secured by Paystack · Cards, bank transfer, USSD
                </p>
              </div>
            </aside>
          </form>
        )}
      </div>
    </section>
  );
}
