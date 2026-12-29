import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MerchGrid } from "@/components/MerchGrid";
import { FREE_OVER, SHIPPING, usd } from "@/lib/merch";
import { merchOn } from "@/lib/merch-server";

export const metadata: Metadata = {
  title: "Merch: Desk Mats, Mugs, Stickers & Shirts",
  description: "DarkWire desk mats, mouse pads, mugs, sticker sheets and shirts in cyan, red and green. Printed to order and shipped in the US.",
  alternates: { canonical: "/merch" },
};

export default function MerchPage() {
  if (!merchOn()) notFound();
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <nav className="meta crumbs" aria-label="Breadcrumb" style={{ marginBottom: 18 }}>
            <Link href="/shop">Shop</Link> <span>/</span> Merch
          </nav>
          <h1>
            Desk gear for people on <span className="cyan">the wire.</span>
          </h1>
          <p>Desk mats, mouse pads, mugs, stickers and shirts, printed when you order. US shipping is {usd(SHIPPING)}, free over {usd(FREE_OVER)}.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <MerchGrid />
          <p className="mfoot">Looking for the ebooks? They&apos;re <Link href="/shop/ebooks" className="cyan">over here</Link>. Read about <Link href="/shipping" className="cyan">shipping and returns</Link>.</p>
        </div>
      </section>
    </>
  );
}
