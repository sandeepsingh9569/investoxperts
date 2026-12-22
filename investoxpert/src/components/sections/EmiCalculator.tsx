"use client";

import { useMemo, useState } from "react";
import { Calculator, IndianRupee } from "lucide-react";
import { calculateEMI, formatINR } from "@/lib/formatters";

interface EmiCalculatorProps {
  onOpenConsultation: () => void;
}

export function EmiCalculator({ onOpenConsultation }: EmiCalculatorProps) {
  const [loanCrore, setLoanCrore] = useState(1.2);
  const [rate, setRate] = useState(8.65);
  const [tenure, setTenure] = useState(20);

  const principal = loanCrore * 10_000_000;

  const { emi, totalInterest, totalPayment } = useMemo(
    () => calculateEMI(principal, rate, tenure),
    [principal, rate, tenure]
  );

  const principalPct = totalPayment > 0 ? Math.round((principal / totalPayment) * 100) : 50;
  const interestPct = 100 - principalPct;

  return (
    <section id="emi-calculator" className="section-pad bg-navy-950 text-white scroll-mt-20">
      <div className="container-ix">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-gold-400">
              <Calculator className="h-3.5 w-3.5" />
              Interactive Planner
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Plan Your Home Loan &amp; Monthly Cash Flow
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Estimate monthly EMIs instantly before shortlisting properties. Our banking desk
              helps secure competitive rates from SBI, HDFC, ICICI, and Axis Bank.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-slate-300">
              <p className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-brand-500" />
                Up to 80–85% LTV financing on RERA-approved projects
              </p>
              <p className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-gold-400" />
                Dedicated NRI &amp; self-employed underwriting assistance
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenConsultation}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              <IndianRupee className="h-4 w-4" />
              Get Pre-Approved Rates
            </button>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white p-6 text-navy-900 shadow-2xl sm:p-8 lg:col-span-7">
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="loan-range" className="font-semibold text-navy-900">
                    Loan Amount
                  </label>
                  <span className="rounded-lg bg-brand-50 px-3 py-1 font-display font-bold text-brand-600">
                    ₹{loanCrore.toFixed(2)} Cr
                  </span>
                </div>
                <input
                  id="loan-range"
                  type="range"
                  min={0.25}
                  max={8}
                  step={0.05}
                  value={loanCrore}
                  onChange={(e) => setLoanCrore(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-surface-border accent-brand-500"
                />
                <div className="mt-1 flex justify-between text-[11px] text-slate-500">
                  <span>₹25 Lac</span>
                  <span>₹8 Cr</span>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="rate-range" className="font-semibold text-navy-900">
                      Interest Rate (p.a.)
                    </label>
                    <span className="rounded-lg bg-surface-muted px-2.5 py-1 font-bold text-navy-900">
                      {rate.toFixed(2)}%
                    </span>
                  </div>
                  <input
                    id="rate-range"
                    type="range"
                    min={7}
                    max={12}
                    step={0.05}
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-surface-border accent-brand-500"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="tenure-range" className="font-semibold text-navy-900">
                      Loan Tenure
                    </label>
                    <span className="rounded-lg bg-surface-muted px-2.5 py-1 font-bold text-navy-900">
                      {tenure} Years
                    </span>
                  </div>
                  <input
                    id="tenure-range"
                    type="range"
                    min={5}
                    max={30}
                    step={1}
                    value={tenure}
                    onChange={(e) => setTenure(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-surface-border accent-brand-500"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-surface-border bg-surface-muted p-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Estimated Monthly EMI
                  </p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
                    {formatINR(emi)}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs sm:text-right">
                  <div>
                    <p className="text-slate-500">Total Interest</p>
                    <p className="mt-0.5 text-sm font-bold text-gold-600">
                      {formatINR(totalInterest)}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Total Payable</p>
                    <p className="mt-0.5 text-sm font-bold text-navy-900">
                      {formatINR(totalPayment)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex h-3 w-full overflow-hidden rounded-full bg-surface-border">
                  <div
                    className="bg-brand-500 transition-all duration-300"
                    style={{ width: `${principalPct}%` }}
                  />
                  <div
                    className="bg-gold-400 transition-all duration-300"
                    style={{ width: `${interestPct}%` }}
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-xs font-medium text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-brand-500" />
                    Principal ({principalPct}%)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-gold-400" />
                    Interest ({interestPct}%)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
