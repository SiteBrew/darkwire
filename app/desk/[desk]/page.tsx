import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StoryCard } from "@/components/StoryCard";
import { getFeed, REVALIDATE } from "@/lib/feed";
import { Follow } from "@/components/Follow";
import { allGuides } from "@/lib/guides";
import { DESK_SEO, DESKS, seoTitle } from "@/lib/site";

export const revalidate = 300;
export const generateStaticParams = () => Object.keys(DESKS).map((desk) => ({ desk }));

export async function generateMetadata({ params }: { params: Promise<{ desk: string }> }): Promise<Metadata> {
  const { desk } = await params;
  const d = DESKS[desk];
  if (!d) return {};
  const { stories } = await getFeed();
  const empty = !stories.some((s) => s.desk === desk);
  return {
    title: { absolute: seoTitle(DESK_SEO[desk] || `${d.label}: AI & Tech News`) },
    description: `${d.blurb} Fact-checked by DarkWire Media.`,
    alternates: { canonical: `/desk/${desk}` },
    ...(empty ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function Desk({ params }: { params: Promise<{ desk: string }> }) {
  const { desk } = await params;
  const d = DESKS[desk];
  if (!d) notFound();
  const { stories } = await getFeed();
  const mine = stories.filter((s) => s.desk === desk);
  const securityish = ["lockdown", "security"].includes(desk);
  const related = mine.length ? [] : allGuides().filter((g) => (securityish ? /scam|fact-check|images/.test(g.slug) : true)).slice(0, 2);
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>/<Link href="/news">News</Link>/<span>{d.label}</span>
          </nav>
          <span className="tag" style={{ color: d.color }}>
            {d.tag}
          </span>
          <h1 style={{ marginTop: 18 }}>{d.label}</h1>
          <p>{d.blurb}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          {mine.length ? (
            <div className="grid">
              {mine.map((s, i) => (
                <StoryCard key={s.id} s={s} priority={i < 3} />
              ))}
            </div>
          ) : (
            <div className="empty empty-desk">
              {desk === "lockdown" ? (
                <>
                  <b>A new lesson drops every Wednesday.</b>
                  <span>One simple security habit every week, step by step. Follow DarkWire and turn on notifications so you don&apos;t miss it.</span>
                  <Follow />
                </>
              ) : (
                <span>
                  Nothing on this desk yet. <Link href="/news" className="cyan">See the whole wire →</Link>
                </span>
              )}
              {related.length > 0 && (
                <span>
                  Start with a free guide:{" "}
                  {related.map((g, i) => (
                    <span key={g.slug}>
                      {i > 0 ? " · " : ""}
                      <Link href={`/guides/${g.slug}`} className="cyan">
                        {g.title}
                      </Link>
                    </span>
                  ))}
                </span>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
