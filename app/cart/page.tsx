import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import CartView from "./CartView";

export const metadata: Metadata = {
  title: "Your Cart",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <>
      <PageHero compact crumbs={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: "Cart" }]} title="Your cart." />
      <CartView />
    </>
  );
}
