import { PRICE_USD } from "./types";

export type FaqItem = { q: string; a: string };

export function getFaqs(): FaqItem[] {
  return [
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
}
