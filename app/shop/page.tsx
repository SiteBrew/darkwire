import Link from "next/link";
import type { Metadata } from "next";
import { MerchCard } from "@/components/MerchGrid";
import { NewsletterForm } from "@/components/Newsletter";
import { merch } from "@/lib/merch";
import { merchOn } from "@/lib/merch-server";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop: Courses, Ebooks & Merch",
  description: "The DarkWire shop: interactive courses, instant-download ebooks on AI and scams, and desk gear in cyan, red and green.",
  alternates: { canonical: "/shop" },
};

const PICKS = ["single-wire-mat-cyan", "patch-mug", "sticker-sheet-simple", "logo-tee"];

export default function Shop() {
  const picks = PICKS.map(merch).filter((p) => p !== undefined);
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="kicker">The shop</div>
          <h1>
            Everything from <span className="cyan">the wire.</span>
          </h1>
          <p>Hands-on courses, instant-download ebooks and gear for your desk. Built by the same crew that checks the news every day.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="shop-block" id="courses">
            <div className="head-row">
              <div>
                <div className="kicker">Courses</div>
                <h2 className="h2">Learn it by doing it.</h2>
              </div>
              <Link href="/courses" className="more">All courses →</Link>
            </div>
            <div className="course-teaser">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/courses/scam-proof-family/hero.jpg" alt="The Scam-Proof Family Course" width={1000} height={1250} loading="lazy" />
              <div>
                <div className="kicker">Opening soon · Waitlist open</div>
                <h3 style={{ fontSize: "clamp(24px, 3vw, 34px)", lineHeight: 1.1 }}>The Scam-Proof Family Course</h3>
                <p style={{ color: "var(--soft)", margin: "10px 0 18px", maxWidth: 620 }}>Practice on a scam simulator, catch AI fakes and lock down every account with your family, hosted by Patch. The waitlist gets first access and the founding price.</p>
                <Link className="btn solid" href="/courses/scam-proof-family">See the course</Link>
              </div>
            </div>
          </div>

          <div className="shop-block" id="ebooks">
            <div className="head-row">
              <div>
                <div className="kicker">Ebooks</div>
                <h2 className="h2">Playbooks, instant download.</h2>
              </div>
              <Link href="/shop/ebooks" className="more">All ebooks →</Link>
            </div>
            <div className="ebgrid">
              {PRODUCTS.map((p) => (
                <Link key={p.slug} href={`/shop/${p.slug}`} className="ebcard">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {p.image && <img src={p.image} alt={`${p.title} cover`} width={640} height={828} loading="lazy" />}
                  <b>{p.title}</b>
                  <span className="mprice">
                    {p.kind}
                    {p.status === "live" && p.price ? ` · $${p.price}` : " · Soon"}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {merchOn() && picks.length > 0 && (
            <div className="shop-block" id="merch">
              <div className="head-row">
                <div>
                  <div className="kicker">Merch</div>
                  <h2 className="h2">Gear for your desk.</h2>
                </div>
                <Link href="/merch" className="more">All merch →</Link>
              </div>
              <div className="shop-merch">
                {picks.map((p) => (
                  <MerchCard key={p.slug} p={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="signal">
            <div>
              <div className="kicker">First access</div>
              <h2>Get the drops first.</h2>
              <p>Subscribers hear about every new course, ebook and merch drop the day it lands.</p>
            </div>
            <NewsletterForm source="shop" cta="Notify me" />
          </div>
        </div>
      </section>
    </>
  );
}
