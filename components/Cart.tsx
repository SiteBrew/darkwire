"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { setCart, useCart } from "@/lib/cart";
import { FREE_OVER, merch, priceOf, shippingFor, subtotalOf, usd, coverOf, photosOf } from "@/lib/merch";
import { Qty } from "./MerchBuy";

export function CartLink() {
  const n = useCart().reduce((t, i) => t + i.qty, 0);
  return (
    <Link href="/cart" className="cart-link" aria-label={`Cart, ${n} ${n === 1 ? "item" : "items"}`}>
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 4h2.4l2.3 11.2h10.4L20.4 7H6.1" />
        <circle cx="9.2" cy="19.4" r="1.3" />
        <circle cx="16.8" cy="19.4" r="1.3" />
      </svg>
      {n > 0 && <span aria-hidden="true">{n}</span>}
    </Link>
  );
}

/** Empties the cart once an order is confirmed. */
export function ClearCart() {
  useEffect(() => setCart([]), []);
  return null;
}

export function CartView() {
  const items = useCart();
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  useEffect(() => {
    setReady(true);
    const back = () => setBusy(false); // coming back from Stripe with the back button
    window.addEventListener("pageshow", back);
    return () => window.removeEventListener("pageshow", back);
  }, []);
  if (!ready) return <div className="empty">Loading your cart…</div>;
  if (!items.length)
    return (
      <div className="empty">
        <p>Nothing in here yet.</p>
        <Link href="/merch" className="btn" style={{ marginTop: 18 }}>Browse the merch</Link>
      </div>
    );
  const sub = subtotalOf(items);
  const ship = shippingFor(sub);
  const change = (k: number, qty: number) => setCart(qty < 1 ? items.filter((_, i) => i !== k) : items.map((x, i) => (i === k ? { ...x, qty } : x)));
  async function checkout() {
    setBusy(true);
    setErr("");
    try {
      const r = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.url) throw new Error(j.error || "Checkout didn't open. Try again in a minute.");
      window.location.assign(j.url);
    } catch (e) {
      setErr((e as Error).message);
      setBusy(false);
    }
  }
  return (
    <div className="cart">
      <ul className="cart-items">
        {items.map((i, k) => {
          const p = merch(i.slug)!;
          return (
            <li key={`${i.slug}-${i.size || ""}`}>
              <Link href={`/merch/${p.slug}`} className="mimg" tabIndex={-1} aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={coverOf(p)} alt="" width={photosOf(p).length ? 1400 : p.w} height={photosOf(p).length ? 1400 : p.h} />
              </Link>
              <div className="cart-name">
                <Link href={`/merch/${p.slug}`}><b>{p.name}</b></Link>
                <span>{i.size ? `Size ${i.size} · ` : ""}{usd(priceOf(p, i.size))} each</span>
              </div>
              <Qty value={i.qty} onChange={(n) => change(k, n)} label={p.name} />
              <b className="cart-sum">{usd(priceOf(p, i.size) * i.qty)}</b>
              <button type="button" className="cart-x" onClick={() => change(k, 0)} aria-label={`Remove ${p.name}`}>Remove</button>
            </li>
          );
        })}
      </ul>
      <aside className="cart-total">
        <dl>
          <div><dt>Subtotal</dt><dd>{usd(sub)}</dd></div>
          <div><dt>Shipping (US)</dt><dd>{ship ? usd(ship) : "Free"}</dd></div>
          <div className="t"><dt>Total</dt><dd>{usd(sub + ship)}</dd></div>
        </dl>
        {ship > 0 && <p className="cart-note">Add {usd(FREE_OVER - sub)} more for free shipping.</p>}
        <button type="button" className="btn solid buy-big" onClick={checkout} disabled={busy}>{busy ? "Opening checkout…" : "Check out"}</button>
        {err && <p className="cart-err" role="alert">{err}</p>}
        <p className="cart-note">You&apos;ll enter your address and pay on Stripe&apos;s secure page. Any sales tax is added there. We ship within the US.</p>
        <p className="cart-note"><Link href="/shipping">Shipping and returns</Link></p>
      </aside>
    </div>
  );
}
