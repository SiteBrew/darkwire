import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CartView } from "@/components/Cart";
import { merchOn } from "@/lib/merch-server";

export const metadata: Metadata = { title: "Your Cart", robots: { index: false, follow: false } };

export default function CartPage() {
  if (!merchOn()) notFound();
  return (
    <section className="article">
      <div className="wrap">
        <h1>Your cart</h1>
        <CartView />
      </div>
    </section>
  );
}
