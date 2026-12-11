"use client";

import { useState } from "react";
import Link from "next/link";
import { salaryTax } from "@/lib/calculations";
import { inLakhCrore } from "@/lib/format";

const rs = (n: number) =>
  `Rs ${Math.round(Number.isFinite(n) ? n : 0).toLocaleString("en-PK")}`;

/**
 * A working salary-tax slip for the homepage hero: the product itself,
 * not a picture of it. Uses the same tested formula as the full calculator.
 */
export function HeroSalarySlip() {
  const [salary, setSalary] = useState("150000");
  const monthly = Math.max(0, Number(salary.replace(/[^0-9.]/g, "")) || 0);
  const r = salaryTax(monthly * 12);

  return (
    <div className="w-full rounded-2xl border border-slate-300 bg-white text-left shadow-[0_2px_0_#cbd5e1]">
      <div className="flex items-baseline justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
        <p className="whitespace-nowrap font-bold text-[#102a43]">Salary tax 2026–27</p>
        <p className="whitespace-nowrap font-urdu text-sm text-slate-500" dir="rtl" lang="ur">
          تنخواہ کا حساب
        </p>
      </div>
      <div className="px-5 pt-4">
        <label htmlFor="hero-salary" className="text-sm font-semibold text-slate-700">
          Your gross monthly salary
        </label>
        <div className="relative mt-1.5">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-slate-500">
            Rs
          </span>
          <input
            id="hero-salary"
            inputMode="numeric"
            maxLength={15}
            enterKeyHint="done"
            value={salary}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => setSalary(e.target.value)}
            className="h-14 w-full rounded-xl border border-slate-300 bg-[#f8fafc] pl-12 pr-4 text-2xl font-bold text-[#102a43] outline-none focus:border-[#087f5b] focus:bg-white"
          />
        </div>
        {inLakhCrore(monthly) && (
          <p className="mt-1.5 text-sm font-semibold text-[#087f5b]">= Rs {inLakhCrore(monthly)} a month</p>
        )}
      </div>
      <dl className="mt-4 divide-y divide-dashed divide-slate-300 px-5" aria-live="polite">
        <div className="flex justify-between gap-4 py-2.5">
          <dt className="shrink-0 text-slate-600">Tax every month</dt>
          <dd className="min-w-0 text-right font-bold text-[#102a43] [overflow-wrap:anywhere]">{rs(r.monthlyTax)}</dd>
        </div>
        <div className="flex justify-between gap-4 py-2.5">
          <dt className="shrink-0 text-slate-600">Tax for the year</dt>
          <dd className="min-w-0 text-right font-bold text-[#102a43] [overflow-wrap:anywhere]">{rs(r.annualTax)}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-3">
          <dt className="shrink-0 font-semibold text-[#102a43]">Take-home each month</dt>
          <dd className="min-w-0 text-right text-xl font-extrabold [overflow-wrap:anywhere] text-[#087f5b] sm:text-2xl">{rs(r.monthlyTakeHome)}</dd>
        </div>
      </dl>
      <div className="flex items-center justify-between gap-3 rounded-b-2xl border-t border-slate-200 bg-[#f8fafc] px-5 py-3 text-sm">
        <span className="text-slate-600">
          Tax takes {r.effectiveRate.toFixed(1)}% of your salary
        </span>
        <Link
          href="/tools/salary-tax-calculator-pakistan"
          className="-my-2 shrink-0 py-2 font-bold text-[#087f5b] underline decoration-[#087f5b]/30 underline-offset-4 hover:decoration-[#087f5b]"
        >
          Full breakdown
        </Link>
      </div>
    </div>
  );
}
