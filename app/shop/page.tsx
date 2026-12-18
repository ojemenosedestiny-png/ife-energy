import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import ShopView from "./ShopView";

export const metadata: Metadata = {
  title: "Shop Solar Power Stations, Panels & Batteries",
  description:
    "Shop Ifé Energy power stations, solar panels, inverters, batteries and complete solar kits. Nationwide delivery across Nigeria, secure Paystack checkout.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ category?: string; q?: string }> }) {
  const { category = "", q = "" } = await searchParams;
  return (
    <>
      <PageHero
        compact
        crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}
        eyebrow="The Ifé Store"
        title={<>Clean power, <span className="text-sun">ready to ship.</span></>}
        sub="Power stations, panels and batteries, designed and tested by our engineers. Delivered across Nigeria, installed by our own team."
      />
      <ShopView key={`${category}|${q}`} initialCategory={category} initialQuery={q} />
    </>
  );
}
