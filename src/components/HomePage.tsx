"use client";

import { useState } from "react";
import { LabReviewer } from "@/components/LabReviewer";
import { UnlockModal } from "@/components/UnlockModal";
import { SiteHeader } from "@/components/SiteHeader";
import {
  AboutSection,
  FaqSection,
  HelperTips,
  SiteFooter,
} from "@/components/SiteSections";
import { NewsSection } from "@/components/NewsSection";
import { WalkthroughSection } from "@/components/WalkthroughSection";
import { DifferentiatorSection } from "@/components/DifferentiatorSection";
import { PRICE_USD } from "@/lib/types";

export function HomePage() {
  const [unlockOpen, setUnlockOpen] = useState(false);

  return (
    <>
      <SiteHeader onUnlock={() => setUnlockOpen(true)} />

      <main className="relative z-[1] flex-1">
        <section className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-4 pb-10 pt-4 sm:gap-10 sm:px-5 sm:pb-14 sm:pt-6 lg:min-h-[calc(100vh-76px)] lg:grid-cols-[1.02fr_0.98fr] lg:pb-10">
          <div className="reveal max-w-xl">
            <p className="font-display text-4xl leading-[1.12] tracking-tight text-ink sm:text-6xl md:text-7xl">
              ExplainMyLabs
            </p>
            <h1 className="mt-4 max-w-lg text-xl leading-normal text-ink sm:mt-5 sm:text-3xl sm:leading-snug">
              Explain blood test &amp; lab results{" "}
              <span className="accent-underline">in plain English</span>.
            </h1>
            <p className="mt-4 max-w-md text-base leading-7 text-ink-soft sm:text-lg">
              Paste or upload your panel. Get what’s looking okay, what’s flagged, and questions for
              your doctor — educational only.
            </p>
            <div className="mt-7 flex w-full flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#review" className="btn-accent px-5 text-sm">
                Review my results
              </a>
              <a href="/pricing" className="btn-ghost px-5 text-sm">
                ${PRICE_USD} unlock · details
              </a>
            </div>
            <p className="mt-5 max-w-md text-xs leading-5 text-ink-soft">
              Free preview · No account · We don’t store your lab text.{" "}
              <a href="/terms" className="soft-link">
                Not medical advice
              </a>
              {" · "}
              <a href="#walkthrough" className="soft-link">
                1‑min walkthrough
              </a>
            </p>
          </div>

          <div className="reveal-delay relative">
            <div className="hero-photo-stack relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-desk.jpg"
                alt="Lab report on a warm wooden desk with tea and soft morning light"
                className="hero-photo main-photo h-[280px] w-full rounded-[1.6rem] object-cover sm:h-[360px] lg:h-[420px]"
              />
            </div>
            <p className="mt-3 text-sm leading-6 text-ink-soft">
              Example: LDL outside a printed range gets flagged for clinician discussion — never as a
              diagnosis from this tool.
            </p>
          </div>
        </section>

        <HelperTips />
        <DifferentiatorSection />
        <WalkthroughSection />
        <LabReviewer onNeedUnlock={() => setUnlockOpen(true)} />
        <NewsSection />
        <AboutSection />
        <FaqSection />
      </main>

      <SiteFooter />
      <UnlockModal open={unlockOpen} onClose={() => setUnlockOpen(false)} />
    </>
  );
}
