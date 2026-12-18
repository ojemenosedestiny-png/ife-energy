import type { Metadata } from "next";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Terms of Sale", description: "The terms that apply when you buy from the Ifé Energy store.", alternates: { canonical: "/terms" } };

export default function Page() {
  return (
    <>
      <PageHero compact crumbs={[{ label: "Home", href: "/" }, { label: "Terms of Sale" }]} title="Terms of Sale." sub="Last updated: [DATE]" />
      <section className="container-x max-w-[760px] space-y-6 py-16 text-[17px] font-medium leading-[1.8] text-ink/85 md:py-20">
        <p>[Terms of Sale text to be supplied by Ifé Energy and reviewed by a lawyer before launch.]</p>
        <p>Questions? Contact us through the contact page.</p>
      </section>
    </>
  );
}
