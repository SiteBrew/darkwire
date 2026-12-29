import type { Metadata } from "next";
import Link from "next/link";
import { ClearCart } from "@/components/Cart";
import { merch, unpackCart } from "@/lib/merch";
import { checkoutReady, stripe } from "@/lib/merch-server";
import { SUPPORT_EMAIL } from "@/lib/products";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Order Confirmed", robots: { index: false, follow: false } };

async function find(id?: string) {
  if (!id || !/^cs_[A-Za-z0-9_]{10,200}$/.test(id) || !checkoutReady()) return null;
  try {
    const s = await stripe("GET", `/checkout/sessions/${id}`);
    return s.metadata?.kind === "merch" ? { paid: s.payment_status === "paid", items: unpackCart(String(s.metadata.cart || "")), test: s.livemode === false } : null;
  } catch {
    return null;
  }
}

export default async function MerchThanks({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const o = await find((await searchParams).session_id);
  if (!o)
    return (
      <section className="page-head">
        <div className="wrap">
          <h1>We couldn&apos;t find that order.</h1>
          <p>If you were charged, your order is safe. Email {SUPPORT_EMAIL} with the email you used at checkout and we&apos;ll look it up.</p>
          <Link href="/merch" className="btn ghost" style={{ marginTop: 28 }}>Back to the merch</Link>
        </div>
      </section>
    );
  return (
    <section className="page-head">
      <div className="wrap">
        {o.paid && <ClearCart />}
        {o.test && <div className="kicker">Test order, no real charge</div>}
        <h1>{o.paid ? "Your order is in." : "Your payment is processing."}</h1>
        <p>{o.paid ? "Thanks for supporting DarkWire. We'll print it and send it to the address you gave at checkout." : "Some banks take a little longer. We'll start on your order as soon as it clears."}</p>
        <ul className="pdp-bullets" style={{ maxWidth: 560 }}>
          {o.items.map((i) => <li key={i.slug + i.size}>{i.qty} × {merch(i.slug)!.name}{i.size ? `, size ${i.size}` : ""}</li>)}
        </ul>
        <p style={{ fontSize: 16 }}>Wrong size or address? Email {SUPPORT_EMAIL} right away, before it&apos;s printed.</p>
        <Link href="/merch" className="btn ghost" style={{ marginTop: 28 }}>Back to the merch</Link>
      </div>
    </section>
  );
}
