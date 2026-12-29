import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { NewsletterForm } from "@/components/Newsletter";
import { merchOn } from "@/lib/merch-server";
import { liveProducts, PRODUCTS } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop: AI Playbooks & Guides",
  description: "Digital playbooks and guides from DarkWire Media: the AI Autopilot Playbook, AI for Small Business starter kit and the Fact-Check Field Guide. Instant PDF download.",
  alternates: { canonical: "/shop" },
};

export default function Shop() {
  const live = liveProducts();
  return (
    <>
      {live.length > 0 && (
        <JsonLd
          data={live.map((p) => ({
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.title,
            description: p.blurb,
            image: p.image ? `${SITE_URL}${p.image}` : undefined,
            brand: { "@type": "Brand", name: "DarkWire Media" },
            url: `${SITE_URL}/shop#${p.slug}`,
            offers: { "@type": "Offer", price: p.price, priceCurrency: "USD", availability: "https://schema.org/InStock", url: p.checkout },
          }))}
        />
      )}
      <section className="page-head">
        <div className="wrap">
          <div className="kicker">The shop</div>
          <h1>
            Playbooks from <span className="cyan">the wire.</span>
          </h1>
          <p>Practical guides and templates for putting AI to work, built from what we cover every day and tested on our own operation. Instant download.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="course-teaser">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/courses/scam-proof-family/hero.jpg" alt="The Scam-Proof Family Course" width={1000} height={1250} loading="lazy" />
            <div>
              <div className="kicker">New · Interactive course</div>
              <h2 style={{ fontSize: "clamp(26px, 3.4vw, 38px)" }}>The Scam-Proof Family Course</h2>
              <p style={{ color: "var(--soft)", margin: "10px 0 18px", maxWidth: 620 }}>Practice on a scam simulator, catch AI fakes and lock down every account with your family, hosted by Patch. Opening soon: the waitlist gets first access and the founding price.</p>
              <Link className="btn solid" href="/courses/scam-proof-family">See the course</Link>
            </div>
          </div>
        </div>
      </section>
      {merchOn() && (
        <section className="section">
          <div className="wrap">
            <Link href="/merch" className="mbanner">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/merch/blood-moon-mat.jpg" alt="" width={1600} height={800} loading="lazy" />
              <span>
                <b>The merch is here.</b>
                <span>Desk mats, mugs, stickers and shirts in cyan, red and green.</span>
                <span className="btn solid">See the merch</span>
              </span>
            </Link>
          </div>
        </section>
      )}
      <section className="section">
        <div className="wrap glist">
          {PRODUCTS.map((p) => (
            <div key={p.slug} className="product" id={p.slug}>
              {p.image && (
                <Link href={`/shop/${p.slug}`} aria-label={`${p.title}: see what's inside`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="product-cover" src={p.image} alt={`${p.title} cover`} width={640} height={828} loading="lazy" />
                </Link>
              )}
              <span className="soon" style={p.status === "live" ? { color: "var(--green)", borderColor: "rgba(61,255,160,.5)" } : undefined}>
                {p.status === "live" ? "OUT NOW" : "DROPPING SOON"}
              </span>
              <h3>
                <Link href={`/shop/${p.slug}`}>{p.title}</Link>
              </h3>
              <p>{p.blurb}</p>
              {p.bullets && (
                <ul style={{ color: "var(--soft)", fontSize: 14.5, paddingLeft: 18 }}>
                  {p.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              <span className="price">
                {p.kind}
                {p.pages ? ` · ${p.pages} pages` : ""}
                {p.status === "live" && p.price ? ` · $${p.price}` : ""}
              </span>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {p.status === "live" && p.checkout ? (
                  <a className="btn solid" href={p.checkout} rel="noopener">
                    Get it{p.price ? ` · $${p.price}` : ""}
                  </a>
                ) : null}
                <Link className="btn ghost" href={`/shop/${p.slug}`}>
                  Look inside
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="signal">
            <div>
              <div className="kicker">First access</div>
              <h2>Get the drops first.</h2>
              <p>Subscribers hear about every new playbook the day it lands.</p>
            </div>
            <NewsletterForm source="shop" cta="Notify me" />
          </div>
        </div>
      </section>
    </>
  );
}
