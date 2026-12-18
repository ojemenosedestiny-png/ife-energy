import { NextResponse } from "next/server";
import { DELIVERY_FEE } from "@/lib/cart";
import { products } from "@/lib/site";

/**
 * Verifies a Paystack transaction server-side and checks the amount paid
 * matches the cart total recomputed from our own prices (never trust the client).
 * Needs PAYSTACK_SECRET_KEY in the environment (Vercel → Settings → Environment Variables).
 */
export async function GET(req: Request) {
  const reference = new URL(req.url).searchParams.get("reference");
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!reference || !/^[\w.-]{1,100}$/.test(reference)) {
    return NextResponse.json({ verified: false, error: "Invalid reference" }, { status: 400 });
  }
  if (!secret) {
    return NextResponse.json({ verified: false, error: "Payments are not configured" }, { status: 503 });
  }

  const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${secret}` },
    cache: "no-store",
  });
  if (!res.ok) return NextResponse.json({ verified: false, error: "Could not verify" }, { status: 502 });

  const { data } = (await res.json()) as {
    data?: { status: string; amount: number; currency: string; metadata?: { cart?: { id: string; qty: number }[] } };
  };
  if (!data || data.status !== "success" || data.currency !== "NGN") {
    return NextResponse.json({ verified: false, error: "Payment not successful" }, { status: 402 });
  }

  const cart = Array.isArray(data.metadata?.cart) ? data.metadata.cart : [];
  let expected = DELIVERY_FEE ?? 0;
  for (const line of cart) {
    const p = products.find((x) => x.id === line.id);
    const qty = Number(line.qty);
    if (!p || p.priceNGN == null || !Number.isInteger(qty) || qty < 1 || qty > 99) {
      return NextResponse.json({ verified: false, error: "Cart mismatch" }, { status: 409 });
    }
    expected += p.priceNGN * qty;
  }
  if (cart.length === 0 || Math.round(expected * 100) !== data.amount) {
    return NextResponse.json({ verified: false, error: "Amount mismatch" }, { status: 409 });
  }

  // TODO: save the order (database / email to the team) here.
  return NextResponse.json({ verified: true, reference });
}
