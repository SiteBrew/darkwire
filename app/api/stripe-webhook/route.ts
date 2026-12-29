import { NextResponse } from "next/server";
import { placeOrder, signed, stripe } from "@/lib/merch-server";

export const maxDuration = 60;

// Stripe calls this when a checkout is paid. If anything fails we answer with an error, and Stripe tries again for days.
export async function POST(req: Request) {
  const raw = await req.text();
  if (!signed(raw, req.headers.get("stripe-signature"))) return NextResponse.json({ error: "bad signature" }, { status: 400 });
  const ev = JSON.parse(raw);
  const paid = ev.type === "checkout.session.completed" || ev.type === "checkout.session.async_payment_succeeded";
  const obj = ev.data?.object;
  if (!paid || obj?.metadata?.kind !== "merch" || !/^cs_[A-Za-z0-9_]+$/.test(obj.id || "")) return NextResponse.json({ ok: true, ignored: true });
  try {
    const result = await placeOrder(await stripe("GET", `/checkout/sessions/${obj.id}`));
    console.log("merch order:", result);
    return NextResponse.json({ ok: true, result });
  } catch (e) {
    console.error("merch order failed, Stripe will retry:", (e as Error).message);
    return NextResponse.json({ error: "order not placed yet" }, { status: 500 });
  }
}
