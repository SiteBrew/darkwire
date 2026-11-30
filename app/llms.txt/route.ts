import { allGuides } from "@/lib/guides";
import { liveProducts } from "@/lib/products";
import { DESKS, SITE, SITE_URL } from "@/lib/site";

export const revalidate = 3600;

/** A plain-text map of the site for AI assistants (llmstxt.org). */
export function GET() {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    "Every news story is built only from facts in the linked reporting, lists its sources, and attributes allegations. Policy and politics are covered neutrally.",
    "",
    "## Main pages",
    `- [Latest AI & tech news](${SITE_URL}/news): every story, newest first, with sources`,
    `- [How we verify](${SITE_URL}/about): DarkWire's fact-checking rules`,
    `- [Guides](${SITE_URL}/guides): free plain-English guides`,
    `- [Shop](${SITE_URL}/shop): PDF playbooks and field guides`,
    `- [Newsletter](${SITE_URL}/newsletter)`,
    `- [RSS feed](${SITE_URL}/feed.xml)`,
    "",
    "## Desks",
    ...Object.entries(DESKS).map(([k, d]) => `- [${d.label}](${SITE_URL}/desk/${k}): ${d.blurb}`),
    "",
    "## Guides",
    ...allGuides().map((g) => `- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.description}`),
    "",
    "## Products",
    ...liveProducts().map((p) => `- [${p.title}](${SITE_URL}/shop/${p.slug}) ($${p.price}, ${p.pages}-page PDF): ${p.blurb}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
