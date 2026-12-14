"use client";

import Link from "next/link";
import { useState } from "react";
import { COMPARISON_ROWS, PLAN_FEATURE_LABELS, PLANS } from "@/lib/pricing";
import { UnlockModal } from "./UnlockModal";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteSections";
import { PRICE_USD } from "@/lib/types";

export function PricingPageClient() {
  const [unlockOpen, setUnlockOpen] = useState(false);

  return (
    <>
      <SiteHeader onUnlock={() => setUnlockOpen(true)} />
      <main className="relative z-[1] mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-5 sm:py-14">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Pricing</p>
        <h1 className="font-display mt-2 max-w-2xl text-4xl leading-snug text-ink sm:text-5xl sm:leading-[1.15]">
          One calm review. One price.
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-ink-soft sm:text-base">
          Free preview to try the flow. Full unlock ${PRICE_USD} for this browser session — card
          checkout worldwide where Polar supports the buyer’s country.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`panel-surface panel-interactive rounded-[1.5rem] p-5 transition hover:-translate-y-1 ${
                plan.highlighted ? "outline outline-2 outline-offset-4 outline-[var(--accent)]" : ""
              }`}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {plan.shortName}
              </p>
              <h2 className="font-display mt-2 text-3xl leading-snug text-ink">{plan.name}</h2>
              <p className="mt-2 text-4xl font-semibold text-ink">{plan.priceLabel}</p>
              <p className="text-sm text-ink-soft">{plan.priceNote}</p>
              <p className="mt-4 text-sm leading-6 text-ink-soft">{plan.blurb}</p>
              {plan.id === "unlock" ? (
                <button
                  type="button"
                  className="btn-accent mt-6 px-5 text-sm"
                  onClick={() => setUnlockOpen(true)}
                >
                  {plan.cta}
                </button>
              ) : (
                <Link href="/#review" className="btn-secondary mt-6 px-5 text-sm">
                  {plan.cta}
                </Link>
              )}
            </article>
          ))}
        </div>

        <div className="mt-12 overflow-x-auto rounded-[1.5rem] border border-[var(--line)]">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-paper-deep/60 text-ink">
              <tr>
                <th className="px-4 py-3 font-medium">Feature</th>
                {PLANS.map((plan) => (
                  <th key={plan.id} className="px-4 py-3 font-medium">
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((key) => (
                <tr key={key} className="border-t border-[var(--line)]">
                  <td className="px-4 py-3 text-ink-soft">{PLAN_FEATURE_LABELS[key]}</td>
                  {PLANS.map((plan) => (
                    <td key={plan.id} className="px-4 py-3 text-ink">
                      {plan.features[key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
      <SiteFooter />
      <UnlockModal open={unlockOpen} onClose={() => setUnlockOpen(false)} />
    </>
  );
}
