"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";
import { tools } from "@/lib/tools";
import { searchTools } from "@/lib/tool-search";

export function HomeSearch() {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const results = useMemo(() => searchTools(tools, query), [query]);

  return (
    <form
      id="find-tool"
      role="search"
      className="relative mt-6 max-w-xl text-left"
      onSubmit={(e) => {
        e.preventDefault();
        // Enter opens the best match, so nobody has to aim at a small result row.
        if (results[0]) router.push(`/tools/${results[0].slug}`);
      }}
    >
      <Search className="pointer-events-none absolute left-5 top-4 text-slate-500" aria-hidden="true" size={22} />
      <label htmlFor="tool-search" className="sr-only">Search calculators</label>
      <input
        id="tool-search"
        type="search"
        enterKeyHint="go"
        autoComplete="off"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Try: bijli ka bill, tankhwah tax, 5 marla"
        className="h-14 w-full rounded-2xl border border-slate-200 bg-white pl-14 pr-5 text-base shadow-[0_12px_32px_rgba(15,42,67,.08)] outline-none transition placeholder:text-slate-500 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
      />
      {query.trim() && (
        <div className="absolute top-[62px] z-20 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl">
          {results.length ? (
            results.map((tool, i) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className={`flex min-h-12 items-center justify-between rounded-xl px-4 py-3 hover:bg-emerald-50 ${i === 0 ? "bg-emerald-50/60" : ""}`}
              >
                <span>
                  <strong className="block text-sm text-[#102a43]">{tool.name}</strong>
                  <small className="text-slate-500">{tool.description}</small>
                </span>
                <ArrowRight size={17} className="shrink-0 text-emerald-700" aria-hidden="true" />
              </Link>
            ))
          ) : (
            <p className="p-4 text-sm text-slate-600">
              No calculator matched. Try words like salary, bijli, marla, zakat or Daraz.
            </p>
          )}
        </div>
      )}
    </form>
  );
}
