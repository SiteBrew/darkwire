// DarkWire merch: the one list the shop pages, the cart, checkout and Printful orders all read from.
// Change a price here and it changes everywhere. Prices are US dollars.
export type MerchType = "mat" | "pad" | "mug" | "stickers" | "tee";
export type Line = "Everyday" | "Red" | "Cyan" | "Green";
export type Merch = {
  n: number; // short number saved with the order
  slug: string;
  name: string;
  line: Line;
  type: MerchType;
  blurb: string;
  image: string;
  w: number;
  h: number;
  printful: string; // the product's id in Printful, set by the setup script
};

export const TYPES: Record<MerchType, { label: string; one: string; price: number; details: string[] }> = {
  mat: { label: "Desk mats", one: "Desk mat", price: 39, details: ["36 × 18 inches: room for a keyboard and a mouse", "Smooth polyester top with stitched edges", "Non-slip rubber base"] },
  pad: { label: "Mouse pads", one: "Mouse pad", price: 25, details: ["18 × 16 inches", "Smooth polyester top with stitched edges", "Non-slip rubber base"] },
  mug: { label: "Mugs", one: "Mug", price: 19, details: ["11 oz glossy ceramic", "Printed on both sides", "Dishwasher and microwave safe"] },
  stickers: { label: "Stickers", one: "Sticker sheet", price: 12, details: ["One 5.8 × 8.3 inch sheet, ready to peel", "Glossy, with a white border around each sticker", "Best for laptops, notebooks and other indoor use"] },
  tee: { label: "Shirts", one: "T-shirt", price: 29, details: ["Unisex fit, sizes S to 3XL", "Soft, lightweight Bella + Canvas 3001 tee", "Printed on the front"] },
};

export const SIZES = ["S", "M", "L", "XL", "2XL", "3XL"] as const;
const SIZE_EXTRA: Record<string, number> = { "2XL": 2, "3XL": 3 };
export const SIZE_CHART = [["S", 18, 28], ["M", 20, 29], ["L", 22, 30], ["XL", 24, 31], ["2XL", 26, 32], ["3XL", 28, 33]] as const;

const DIM: Record<MerchType, [number, number]> = { mat: [1600, 800], pad: [1080, 960], mug: [1400, 801], stickers: [1166, 1654], tee: [1080, 1200] };
const m = (n: number, slug: string, name: string, line: Line, type: MerchType, blurb: string, printful = `dw-${slug}`, image = slug): Merch => ({ n, slug, name, line, type, blurb, printful, image: `/merch/${image}.jpg`, w: DIM[type][0], h: DIM[type][1] });

export const MERCH: Merch[] = [
  m(3, "single-wire-mat-cyan", "Single Wire Desk Mat, Cyan", "Everyday", "mat", "One glowing line runs across a black mat and into the signal. That's the whole design."),
  m(4, "single-wire-mat-red", "Single Wire Desk Mat, Red", "Everyday", "mat", "One glowing line runs across a black mat and into the signal, in red."),
  m(5, "single-wire-mat-green", "Single Wire Desk Mat, Green", "Everyday", "mat", "One glowing line runs across a black mat and into the signal, in green."),
  m(1, "name-pad", "Name Mouse Pad", "Everyday", "pad", "The mark and the name on black. Nothing else."),
  m(2, "patch-pad", "Patch Mouse Pad", "Everyday", "pad", "Patch, up close, on signal cyan. He's watching your clicks."),
  m(6, "name-mug-cyan", "Name Mug, Cyan", "Everyday", "mug", "DARK/WIRE on one side and the signal on the other, on glossy black."),
  m(7, "name-mug-red", "Name Mug, Red", "Everyday", "mug", "DARK/WIRE on one side and a red signal on the other, on glossy black."),
  m(8, "name-mug-green", "Name Mug, Green", "Everyday", "mug", "DARK/WIRE on one side and a green signal on the other, on glossy black."),
  m(9, "patch-mug", "Patch Mug, White", "Everyday", "mug", "Patch on one side and the name on the other, on glossy white."),
  m(10, "sticker-sheet-simple", "Sticker Sheet, Classic", "Everyday", "stickers", "The name, the signal, the slash and Patch, in shapes for every laptop lid."),
  m(11, "sticker-sheet-objects", "Sticker Sheet, Desk Humor", "Everyday", "stickers", "A 3% battery, a press badge, a floppy disk and other signs you work online."),
  m(12, "name-tee", "Name Tee", "Everyday", "tee", "DARK/WIRE across the chest on black."),
  m(13, "logo-tee", "Signal Tee", "Everyday", "tee", "Just the signal, in cyan on black."),
  m(14, "patch-tee", "Patch Tee", "Everyday", "tee", "Patch over the name on white."),
  m(15, "blood-moon-mat", "Blood Moon Desk Mat", "Red", "mat", "A red moon over a dark city strung with wires. Look again: it's the signal.", "dw-red-blood-moon-mat"),
  m(16, "blood-moon-mug", "Blood Moon Mug", "Red", "mug", "The blood moon skyline, wrapped around your coffee.", "dw-red-blood-moon-mug"),
  m(17, "the-wires-mat", "The Wires Desk Mat", "Red", "mat", "Patch in front of every cable you've ever meant to label.", "dw-red-the-wires-mat"),
  m(18, "the-wires-mug", "The Wires Mug", "Red", "mug", "Patch on one side, a wall of cables on the other.", "dw-red-the-wires-mug"),
  m(19, "shattered-pad", "Shattered Mouse Pad", "Red", "pad", "The signal, straight through the glass."),
  m(20, "sticker-sheet-red", "Sticker Sheet, Red", "Red", "stickers", "Seven stickers from the red edition: the moon, Patch, the glass and more."),
  m(21, "server-hall-mat", "Server Hall Desk Mat", "Cyan", "mat", "Patch at the end of a very long aisle of blinking lights."),
  m(22, "lightning-pad", "Lightning Mouse Pad", "Cyan", "pad", "A direct hit on the signal."),
  m(23, "lightning-mug", "Lightning Mug", "Cyan", "mug", "A storm that starts on one side and finishes on the other."),
  m(24, "sticker-sheet-cyan", "Sticker Sheet, Cyan", "Cyan", "stickers", "Seven stickers from the cyan edition: the server hall, the storm and more."),
  m(25, "circuit-mat", "Circuit Desk Mat", "Green", "mat", "A full circuit board with the signal as its chip."),
  m(26, "circuit-mug", "Circuit Mug", "Green", "mug", "Traces run all the way around, from the chip to the name."),
  m(27, "the-army-pad", "The Army Mouse Pad", "Green", "pad", "Row after row of Patch, coming out of the fog."),
  m(28, "sticker-sheet-green", "Sticker Sheet, Green", "Green", "stickers", "Seven stickers from the green edition: the chip, the army and more."),
];

