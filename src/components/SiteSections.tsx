import Link from "next/link";
import { PRICE_USD, SUPPORT_EMAIL } from "@/lib/types";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-5 sm:py-20">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.05fr]">
        <div className="overflow-hidden rounded-[1.5rem] border border-[var(--line)] shadow-[var(--shadow)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/about-hands.jpg"
            alt="Hands holding a printed lab panel in calm daylight"
            className="h-64 w-full object-cover sm:h-80"
          />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Why ExplainMyLabs</p>
          <h2 className="font-display mt-2 text-3xl leading-snug text-ink sm:text-4xl sm:leading-[1.2]">
            Lab PDFs are dense. Anxiety fills the gaps.
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-ink-soft sm:text-base">
            <p>
              Most people leave the portal with HIGH / LOW flags and no calm explanation until the
              next appointment. ExplainMyLabs turns those lines into a short educational brief: what
              looks typical, what sits outside printed ranges, and what questions to bring your
              clinician.
            </p>
            <p>
              It is deliberately not a diagnosis engine. Output is framed as information to discuss
              with a licensed professional wherever you get care.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HelperTips() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-8 sm:px-5">
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            title: "Paste the numbers",
            body: "Upload a PDF or paste marker + value + range. Text-based PDFs work best.",
            image: "/images/hero-desk.jpg",
          },
          {
            title: "Expect education, not orders",
            body: "We explain patterns people often discuss with doctors. We never prescribe.",
            image: "/images/news-research.jpg",
          },
          {
            title: "Pay once per session",
            body: `$${PRICE_USD} unlocks this browser tab. Close the tab, unlock ends. No account.`,
            image: "/images/news-metabolic.jpg",
          },
        ].map((tip) => (
          <article
            key={tip.title}
            className="panel-surface panel-interactive overflow-hidden rounded-2xl transition hover:-translate-y-0.5"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={tip.image} alt="" className="h-28 w-full object-cover" />
            <div className="p-4">
              <h3 className="font-display text-lg leading-snug text-ink">{tip.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{tip.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function FaqSection() {
  const faqs = [
    {
      q: "Is this medical advice?",
      a: "No. ExplainMyLabs is an AI educational tool. It does not diagnose, treat, or replace a licensed clinician. Always verify with your doctor and the original lab report.",
    },
    {
      q: "How do you keep paid reviews from being wrong?",
      a: "We can’t promise perfection. For in/out-of-range calls we first compare extracted numbers to the printed reference ranges on your report (math, not vibes). AI adds plain-English context but cannot override those locked statuses. You also see a “Verify these numbers” checklist — if anything doesn’t match your PDF, ignore the review. Still educational only.",
    },
    {
      q: "How much does one analysis cost?",
      a: `Free preview on a short excerpt. Full unlock is $${PRICE_USD} for one browser session — longer panels, fuller flags, doctor questions, and PDF/CSV export.`,
    },
    {
      q: "Do you store my blood results?",
      a: "No. Text is sent for the active review request and is not saved as a patient record. Closing the tab ends the session unlock.",
    },
    {
      q: "What if something looks urgent?",
      a: "Seek emergency care immediately. Do not use ExplainMyLabs for chest pain, severe symptoms, critical lab flags your clinic already called about, or anything that feels acute.",
    },
  ];

  return (
    <section id="faq" className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-5 sm:py-20">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">FAQ</p>
      <h2 className="font-display mt-2 text-3xl leading-snug text-ink">Straight answers</h2>
      <div className="mt-8 space-y-3">
        {faqs.map((item) => (
          <details
            key={item.q}
            className="group panel-surface rounded-2xl px-4 py-3 open:outline open:outline-2 open:outline-offset-2 open:outline-[var(--hover-outline)]"
          >
            <summary className="cursor-pointer list-none font-medium text-ink outline-none transition group-hover:text-accent">
              {item.q}
            </summary>
            <p className="mt-2 text-sm leading-6 text-ink-soft">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative z-[1] border-t border-[var(--line)] bg-[var(--surface-solid)]/70">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <p>
          © 2026 ExplainMyLabs · Educational AI only · Not a medical service
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/enter" className="nav-link">
            Enter results
          </Link>
          <a href="/#news" className="nav-link">
            News
          </a>
          <Link href="/pricing" className="nav-link">
            Pricing
          </Link>
          <Link href="/contact" className="nav-link">
            Contact
          </Link>
          <Link href="/terms" className="nav-link">
            Terms
          </Link>
          <Link href="/privacy" className="nav-link">
            Privacy
          </Link>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="nav-link">
            Support
          </a>
        </div>
      </div>
    </footer>
  );
}
