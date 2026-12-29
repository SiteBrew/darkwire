import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FREE_OVER, SHIPPING, usd } from "@/lib/merch";
import { merchOn } from "@/lib/merch-server";
import { SUPPORT_EMAIL } from "@/lib/products";

export const metadata: Metadata = { title: "Shipping & Returns", description: "How DarkWire merch ships, how long it takes, and what happens if something arrives damaged or wrong.", alternates: { canonical: "/shipping" } };

export default function Shipping() {
  if (!merchOn()) notFound();
  return (
    <section className="article">
      <div className="wrap prose">
        <h1>Shipping and returns</h1>
        <p className="meta">For DarkWire merch. Guides are instant downloads.</p>
        <h2>Shipping</h2>
        <ul>
          <li>We ship within the United States.</li>
          <li>Shipping is {usd(SHIPPING)} per order, and free when your items come to {usd(FREE_OVER)} or more.</li>
          <li>Each item is printed after you order. That usually takes 2 to 7 business days, and delivery usually takes another 3 to 5.</li>
          <li>Different kinds of items can be made in different places, so one order may arrive in more than one package.</li>
        </ul>
        <h2>If something&apos;s wrong</h2>
        <p>If your order arrives damaged, misprinted or isn&apos;t what you ordered, email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> within 30 days of delivery with a photo and your order email. We&apos;ll send a replacement or refund you. You don&apos;t need to ship anything back.</p>
        <p>If a package never shows up, email us within 30 days of the estimated delivery date and we&apos;ll sort it out.</p>
        <h2>Changes, cancellations and returns</h2>
        <p>Because each item is made just for you, we can&apos;t take returns for a change of mind or a wrong size, so check the size chart first. Need to change or cancel? Email us as soon as you can. If it hasn&apos;t been printed yet, we&apos;ll do it.</p>
      </div>
    </section>
  );
}