export const LINES: { line: Line; title: string; text: string }[] = [
  { line: "Everyday", title: "Everyday", text: "The name, the signal and Patch. Quiet enough for any desk." },
  { line: "Red", title: "Red edition", text: "Blood moons, broken glass and too many cables." },
  { line: "Cyan", title: "Cyan edition", text: "Server halls and storms, in the original color." },
  { line: "Green", title: "Green edition", text: "Straight off the circuit board." },
];

// Printful's own product photos, served from the cockpit under /merch/photos/. The number is how many each product has;
// products without photos show the drawn design instead.
export const PHOTOS: Record<string, number> = {
  "name-pad": 1,
  "patch-pad": 1,
  "single-wire-mat-cyan": 1,
  "single-wire-mat-red": 1,
  "single-wire-mat-green": 1,
  "name-mug-cyan": 3,
  "name-mug-red": 3,
  "name-mug-green": 3,
  "patch-mug": 3,
  "sticker-sheet-simple": 1,
  "sticker-sheet-objects": 1,
  "name-tee": 6,
  "logo-tee": 6,
  "patch-tee": 6,
  "blood-moon-mat": 1,
  "blood-moon-mug": 3,
  "the-wires-mat": 1,
  "the-wires-mug": 3,
  "shattered-pad": 1,
  "sticker-sheet-red": 1,
  "server-hall-mat": 1,
  "lightning-pad": 1,
  "lightning-mug": 3,
  "sticker-sheet-cyan": 1,
  "circuit-mat": 1,
  "circuit-mug": 3,
  "the-army-pad": 1,
  "sticker-sheet-green": 1,
};
export const photosOf = (p: Merch) => Array.from({ length: PHOTOS[p.slug] || 0 }, (_, i) => `/merch/photos/${p.slug}-${i + 1}.jpg`);
export const coverOf = (p: Merch) => photosOf(p)[0] || p.image;

export const merch = (slug: string) => MERCH.find((p) => p.slug === slug);
export const priceOf = (p: Merch, size?: string) => TYPES[p.type].price + (p.type === "tee" && size ? SIZE_EXTRA[size] || 0 : 0);
export const usd = (n: number) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`);

// Shipping, US only
export const SHIPPING = 5.99;
export const FREE_OVER = 75;
export const shippingFor = (subtotal: number) => (subtotal >= FREE_OVER ? 0 : SHIPPING);
export const MAX_QTY = 10;
export const MAX_LINES = 20;

export type CartItem = { slug: string; size?: string; qty: number };

/** Keeps only real products, sizes and amounts, and joins repeats. Used by the cart and again on the server. */
export function cleanCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const out: CartItem[] = [];
  for (const r of raw.slice(0, 100)) {
    const p = r && typeof r === "object" ? merch(String((r as CartItem).slug)) : undefined;
    const qty = Math.floor(Number((r as CartItem)?.qty));
    if (!p || !(qty >= 1)) continue;
    const size = p.type === "tee" ? String((r as CartItem).size || "") : undefined;
    if (p.type === "tee" && !(SIZES as readonly string[]).includes(size!)) continue;
    const had = out.find((x) => x.slug === p.slug && x.size === size);
    if (had) had.qty = Math.min(MAX_QTY, had.qty + qty);
    else if (out.length < MAX_LINES) out.push(size ? { slug: p.slug, size, qty: Math.min(MAX_QTY, qty) } : { slug: p.slug, qty: Math.min(MAX_QTY, qty) });
  }
  return out;
}
export const subtotalOf = (items: CartItem[]) => items.reduce((t, i) => t + priceOf(merch(i.slug)!, i.size) * i.qty, 0);

/** The cart in a few characters, saved on the Stripe payment: "12.L.2,3..1" */
export const packCart = (items: CartItem[]) => items.map((i) => `${merch(i.slug)!.n}.${i.size || ""}.${i.qty}`).join(",");
export const unpackCart = (s: string) =>
  cleanCart(s.split(",").map((x) => { const [n, size, qty] = x.split("."); return { slug: MERCH.find((p) => p.n === Number(n))?.slug, size: size || undefined, qty: Number(qty) }; }));
