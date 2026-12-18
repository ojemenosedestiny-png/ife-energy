import { products, type Product } from "./site";

export type Line = { product: Product; qty: number };

export function resolveLines(cart: { id: string; qty: number }[]): Line[] {
  return cart.flatMap((l) => {
    const product = products.find((p) => p.id === l.id);
    return product ? [{ product, qty: l.qty }] : [];
  });
}

/** Subtotal in naira, or null while any line is still missing a real price. */
export function subtotal(lines: Line[]): number | null {
  if (lines.some((l) => l.product.priceNGN == null)) return null;
  return lines.reduce((sum, l) => sum + (l.product.priceNGN ?? 0) * l.qty, 0);
}

export const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

/** TODO: replace with real delivery pricing per state. null = "calculated after order". */
export const DELIVERY_FEE: number | null = null;
