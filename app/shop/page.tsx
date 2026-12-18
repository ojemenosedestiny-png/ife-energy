import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui";
import ShopView, { ShopFromParams } from "./ShopView";

export const metadata: Metadata = {
  title: "Shop Solar Power Stations, Panels & Batteries",
  description:
    "Shop Ifé Energy power stations, solar panels, inverters, batteries and complete solar kits. Nationwide delivery across Nigeria, secure Paystack checkout.",
  alternates: { canonical: "/shop" },
};

// Static page (cached on Vercel's edge); the category and search are read in the browser.
export default function ShopPage() {
  return (
    <>
      <PageHero
        compact
        crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}
        eyebrow="The Ifé Store"
        title={<>Clean power, <span className="text-sun">ready to ship.</span></>}
        sub="Power stations, panels and batteries, designed and tested by our engineers. Delivered across Nigeria, installed by our own team."
      />
      <Suspense fallback={<ShopView initialCategory="" initialQuery="" />}>
        <ShopFromParams />
      </Suspense>
    </>
  );
}
