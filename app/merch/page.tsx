import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MerchGrid } from "@/components/MerchGrid";
import { FREE_OVER, usd } from "@/lib/merch";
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
      <section className="mhero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/merch/hero.jpg" alt="" width={2000} height={772} fetchPriority="high" />
        <div className="wrap">
          <h1>Desk gear for people on the wire.</h1>
          <p>Mats, mugs, stickers and shirts, printed when you order. Free US shipping over {usd(FREE_OVER)}.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <MerchGrid />
          <p className="mfoot">Looking for the guides? They&apos;re in <Link href="/shop" className="cyan">the shop</Link>. Read about <Link href="/shipping" className="cyan">shipping and returns</Link>.</p>
        </div>
      </section>
    </>
  );
}
