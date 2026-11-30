import type { Metadata } from "next";
import { SUPPORT_EMAIL } from "@/lib/products";

export const metadata: Metadata = {
  title: "Data Deletion",
  description: "How to ask DarkWire Media to delete any information we hold about you.",
  alternates: { canonical: "/data-deletion" },
};

export default function DataDeletion() {
  return (
    <section className="article">
      <div className="wrap prose">
        <div className="kicker">Legal</div>
        <h1 style={{ fontSize: "clamp(34px,5vw,56px)", lineHeight: 1.05, letterSpacing: "-0.04em", fontWeight: 900 }}>Data Deletion</h1>
        <p className="meta">Last updated November 30, 2026</p>
        <p>DarkWire Media keeps very little information about anyone. Our publishing apps connect only to DarkWire&apos;s own social media accounts and don&apos;t collect data from your Facebook, Instagram, TikTok, YouTube or Bluesky account. The only personal information we may hold is your email address, if you joined the newsletter or bought a product.</p>
        <h2>How to delete your data</h2>
        <ol>
          <li>
            Email <a href={`mailto:${SUPPORT_EMAIL}?subject=Data%20deletion%20request`}>{SUPPORT_EMAIL}</a> with the subject &quot;Data deletion request&quot;.
          </li>
          <li>Include the email address (or social media handle) you want removed.</li>
          <li>We&apos;ll delete it within 30 days and reply to confirm.</li>
        </ol>
        <p>Newsletter emails also have a one-click unsubscribe link. Order records that Stripe keeps for tax and payment purposes are handled under Stripe&apos;s own policy.</p>
        <p>
          See our <a href="/privacy">privacy policy</a> for everything we collect and why.
        </p>
      </div>
    </section>
  );
}
