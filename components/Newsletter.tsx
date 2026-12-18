"use client";

import { useState } from "react";

type Variant = "light" | "dark" | "onOrange" | "onNavy";

/** Newsletter sign-up. TODO: connect to [EMAIL SERVICE, e.g. Mailchimp / Brevo] via an API route. */
export default function NewsletterForm({
  dark = false,
  variant,
  id = "newsletter",
}: {
  dark?: boolean;
  variant?: Variant;
  id?: string;
}) {
  const v: Variant = variant ?? (dark ? "dark" : "light");
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p role="status" className={`text-[15px] font-bold ${v === "dark" || v === "onNavy" ? "text-white" : "text-ink"}`}>
        You&apos;re subscribed. Good energy is on its way.
      </p>
    );
  }

  const input = {
    light: "border-2 border-line bg-white placeholder:text-muted/70 focus:border-sun",
    dark: "border border-white/15 bg-white/5 text-white placeholder:text-white/50 focus:border-sun",
    onOrange: "border-2 border-transparent bg-white placeholder:text-muted focus:border-ink",
    onNavy: "border-2 border-transparent bg-white placeholder:text-muted focus:border-leaf",
  }[v];
  const button = {
    light: "bg-sun text-ink hover:bg-[#ff7d1f]",
    dark: "bg-leaf-deep text-white hover:bg-[#246b17]",
    onOrange: "bg-ink text-white hover:bg-ink/85",
    onNavy: "bg-leaf-deep text-white hover:bg-[#246b17]",
  }[v];

  return (
    <form
      className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <label htmlFor={id} className="sr-only">Email address</label>
      <input
        id={id}
        type="email"
        required
        autoComplete="email"
        placeholder="Enter your email address"
        className={`h-[52px] min-w-0 shrink-0 sm:flex-1 rounded-xl px-4 text-[15px] font-medium outline-none transition ${input}`}
      />
      <button type="submit" className={`h-[52px] shrink-0 rounded-xl px-7 text-[15px] font-bold transition active:scale-[0.98] ${button}`}>
        Subscribe
      </button>
    </form>
  );
}
