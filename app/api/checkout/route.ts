import { NextResponse } from "next/server";
import { cleanCart, merch, packCart, priceOf, shippingFor, subtotalOf, TYPES } from "@/lib/merch";
import { checkoutReady, merchOn, stripe } from "@/lib/merch-server";

const no = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

// Starts a Stripe checkout. The browser only says what's in the cart; every price comes from our own list.
export async function POST(req: Request) {
  if (!merchOn()) return no("Not found.", 404);
  const url = new URL(req.url);
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || url.host;
  const from = req.headers.get("origin");
  if (!from || !URL.canParse(from) || new URL(from).host !== host) return no("Please check out from the DarkWire site.", 403);
  if (!checkoutReady()) return no("Checkout isn't open yet. Check back soon.", 503);
  const text = await req.text();
  if (text.length > 10000) return no("That cart is too big.", 413);
  let body: any = {};
  try { body = JSON.parse(text); } catch {}
  const items = cleanCart(body?.items);
  if (!items.length) return no("Your cart is empty.", 400);
  const ship = shippingFor(subtotalOf(items));
  try {
    const s = await stripe("POST", "/checkout/sessions", {
      mode: "payment",
      success_url: `${from}/merch/thanks?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${from}/cart`,
      line_items: items.map((i) => {
        const p = merch(i.slug)!;
        return {
          quantity: i.qty,
          price_data: {
            currency: "usd",
            unit_amount: Math.round(priceOf(p, i.size) * 100),
            tax_behavior: "exclusive",
            product_data: { name: `DarkWire ${p.name}${i.size ? ` (${i.size})` : ""}`, description: TYPES[p.type].one, images: from.startsWith("https://") ? [`${from}${p.image}`] : undefined, tax_code: p.type === "tee" ? "txcd_30011000" : "txcd_99999999", metadata: { slug: p.slug } },
          },
        };
      }),
      shipping_address_collection: { allowed_countries: ["US"] },
      shipping_options: [{ shipping_rate_data: { type: "fixed_amount", display_name: ship ? "Standard shipping" : "Free shipping", fixed_amount: { amount: Math.round(ship * 100), currency: "usd" }, tax_behavior: "exclusive", tax_code: "txcd_92010001" } }],
      automatic_tax: { enabled: true }, // collects nothing until a state is registered in Stripe Tax
      managed_payments: { enabled: false }, // Stripe turns Managed Payments on by default; it is for digital goods and refuses custom_text
      custom_text: { shipping_address: { message: "We ship within the United States. Each item is printed after you order." } },
      metadata: { kind: "merch", cart: packCart(items) },
      payment_intent_data: { description: "DarkWire merch", metadata: { kind: "merch" } },
    });
    if (typeof s.url !== "string") throw new Error("Stripe sent no checkout address");
    return NextResponse.json({ ok: true, url: s.url });
  } catch (e) {
    console.error("merch checkout:", (e as Error).message);
    return no("Checkout didn't open. Try again in a minute.", 502);
  }
}
