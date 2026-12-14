import { FREE_CHAR_LIMIT, FULL_CHAR_LIMIT, PRICE_USD } from "./types";

export type PlanId = "free" | "unlock";

export type PlanFeatureKey =
  | "length"
  | "markers"
  | "flags"
  | "associations"
  | "questions"
  | "exports"
  | "bestFor";

export const PLAN_FEATURE_LABELS: Record<PlanFeatureKey, string> = {
  length: "Lab text length",
  markers: "Marker-by-marker decode",
  flags: "Out-of-range flags",
  associations: "Possible associations",
  questions: "Questions for your doctor",
  exports: "PDF & CSV download",
  bestFor: "Best for",
};

export type PlanDef = {
  id: PlanId;
  name: string;
  shortName: string;
  priceLabel: string;
  priceNote: string;
  blurb: string;
  cta: string;
  highlighted?: boolean;
  features: Record<PlanFeatureKey, string>;
};

export const PLANS: PlanDef[] = [
  {
    id: "free",
    name: "Preview",
    shortName: "Free",
    priceLabel: "$0",
    priceNote: "No card required",
    blurb: "Try ExplainMyLabs on a short panel excerpt before you pay.",
    cta: "Start free preview",
    features: {
      length: `Up to ${FREE_CHAR_LIMIT.toLocaleString()} characters`,
      markers: "Limited",
      flags: "Limited",
      associations: "Limited",
      questions: "Limited",
      exports: "Not included",
      bestFor: "Sampling the tool",
    },
  },
  {
    id: "unlock",
    name: "Full unlock",
    shortName: "Paid",
    priceLabel: `$${PRICE_USD}`,
    priceNote: "One browser session",
    blurb: "Full educational review of the panel you pasted — no account needed.",
    cta: `Unlock for $${PRICE_USD}`,
    highlighted: true,
    features: {
      length: `Up to ${FULL_CHAR_LIMIT.toLocaleString()} characters`,
      markers: "Full panel decode",
      flags: "Full list",
      associations: "Educational only",
      questions: "Full list",
      exports: "PDF + CSV",
      bestFor: "One full blood panel",
    },
  },
];

export const COMPARISON_ROWS: PlanFeatureKey[] = [
  "length",
  "markers",
  "flags",
  "associations",
  "questions",
  "exports",
  "bestFor",
];
