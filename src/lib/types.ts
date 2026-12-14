export type MarkerStatus = "in_range" | "high" | "low" | "unknown";

export type MarkerFinding = {
  name: string;
  value: string;
  unit?: string;
  status: MarkerStatus;
  note: string;
};

export type FlagItem = {
  title: string;
  why: string;
  severity: "info" | "watch" | "attention";
};

export type VerifiedFact = {
  name: string;
  valueLabel: string;
  unit?: string;
  rangeLabel?: string;
  status: MarkerStatus;
  source: "parsed_range" | "value_only";
  /** Numeric fields for range-bar visualization */
  valueNum?: number;
  low?: number;
  high?: number;
};

export type AnalysisResult = {
  summary: string;
  overall: "mostly_in_range" | "mixed" | "needs_attention" | "unclear";
  goodNews: string[];
  markers: MarkerFinding[];
  flags: FlagItem[];
  possibleAssociations: string[];
  questionsForDoctor: string[];
  /** Numbers we extracted for the user to double-check against their PDF */
  verifiedFacts: VerifiedFact[];
  confidence: "high" | "medium" | "low";
  truncated: boolean;
  mode: "live" | "deterministic" | "demo";
};

export const FREE_CHAR_LIMIT = 300;
export const FULL_CHAR_LIMIT = 20000;
/** One browser-session unlock */
export const PRICE_USD = "6.99";
export const UNLOCK_STORAGE_KEY = "explainmylabs-unlock";
export const SUPPORT_EMAIL =
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@explainmyblood.com";

export const DISCLAIMER_SHORT =
  "Educational AI review only — not a medical diagnosis, not a lab report, and not a substitute for a licensed clinician.";
