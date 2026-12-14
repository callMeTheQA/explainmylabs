import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";
import { PRICE_USD, SUPPORT_EMAIL } from "@/lib/types";

export const metadata: Metadata = {
  title: "Terms & Medical Disclaimer",
  description:
    "Terms of use and medical disclaimer for ExplainMyLabs. Educational AI only — not a diagnosis, treatment, or substitute for a licensed clinician.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <LegalShell title="Terms & Medical Disclaimer">
      <p>
        ExplainMyLabs provides an educational, AI-generated explanation of lab / blood-panel text that
        you paste or upload. It is a consumer information tool only.
      </p>
      <h2 className="font-display text-2xl leading-snug text-ink">Not medical advice</h2>
      <p>
        ExplainMyLabs is <strong>not</strong> a medical device, not a diagnostic service, not a
        laboratory, and not a substitute for a licensed physician, nurse practitioner, pathologist,
        or other clinician. Output may be incomplete, outdated, or wrong. Do not start, stop, or
        change medication, supplements, or treatment based on ExplainMyLabs.
      </p>
      <p>
        If you think you may be having a medical emergency, call local emergency services
        immediately. Do not wait for an AI summary.
      </p>
      <h2 className="font-display text-2xl leading-snug text-ink">What you get</h2>
      <p>
        Free preview on a short excerpt. Paid unlock (${PRICE_USD} USD, one browser session) may
        include longer input, fuller educational flags, clinician questions, and export files.
        Closing the browser tab ends the unlock.
      </p>
      <h2 className="font-display text-2xl leading-snug text-ink">Accuracy limits</h2>
      <p>
        We do not guarantee that every review is complete or correct. Where we can read a numeric
        value and a printed reference interval, in/out-of-range status is computed from that
        comparison and shown for you to verify. AI narrative text can still miss context, misread
        messy PDFs, or omit markers. If verified numbers do not match your official report, disregard
        the review. Refunds for unlock purchases follow Polar’s policies and applicable law.
      </p>
      <h2 className="font-display text-2xl leading-snug text-ink">Your responsibility</h2>
      <p>
        You are responsible for verifying every result against your official lab report and for
        discussing concerns with a qualified clinician. Reference ranges vary by laboratory, age,
        sex, fasting state, and clinical context.
      </p>
      <h2 className="font-display text-2xl leading-snug text-ink">Payments</h2>
      <p>
        Checkout is processed by Polar (Merchant of Record). Card payments are available in
        countries Polar supports. Refunds follow Polar’s policies and applicable law.
      </p>
      <h2 className="font-display text-2xl leading-snug text-ink">Contact</h2>
      <p>
        Questions:{" "}
        <a className="soft-link" href={`mailto:${SUPPORT_EMAIL}`}>
          {SUPPORT_EMAIL}
        </a>
        .
      </p>
      <p className="text-xs">Last updated: December 2026. This page is not legal advice.</p>
    </LegalShell>
  );
}
