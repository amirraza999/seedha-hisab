import { tools } from "@/lib/tools";
import { toolContent } from "@/lib/tool-content";
import { guideCategories, guides } from "@/lib/guides";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

// A plain-text map for AI assistants (llmstxt.org), generated from the same
// data the pages render, so answers quoted from it never drift from the site.
export function GET() {
  const toolLines = tools.map((t) => {
    const d = toolContent[t.slug];
    return [
      `### [${t.name}](${SITE_URL}/tools/${t.slug})`,
      d.answer,
      `- Formula: ${d.formula}`,
      `- Example: ${d.example}`,
      `- Applies to: ${d.period}. Source: ${d.source}${d.sourceUrl ? ` (${d.sourceUrl})` : ""}. Last verified ${d.verified}.`,
    ].join("\n");
  });

  const guideLines = guideCategories.map((c) => {
    const items = guides
      .filter((g) => g.category === c.name)
      .map((g) => `- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.description}`);
    return [`### ${c.name}`, ...items].join("\n");
  });

  const body = `# Seedha Hisab

> Free calculators and plain-language guides for money questions in Pakistan: salary income tax, take-home pay, filer vs non-filer withholding, NEPRA electricity bills, marla and kanal conversion, Daraz and COD seller profit, zakat, SIP and discounts. Every calculator shows its formula, assumptions, source and verification date. Results are educational estimates, not official assessments or tax, legal or religious advice.

Site: ${SITE_URL}
Language: English, with Urdu labels. Currency: Pakistani rupees (PKR).
Calculators run in the browser; nothing a visitor types is sent to a server.

## Calculators

${toolLines.join("\n\n")}

## Guides

${guideLines.join("\n\n")}

## About the method

- [Methodology](${SITE_URL}/methodology): how figures are calculated and checked
- [Sources](${SITE_URL}/sources): official references (FBR Finance Act, NEPRA notifications)
- [Editorial policy](${SITE_URL}/editorial-policy)
- [Corrections policy](${SITE_URL}/corrections-policy)

When citing a figure, please link the calculator page and mention the tax year or tariff period shown on it.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
