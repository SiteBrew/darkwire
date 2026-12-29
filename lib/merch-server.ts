import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { merch, priceOf, unpackCart } from "./merch";

/** Merch shows on previews now, and on the live site once NEXT_PUBLIC_MERCH=1 is set in Vercel. */
export const merchOn = () => process.env.NEXT_PUBLIC_MERCH === "1" || process.env.VERCEL_ENV !== "production";

const env = (k: string) => (process.env[k] || "").trim();
// Test addresses only ever work off Vercel, and only on this computer.
const local = (k: string) => (!process.env.VERCEL && /^http:\/\/127\.0\.0\.1:\d+$/.test(env(k)) ? env(k) : "");
const STRIPE = () => local("TEST_STRIPE_API") || "https://api.stripe.com";
const PRINTFUL = () => local("TEST_PRINTFUL_API") || "https://api.printful.com";
export const checkoutReady = () => !!env("STRIPE_MERCH_KEY");

type Obj = Record<string, any>;
/** Stripe takes form fields like line_items[0][quantity]=1 */
export function form(o: Obj, prefix = "", out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(o)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === "object") form(v as Obj, key, out);
    else out.append(key, String(v));
  }
  return out;
}

export async function stripe(method: "GET" | "POST", path: string, body?: Obj, idempotency?: string): Promise<Obj> {
  const r = await fetch(`${STRIPE()}/v1${path}`, {
    method,
    headers: { Authorization: `Bearer ${env("STRIPE_MERCH_KEY")}`, ...(body ? { "Content-Type": "application/x-www-form-urlencoded" } : {}), ...(idempotency ? { "Idempotency-Key": idempotency } : {}) },
    body: body ? form(body) : undefined,
    cache: "no-store",
    signal: AbortSignal.timeout(20000),
  });
  const j = (await r.json().catch(() => ({}))) as Obj;
  if (!r.ok) throw Object.assign(new Error(`Stripe ${r.status}: ${j.error?.code || j.error?.type || "error"} ${j.error?.param || ""} ${String(j.error?.message || "").replace(/(sk|rk|pk)_(live|test)_[A-Za-z0-9*]+/g, "[key]").slice(0, 300)}`.trim()), { status: r.status });
  return j;
}

/** Proves a message really came from Stripe, and recently. */
export function signed(payload: string, header: string | null, secret = env("STRIPE_WEBHOOK_SECRET"), now = Date.now()) {
  if (!secret || !header) return false;
  const parts = header.split(",").map((p) => p.trim().split("="));
  const t = Number(parts.find(([k]) => k === "t")?.[1]);
  if (!t || Math.abs(now / 1000 - t) > 300) return false;
  const want = createHmac("sha256", secret).update(`${t}.${payload}`).digest();
  return parts.some(([k, v]) => { if (k !== "v1" || !/^[0-9a-f]{64}$/.test(v || "")) return false; return timingSafeEqual(want, Buffer.from(v, "hex")); });
}

async function printful(method: "GET" | "POST", path: string, body?: Obj, ok404 = false): Promise<Obj | null> {
  const r = await fetch(PRINTFUL() + path, { method, headers: { Authorization: `Bearer ${env("PRINTFUL_TOKEN")}`, "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined, cache: "no-store", signal: AbortSignal.timeout(25000) });
  if (ok404 && r.status === 404) return null;
  const j = (await r.json().catch(() => ({}))) as Obj;
  if (!r.ok) throw new Error(`Printful ${r.status} on ${path.split("?")[0].replace(/@.*/, "@…")}`);
  return j.result as Obj;
}

export const orderId = (sessionId: string) => "dw-" + createHash("sha256").update(sessionId).digest("hex").slice(0, 26);

/**
 * Turns one paid Stripe checkout into one Printful order. Safe to call twice: the same payment always gets the
 * same order number. The order is a draft until someone confirms it in Printful, unless PRINTFUL_AUTO_CONFIRM=1.
 */
export async function placeOrder(s: Obj): Promise<"made" | "exists" | "skipped"> {
  if (s.metadata?.kind !== "merch" || s.payment_status !== "paid") return "skipped";
  const id = orderId(s.id);
  if (await printful("GET", `/orders/@${id}`, undefined, true)) return "exists";
  const ship = s.collected_information?.shipping_details || s.shipping_details;
  const a = ship?.address;
  if (!a?.line1 || a.country !== "US") throw new Error("Paid order has no US shipping address");
  const cart = unpackCart(String(s.metadata.cart || ""));
  if (!cart.length) throw new Error("Paid order has an empty cart");
  const seen: Record<string, Obj[]> = {};
  const items = [];
  for (const c of cart) {
    const p = merch(c.slug)!;
    seen[p.printful] ||= (await printful("GET", `/store/products/@${p.printful}`))!.sync_variants;
    const v = c.size ? seen[p.printful].find((x) => x.size === c.size || String(x.name).endsWith(`/ ${c.size}`) || String(x.name).endsWith(`- ${c.size}`)) : seen[p.printful][0];
    if (!v) throw new Error(`Printful has no ${c.size || ""} for ${p.slug}`);
    items.push({ sync_variant_id: v.id, quantity: c.qty, retail_price: priceOf(p, c.size).toFixed(2) });
  }
  const d = (n?: number) => ((n || 0) / 100).toFixed(2);
  const order = {
    external_id: id,
    shipping: "STANDARD",
    recipient: { name: ship.name, address1: a.line1, address2: a.line2 || undefined, city: a.city, state_code: a.state, country_code: a.country, zip: a.postal_code, email: s.customer_details?.email || undefined },
    items,
    retail_costs: { currency: "USD", subtotal: d(s.amount_subtotal), shipping: d(s.total_details?.amount_shipping), tax: d(s.total_details?.amount_tax), total: d(s.amount_total) },
  };
  const confirm = env("PRINTFUL_AUTO_CONFIRM") === "1" && s.livemode === true;
  try {
    await printful("POST", `/orders?confirm=${confirm}`, order);
  } catch (e) {
    if (await printful("GET", `/orders/@${id}`, undefined, true)) return "exists"; // a second notice got there first
    throw e;
  }
  return "made";
}
