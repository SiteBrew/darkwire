import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { MerchBuy } from "@/components/MerchBuy";
import { MerchCard } from "@/components/MerchGrid";
import { FREE_OVER, MERCH, merch, SHIPPING, SIZE_CHART, TYPES, usd } from "@/lib/merch";
import { merchOn } from "@/lib/merch-server";
import { seoTitle, SITE, SITE_URL } from "@/lib/site";

export const generateStaticParams = () => MERCH.map((p) => ({ slug: p.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = merch((await params).slug);
  if (!p) return {};
  const title = `DarkWire ${p.name}`;
  return { title: { absolute: seoTitle(title) }, description: `${p.blurb} ${TYPES[p.type].details[0]}.`, alternates: { canonical: `/merch/${p.slug}` }, openGraph: { type: "website", title, description: p.blurb, url: `/merch/${p.slug}`, images: [{ url: p.image, width: p.w, height: p.h, alt: title }] } };
}

export default async function MerchProduct({ params }: { params: Promise<{ slug: string }> }) {
  const p = merch((await params).slug);
  if (!p || !merchOn()) notFound();
  const t = TYPES[p.type];
  const others = [...MERCH.filter((x) => x.slug !== p.slug && x.line === p.line && x.type !== p.type), ...MERCH.filter((x) => x.slug !== p.slug && x.type === p.type)].filter((x, i, a) => a.indexOf(x) === i).slice(0, 4);
  const url = `${SITE_URL}/merch/${p.slug}`;
  return (
    <article data-line={p.line}>
      <section className="pdp-hero">
        <div className="wrap pdp-grid mpdp">
          <div className={`mart ${p.type}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt={`DarkWire ${p.name}`} width={p.w} height={p.h} fetchPriority="high" />
          </div>
          <div className="pdp-info">
            <nav className="meta crumbs" aria-label="Breadcrumb">
              <Link href="/merch">Merch</Link> <span>/</span> {t.one}
            </nav>
            <h1>{p.name}</h1>
            <p className="lead">{p.blurb}</p>
            <MerchBuy slug={p.slug} />
            <ul className="pdp-bullets">
              {t.details.map((d) => <li key={d}>{d}</li>)}
              <li>Printed to order. US shipping {usd(SHIPPING)}, free over {usd(FREE_OVER)}</li>
            </ul>
            {p.type === "tee" && (
              <div className="faq">
                <details>
                  <summary>Size chart</summary>
                  <table className="sizechart">
                    <thead><tr><th scope="col">Size</th><th scope="col">Width (in)</th><th scope="col">Length (in)</th></tr></thead>
                    <tbody>{SIZE_CHART.map(([s, w, l]) => <tr key={s}><th scope="row">{s}</th><td>{w}</td><td>{l}</td></tr>)}</tbody>
                  </table>
                  <p>Lay a shirt you like flat and measure across the chest and down from the shoulder.</p>
                </details>
              </div>
            )}
            <p className="cart-note" style={{ marginTop: 18 }}>Arrived damaged or wrong? We replace it. <Link href="/shipping">Shipping and returns</Link></p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: 24 }}>Goes well with it</h2>
          <div className="mgrid four">{others.map((o) => <MerchCard key={o.slug} p={o} />)}</div>
        </div>
      </section>
      <JsonLd
        data={[{
          "@context": "https://schema.org", "@type": "Product", name: `DarkWire ${p.name}`, description: p.blurb, image: `${SITE_URL}${p.image}`, sku: p.printful, url, brand: { "@type": "Brand", name: SITE.name },
          offers: { "@type": "Offer", price: t.price.toFixed(2), priceCurrency: "USD", availability: "https://schema.org/InStock", url, seller: { "@type": "Organization", name: SITE.name }, shippingDetails: { "@type": "OfferShippingDetails", shippingRate: { "@type": "MonetaryAmount", value: SHIPPING, currency: "USD" }, shippingDestination: { "@type": "DefinedRegion", addressCountry: "US" } } },
        }]}
      />
    </article>
  );
}
