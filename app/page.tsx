import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck2,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ToolsByCategory } from "@/components/tools-by-category";
import { HomeSearch } from "@/components/home-search";
import { HeroSalarySlip } from "@/components/hero-salary-slip";
import { quickLinks } from "@/lib/tools";
import { guides } from "@/lib/guides";
import { codProfit, landConvert } from "@/lib/calculations";
import { coreKeywords, SITE_URL } from "@/lib/seo";

const rs = (n: number) => `Rs ${Math.round(n).toLocaleString("en-PK")}`;
const sqft = (n: number) => n.toLocaleString("en-PK", { maximumFractionDigits: 2 });

// Worked example using the COD calculator's own default inputs.
const cod = { price: 2500 };
const codExample = codProfit({
  productCost: 1200, sellingPrice: cod.price, orders: 100, deliveryRate: 70,
  courier: 220, returnCourier: 180, packaging: 70, codFee: 1, adSpend: 15000, overhead: 8000,
});
const codRows: [string, string][] = [
  ["Delivered / returned", `${codExample.delivered.toFixed(0)} / ${codExample.returned.toFixed(0)} parcels`],
  ["Cash collected", rs(codExample.sales)],
  ["All costs, ads and returns included", rs(codExample.totalCost)],
  ["Margin on what you collected", `${codExample.margin.toFixed(1)}%`],
];

const marlaRows = [
  { standard: 225, where: "Common in housing societies" },
  { standard: 250, where: "Alternate urban standard" },
  { standard: 272.25, where: "Traditional revenue records" },
].map((m) => ({
  ...m,
  five: sqft(landConvert(5, "marla", m.standard).sqFt),
  kanal: sqft(landConvert(1, "kanal", m.standard).sqFt),
}));

