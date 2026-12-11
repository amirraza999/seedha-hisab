/**
 * Plain-language calculator search. People type what they want in English,
 * Roman Urdu or Urdu ("bijli ka bill", "tankhwah tax", "plot kitne feet"),
 * so every tool carries the words its users actually say.
 */

export const toolKeywords: Record<string, string[]> = {
  "salary-tax-calculator-pakistan": ["salary", "tax", "tankhwah", "tankhwa", "tankha", "naukri", "job", "fbr", "slab", "payslip", "تنخواہ", "ٹیکس"],
  "net-salary-calculator-pakistan": ["net salary", "take home", "in hand", "haath", "hath mein", "tankhwah", "tankhwa", "salary", "kitni milegi", "خالص"],
  "freelancer-tax-calculator-pakistan": ["freelancer", "freelance", "fiverr", "upwork", "remote", "export", "pseb", "dollar", "it export", "فری لانسر"],
  "filer-vs-non-filer-calculator": ["filer", "non filer", "nonfiler", "atl", "property tax", "plot tax", "236k", "236c", "ghar khareedna", "فائلر"],
  "cod-profit-calculator": ["cod", "cash on delivery", "courier", "return", "rto", "online business", "ecommerce", "e-commerce", "shopify", "munafa", "profit", "parcel", "منافع"],
  "daraz-profit-calculator": ["daraz", "commission", "seller", "fbm", "fbd", "online selling", "munafa", "profit", "دراز"],
  "profit-margin-calculator": ["margin", "markup", "profit", "munafa", "selling price", "cost price", "qeemat", "rate", "مارجن"],
  "marla-to-square-feet-calculator": ["marla", "kanal", "plot", "zameen", "land", "square feet", "sq ft", "sqft", "gaz", "yard", "acre", "kitne feet", "مرلہ", "کنال"],
  "electricity-bill-calculator-pakistan": ["bijli", "bijli ka bill", "bill", "electricity", "light bill", "units", "unit", "wapda", "lesco", "k-electric", "ke", "mepco", "fesco", "iesco", "gepco", "pesco", "hesco", "nepra", "بجلی"],
  "zakat-calculator-pakistan": ["zakat", "zakaat", "nisab", "gold", "sona", "chandi", "silver", "ramzan", "زکوٰۃ"],
  "discount-calculator": ["discount", "sale", "off", "percent off", "chhoot", "chhut", "ڈسکاؤنٹ"],
  "sip-calculator": ["sip", "mutual fund", "investment", "invest", "saving", "bachat", "monthly investment", "returns", "ایس آئی پی"],
};

// Filler words that say nothing about which calculator someone needs.
const STOP = new Set(["ka", "ki", "ke", "ko", "kaise", "kese", "kitna", "kitni", "kitne", "mera", "meri", "mere", "how", "to", "calculate", "calculator", "pakistan", "in", "of", "the", "my", "a", "for", "karein", "karo", "kya", "hai", "nikalna", "nikalain", "check"]);

type Searchable = { slug: string; name: string; description: string; category: string; urdu: string };

export function searchTools<T extends Searchable>(list: readonly T[], query: string, limit = 5): T[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  const tokens = q.split(/[\s,.?!/]+/).filter((t) => t && !STOP.has(t));
  if (!tokens.length) return [];
  const scored = list.map((tool) => {
    const words = toolKeywords[tool.slug] ?? [];
    const hay = `${tool.name} ${tool.description} ${tool.category} ${tool.urdu} ${words.join(" ")}`.toLowerCase();
    let score = 0;
    // A whole multi-word keyword match ("bijli ka bill", "take home") counts most.
    for (const w of words) if (w.includes(" ") && q.includes(w)) score += 4;
    for (const t of tokens) {
      if (words.includes(t)) score += 3;
      else if (hay.includes(t)) score += 1;
    }
    return { tool, score };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.tool);
}
