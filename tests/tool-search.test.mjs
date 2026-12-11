import test from "node:test";
import assert from "node:assert/strict";
import { searchTools, toolKeywords } from "../lib/tool-search.ts";

const list = Object.keys(toolKeywords).map((slug) => ({ slug, name: slug.replace(/-/g, " "), description: "", category: "", urdu: "" }));
const top = (q) => searchTools(list, q)[0]?.slug;

test("Roman Urdu and everyday queries find the right calculator", () => {
  assert.equal(top("bijli ka bill"), "electricity-bill-calculator-pakistan");
  assert.equal(top("lesco bill kitna aayega"), "electricity-bill-calculator-pakistan");
  assert.equal(top("tankhwah tax"), "salary-tax-calculator-pakistan");
  assert.equal(top("take home salary"), "net-salary-calculator-pakistan");
  assert.equal(top("5 marla plot kitne feet"), "marla-to-square-feet-calculator");
  assert.equal(top("daraz munafa"), "daraz-profit-calculator");
  assert.equal(top("fiverr income tax"), "freelancer-tax-calculator-pakistan");
  assert.equal(top("sona zakat"), "zakat-calculator-pakistan");
  assert.equal(top("بجلی"), "electricity-bill-calculator-pakistan");
});

test("empty or filler-only queries return nothing", () => {
  assert.deepEqual(searchTools(list, ""), []);
  assert.deepEqual(searchTools(list, "kaise calculate karein"), []);
});

import { inLakhCrore } from "../lib/format.ts";

test("amounts read out in lakh and crore", () => {
  assert.equal(inLakhCrore(500), null);
  assert.equal(inLakhCrore(25000), "25 thousand");
  assert.equal(inLakhCrore(150000), "1.5 lakh");
  assert.equal(inLakhCrore(10000000), "1 crore");
  assert.equal(inLakhCrore(25500000), "2.55 crore");
  assert.equal(inLakhCrore(Number.NaN), null);
});

import { isoDate } from "../lib/dates.ts";

test("verified dates convert to ISO for sitemap and schema", () => {
  assert.equal(isoDate("18 September 2026"), "2026-09-18");
  assert.equal(isoDate("1 July 2026"), "2026-07-01");
  assert.equal(isoDate("soon", "2026-01-01"), "2026-01-01");
});
