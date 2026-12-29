"use client";
import Link from "next/link";
import { useState } from "react";
import { addToCart } from "@/lib/cart";
import { MAX_QTY, merch, priceOf, SIZES, usd } from "@/lib/merch";

export function MerchBuy({ slug }: { slug: string }) {
  const p = merch(slug)!;
  const tee = p.type === "tee";
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState<"" | "size" | "added">("");
  function add() {
    if (tee && !size) return setMsg("size");
    addToCart(tee ? { slug, size, qty } : { slug, qty });
    setMsg("added");
  }
  return (
    <div className="mbuy">
      <span className="pdp-price">{usd(priceOf(p, size || undefined))}</span>
      {tee && (
        <fieldset className="sizes">
          <legend>Size</legend>
          {SIZES.map((s) => (
            <label key={s} className={size === s ? "on" : ""}>
              <input type="radio" name="size" value={s} checked={size === s} onChange={() => { setSize(s); setMsg(""); }} />
              {s}
            </label>
          ))}
        </fieldset>
      )}
      <div className="mbuy-row">
        <Qty value={qty} onChange={setQty} label={p.name} />
        <button type="button" className="btn solid buy-big" onClick={add}>Add to cart</button>
      </div>
      <p className="mbuy-msg" role="status">
        {msg === "size" && <span style={{ color: "var(--gold)" }}>Pick a size first.</span>}
        {msg === "added" && <>Added to your cart. <Link href="/cart" className="cyan">View cart</Link></>}
      </p>
    </div>
  );
}

export function Qty({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <span className="qty" role="group" aria-label={`Quantity, ${label}`}>
      <button type="button" aria-label="One fewer" disabled={value <= 1} onClick={() => onChange(value - 1)}>−</button>
      <output>{value}</output>
      <button type="button" aria-label="One more" disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)}>+</button>
    </span>
  );
}