export const metadata: Metadata = {
  title: {
    absolute: "Pakistan Calculators for Tax, Salary & Business | Seedha Hisab",
  },
  description:
    "Use free Pakistan calculators for salary tax, net salary, freelancer tax, COD profit, electricity bills, marla conversion, Zakat and discounts.",
  keywords: coreKeywords,
  alternates: { canonical: "/" },
};

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Seedha Hisab",
        url: SITE_URL,
        logo: `${SITE_URL}/icon-512.png`,
        description:
          "Independent Pakistan calculators with visible formulas, assumptions and sources.",
        areaServed: { "@type": "Country", name: "Pakistan" },
        knowsAbout: [
          "Pakistan salary income tax slabs",
          "FBR filer and non-filer withholding",
          "NEPRA electricity tariffs",
          "Marla and kanal land measurement",
          "Daraz and COD e-commerce profit",
          "Zakat calculation",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Seedha Hisab",
        url: SITE_URL,
        inLanguage: "en-PK",
        publisher: { "@id": `${SITE_URL}/#organization` },
        description:
          "Free Pakistan tax, salary, business, bill, property and personal-finance calculators.",
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SiteHeader />
      <main>
        <section className="border-b border-slate-200 bg-[#f6f9fc]">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
            <div>
              <h1 className="max-w-xl text-[2.1rem] font-extrabold leading-[1.05] tracking-[-.03em] text-[#102a43] text-balance sm:text-5xl lg:text-[3.4rem]">
                Work out your tax, bijli bill and profit yourself.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                Free calculators built on Pakistani rules: FBR salary slabs,
                NEPRA tariffs, marla standards and Daraz fees. No sign-up, and
                what you type stays on your phone.
              </p>
              <HomeSearch />
              <nav aria-label="Popular calculators" className="mt-4 flex flex-wrap gap-2">
                {quickLinks.map((q) => (
                  <Link
                    key={q.slug}
                    data-press
                    href={`/tools/${q.slug}`}
                    className="inline-flex min-h-9 items-center rounded-full border border-slate-300 bg-white px-3.5 text-sm font-semibold text-[#102a43] hover:border-[#087f5b] hover:text-[#087f5b]"
                  >
                    {q.label}
                  </Link>
                ))}
              </nav>
            </div>
            <HeroSalarySlip />
          </div>
        </section>

        <section
          id="tools"
          className="mx-auto max-w-7xl scroll-mt-20 px-4 py-8 sm:px-6 sm:py-12"
        >
          <h2 className="mb-4 text-2xl font-extrabold tracking-tight text-[#102a43]">
            All calculators
          </h2>
          <ToolsByCategory />
        </section>

        <section className="border-y border-slate-200 bg-[#f6f9fc]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <h2 className="section-title mt-0">See the whole hisab, not just the answer</h2>
            <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
              <article>
                <h3 className="text-2xl font-extrabold tracking-tight text-[#102a43]">
                  COD profit after the parcels that come back
                </h3>
                <p className="mt-3 max-w-xl leading-7 text-slate-600">
                  100 orders at Rs {cod.price.toLocaleString("en-PK")}, with 70% delivered.
                  Here is where the money goes once returns, courier, packaging and
                  ads are counted.
                </p>
                <dl className="mt-6 divide-y divide-dashed divide-slate-300 rounded-2xl border border-slate-300 bg-white px-5">
                  {codRows.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4 py-2.5">
                      <dt className="text-slate-600">{label}</dt>
                      <dd className="shrink-0 whitespace-nowrap text-right font-bold text-[#102a43]">{value}</dd>
                    </div>
                  ))}
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="font-semibold text-[#102a43]">Profit left</dt>
                    <dd className="shrink-0 whitespace-nowrap text-right text-xl font-extrabold text-[#087f5b]">
                      {rs(codExample.profit)}
                    </dd>
                  </div>
                </dl>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    data-press
                    href="/tools/cod-profit-calculator"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#102a43] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#163b5e]"
                  >
                    Try your own numbers <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link
                    data-press
                    href="/tools/profit-margin-calculator"
                    className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-[#102a43] hover:border-[#087f5b]"
                  >
                    Margin vs markup
                  </Link>
                </div>
              </article>

              <article>
                <h3 className="text-2xl font-extrabold tracking-tight text-[#102a43]">
                  One marla is not the same everywhere
                </h3>
                <p className="mt-3 max-w-xl leading-7 text-slate-600">
                  Housing societies, older city areas and revenue records use
                  different marla sizes. A 5 marla plot can differ by more than
                  200 sq ft depending on which one your papers follow.
                </p>
                <div className="mt-6 overflow-hidden rounded-2xl border border-slate-300 bg-white">
                  <table className="w-full text-left">
                    <caption className="sr-only">Plot size in square feet by marla standard</caption>
                    <thead>
                      <tr className="border-b border-slate-200 bg-[#f8fafc] text-sm text-slate-600">
                        <th scope="col" className="px-5 py-3 font-semibold">1 marla</th>
                        <th scope="col" className="px-3 py-3 text-right font-semibold">5 marla, sq ft</th>
                        <th scope="col" className="px-5 py-3 text-right font-semibold">1 kanal, sq ft</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dashed divide-slate-300">
                      {marlaRows.map((row) => (
                        <tr key={row.standard}>
                          <th scope="row" className="px-5 py-2.5 font-bold text-[#102a43]">
                            {row.standard} sq ft
                            <span className="block text-xs font-normal text-slate-500">{row.where}</span>
                          </th>
                          <td className="whitespace-nowrap px-3 py-2.5 text-right font-bold text-[#102a43]">{row.five}</td>
                          <td className="whitespace-nowrap px-5 py-2.5 text-right font-bold text-[#102a43]">{row.kanal}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    data-press
                    href="/tools/marla-to-square-feet-calculator"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#102a43] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#163b5e]"
                  >
                    Convert your plot <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link
                    data-press
                    href="/tools/electricity-bill-calculator-pakistan"
                    className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-[#102a43] hover:border-[#087f5b]"
                  >
                    Estimate your bijli bill
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <h2 className="section-title mt-0">
                An answer is only useful when you can check it.
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-slate-600">
                Changing rules are stored separately from formulas. Relevant
                tools show the applicable period, last verification date,
                calculation method and original source.
              </p>
              <Link
                href="/methodology"
                className="mt-6 inline-flex items-center gap-2 font-bold text-[#087f5b]"
              >
                Read our methodology <ArrowRight size={17} />
              </Link>
            </div>
            <dl className="grid content-start gap-x-8 gap-y-6 sm:grid-cols-2">
              {[
                [
                  FileText,
                  "Formula shown",
                  "Understand every result instead of trusting a black box.",
                ],
                [
                  CalendarCheck2,
                  "Date verified",
                  "See which tax year or tariff period applies.",
                ],
                [
                  ShieldCheck,
                  "Primary sources",
                  "Official law and regulator documents come first.",
                ],
                [
                  BadgeCheck,
                  "No fake claims",
                  "No invented experts, reviews, traffic or government links.",
                ],
              ].map(([Icon, title, text]) => {
                const I = Icon as typeof FileText;
                return (
                  <div className="flex gap-3" key={String(title)}>
                    <I className="mt-0.5 shrink-0 text-[#087f5b]" size={20} aria-hidden="true" />
                    <div>
                      <dt className="font-extrabold text-[#102a43]">
                        {String(title)}
                      </dt>
                      <dd className="mt-1 text-sm leading-6 text-slate-600">
                        {String(text)}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-[#f6f9fc]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="section-title mt-0">
                  Understand what sits behind the answer
                </h2>
              </div>
              <Link
                href="/guides"
                className="hidden items-center gap-2 text-sm font-bold text-[#087f5b] sm:flex"
              >
                View all Guides <ArrowRight size={17} />
              </Link>
            </div>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {guides
                .filter((guide) => guide.featured)
                .slice(0, 3)
                .map((guide) => (
                  <Link
                    href={`/guides/${guide.slug}`}
                    key={guide.slug}
                    className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-emerald-300"
                  >
                    <p className="text-xs font-semibold text-slate-500">{guide.category}</p>
                    <h3 className="mt-2 text-xl font-extrabold leading-7 text-[#102a43]">
                      {guide.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {guide.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#087f5b]">
                      Read guide{" "}
                      <ArrowRight
                        size={15}
                        className="transition motion-safe:group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                ))}
            </div>
          </div>
        </section>

      </main>
      <SiteFooter />
    </>
  );
}
