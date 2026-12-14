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
import { DISCLAIMER_SHORT, PRICE_USD } from "@/lib/types";

export function HomePage() {
  const [unlockOpen, setUnlockOpen] = useState(false);

  return (
    <>
      <SiteHeader onUnlock={() => setUnlockOpen(true)} />

      <main className="relative z-[1] flex-1">
        <section className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-4 pb-12 pt-4 sm:gap-10 sm:px-5 sm:pb-16 sm:pt-6 lg:min-h-[calc(100vh-76px)] lg:grid-cols-[1.02fr_0.98fr] lg:pb-10">
          <div className="reveal max-w-xl">
            <p className="font-display text-4xl leading-[1.12] tracking-tight text-ink sm:text-6xl md:text-7xl">
              ExplainMyLabs
            </p>
            <h1 className="mt-4 max-w-lg text-xl leading-normal text-ink sm:mt-5 sm:text-3xl sm:leading-snug">
              Explain blood test &amp; lab results{" "}
              <span className="accent-underline">in plain English</span>.
            </h1>
            <p className="mt-4 max-w-md text-base leading-7 text-ink-soft sm:text-lg">
              Paste or upload your panel. Get a short AI review of what’s looking okay, what’s
              flagged, and what that might mean — plus questions for your doctor.
            </p>
            <div className="mt-7 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a href="#review" className="btn-accent px-5 text-sm">
                Review my results
              </a>
              <a href="/pricing" className="btn-secondary px-5 text-sm">
                See pricing
              </a>
              <a href="#walkthrough" className="btn-ghost px-5 text-sm">
                Watch 1‑min walkthrough
              </a>
            </div>
            <p className="mt-5 max-w-md text-xs leading-5 text-ink-soft">
              Free preview · Full unlock ${PRICE_USD} per session. We do not store your lab text.{" "}
              {DISCLAIMER_SHORT}{" "}
              <a href="/terms" className="soft-link">
                Terms & Medical Disclaimer
              </a>
              {" · "}
              <a href="#faq" className="soft-link">
                FAQ
              </a>
              .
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
              <div className="hero-float absolute -bottom-4 left-3 right-3 rounded-[1.2rem] border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[var(--shadow)] backdrop-blur-md sm:left-auto sm:right-[-0.5rem] sm:bottom-6 sm:w-[280px]">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                  Sample outcome
                </p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-ink">LDL Cholesterol</p>
                  <span className="status-pill status-high">High</span>
                </div>
                <p className="mt-2 text-xs leading-5 text-ink-soft">
                  Outside many printed ranges — discuss with your clinician, not this tool alone.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto mb-6 grid w-full max-w-6xl grid-cols-2 gap-3 px-4 sm:grid-cols-4 sm:px-5">
          {[
            { src: "/images/news-blood-tube.jpg", alt: "Blood tube in soft light" },
            { src: "/images/about-hands.jpg", alt: "Hands with a lab panel" },
            { src: "/images/news-metabolic.jpg", alt: "Everyday wellness kitchen" },
            { src: "/images/news-research.jpg", alt: "Research glassware mood" },
          ].map((shot) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              className="mood-tile h-24 w-full rounded-2xl object-cover sm:h-32"
            />
          ))}
        </div>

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
