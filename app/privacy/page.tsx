import type { Metadata } from "next";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Ifé Energy collects, uses and protects your personal information.", alternates: { canonical: "/privacy" } };

export default function Page() {
  return (
    <>
      <PageHero compact crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} title="Privacy Policy." sub="Last updated: [DATE]" />
      <section className="container-x max-w-[760px] space-y-6 py-16 text-[17px] font-medium leading-[1.8] text-ink/85 md:py-20">
        <p>[Privacy Policy text to be supplied by Ifé Energy and reviewed by a lawyer before launch.]</p>
        <p>Questions? Contact us through the contact page.</p>
      </section>
    </>
  );
}
