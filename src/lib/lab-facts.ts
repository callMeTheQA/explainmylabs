import type { MarkerStatus } from "./types";

export type LabFact = {
  name: string;
  value: number;
  valueLabel: string;
  unit?: string;
  low?: number;
  high?: number;
  rangeLabel?: string;
  status: MarkerStatus;
  source: "parsed_range" | "value_only";
};

function toNum(raw: string | undefined): number | undefined {
  if (!raw) return undefined;
  const n = Number(raw.replace(",", "."));
  return Number.isFinite(n) ? n : undefined;
}

function statusFor(value: number, low?: number, high?: number): MarkerStatus {
  if (low === undefined && high === undefined) return "unknown";
  if (low !== undefined && high !== undefined) {
    if (value < low) return "low";
    if (value > high) return "high";
    return "in_range";
  }
  if (high !== undefined) return value > high ? "high" : "in_range";
  if (low !== undefined) return value < low ? "low" : "in_range";
  return "unknown";
}

function rangeLabel(low?: number, high?: number, unit?: string): string | undefined {
  const u = unit ? ` ${unit}` : "";
  if (low !== undefined && high !== undefined) return `${low}–${high}${u}`;
  if (high !== undefined) return `<${high}${u}`;
  if (low !== undefined) return `>${low}${u}`;
  return undefined;
}

/** Groups after the analyte name: value, optional unit, then either low–high or open bound. */
const AFTER_NAME =
  String.raw`[^0-9]{0,40}?(\d+[.,]?\d*)\s*(mg\/dL|mmol\/L|g\/dL|g\/L|ng\/dL|U\/L|ng\/mL|µg\/L|ug\/L|pg\/mL|nmol\/L|x10\^3\/uL|x10\^6\/uL|%|µIU\/mL|uIU\/mL|ulU\/mL|mIU\/L|mU\/L)?[^0-9<≤>≥]{0,40}?(?:(\d+[.,]?\d*)\s*[-–—]\s*(\d+[.,]?\d*)|[<≤]\s*(\d+[.,]?\d*)|[>≥]\s*(\d+[.,]?\d*))`;

type Pattern = {
  name: string;
  re: RegExp;
  shape: "name-first" | "value-first";
};

const PATTERNS: Pattern[] = [
  {
    name: "TSH",
    shape: "value-first",
    // Medigroup-style: value + unit + range appear before the TSH label
    re: /(\d+[.,]\d+)\s*(uIU\/mL|ulU\/mL|µIU\/mL|mIU\/L|mU\/L)\s*(\d+[.,]\d+)\s*[-–—]\s*(\d+[.,]\d+)[\s\S]{0,220}?\bTSH\b/i,
  },
  {
    name: "TSH",
    shape: "name-first",
    re: new RegExp(String.raw`\bTSH\b` + AFTER_NAME, "i"),
  },
  {
    name: "Free T4",
    shape: "name-first",
    re: new RegExp(String.raw`\b(?:Free\s*T4|FT4)\b` + AFTER_NAME, "i"),
  },
  {
    name: "Glucose",
    shape: "name-first",
    re: new RegExp(String.raw`\b(?:Glucose|Glukoza|GLU)\b` + AFTER_NAME, "i"),
  },
  {
    name: "Hemoglobin",
    shape: "name-first",
    re: new RegExp(String.raw`\b(?:Hemoglobin|Hemoglobin[ae]|Hgb|Hb)\b` + AFTER_NAME, "i"),
  },
  {
    name: "Hematocrit",
    shape: "name-first",
    re: new RegExp(String.raw`\b(?:Hematocrit|Hct)\b` + AFTER_NAME, "i"),
  },
  {
    name: "WBC",
    shape: "name-first",
    re: new RegExp(String.raw`\b(?:WBC|White Blood Cells?)\b` + AFTER_NAME, "i"),
  },
  {
    name: "RBC",
    shape: "name-first",
    re: new RegExp(String.raw`\b(?:RBC|Red Blood Cells?)\b` + AFTER_NAME, "i"),
  },
  {
    name: "Platelets",
    shape: "name-first",
    re: new RegExp(String.raw`\b(?:Platelets|PLT)\b` + AFTER_NAME, "i"),
  },
  {
    name: "LDL",
    shape: "name-first",
    re: new RegExp(String.raw`\bLDL\b` + AFTER_NAME, "i"),
  },
  {
    name: "HDL",
    shape: "name-first",
    re: new RegExp(String.raw`\bHDL\b` + AFTER_NAME, "i"),
  },
  {
    name: "Triglycerides",
    shape: "name-first",
    re: new RegExp(String.raw`\b(?:Triglycerides|Trigliceridi|TG)\b` + AFTER_NAME, "i"),
  },
  {
    name: "Total Cholesterol",
    shape: "name-first",
    re: new RegExp(String.raw`\b(?:Total Cholesterol|Holesterol|Cholesterol)\b` + AFTER_NAME, "i"),
  },
  {
    name: "Creatinine",
    shape: "name-first",
    re: new RegExp(String.raw`\b(?:Creatinine|Kreatinin)\b` + AFTER_NAME, "i"),
  },
  {
    name: "ALT",
    shape: "name-first",
    re: new RegExp(String.raw`\b(?:ALT|SGPT)\b` + AFTER_NAME, "i"),
  },
  {
    name: "AST",
    shape: "name-first",
    re: new RegExp(String.raw`\b(?:AST|SGOT)\b` + AFTER_NAME, "i"),
  },
  {
    name: "Ferritin",
    shape: "name-first",
    re: new RegExp(String.raw`\bFerritin\b` + AFTER_NAME, "i"),
  },
  {
    name: "Vitamin D (25-OH)",
    shape: "name-first",
    re: new RegExp(String.raw`\b(?:Vitamin\s*D|25-?OH|25\s*OH)\b` + AFTER_NAME, "i"),
  },
  {
    name: "Vitamin B12",
    shape: "name-first",
    re: new RegExp(String.raw`\b(?:Vitamin\s*B12|B12|Cobalamin)\b` + AFTER_NAME, "i"),
  },
];

function fromNameFirst(name: string, match: RegExpMatchArray): LabFact | null {
  // Groups: 1=value, 2=unit?, 3=low, 4=high, 5=upper-only, 6=lower-only
  const value = toNum(match[1]);
  if (value === undefined) return null;
  const unit = match[2] || undefined;
  const low = toNum(match[3]) ?? toNum(match[6]);
  const high = toNum(match[4]) ?? toNum(match[5]);
  const status = statusFor(value, low, high);
  return {
    name,
    value,
    valueLabel: String(value),
    unit,
    low,
    high,
    rangeLabel: rangeLabel(low, high, unit),
    status,
    source: low !== undefined || high !== undefined ? "parsed_range" : "value_only",
  };
}

function fromValueFirst(name: string, match: RegExpMatchArray): LabFact | null {
  const value = toNum(match[1]);
  const unit = match[2] || undefined;
  const low = toNum(match[3]);
  const high = toNum(match[4]);
  if (value === undefined) return null;
  const status = statusFor(value, low, high);
  return {
    name,
    value,
    valueLabel: String(value),
    unit,
    low,
    high,
    rangeLabel: rangeLabel(low, high, unit),
    status,
    source: low !== undefined || high !== undefined ? "parsed_range" : "value_only",
  };
}

/** Deterministic extraction: compare numbers to printed ranges only. No keyword guessing. */
export function parseLabFacts(text: string): LabFact[] {
  const compact = text.replace(/\s+/g, " ");
  const found: LabFact[] = [];

  for (const pattern of PATTERNS) {
    if (found.some((f) => f.name === pattern.name)) continue;
    const match = compact.match(pattern.re);
    if (!match) continue;
    const fact =
      pattern.shape === "value-first"
        ? fromValueFirst(pattern.name, match)
        : fromNameFirst(pattern.name, match);
    if (fact) found.push(fact);
  }

  return found;
}

export function overallFromFacts(
  facts: LabFact[],
): "mostly_in_range" | "mixed" | "needs_attention" | "unclear" {
  if (facts.length === 0) return "unclear";
  const comparable = facts.filter((f) => f.source === "parsed_range");
  if (comparable.length === 0) return "unclear";
  const out = comparable.filter((f) => f.status === "high" || f.status === "low").length;
  if (out === 0) return "mostly_in_range";
  if (out >= 3) return "needs_attention";
  return "mixed";
}

export function factsConfidence(facts: LabFact[]): "high" | "medium" | "low" {
  const comparable = facts.filter((f) => f.source === "parsed_range").length;
  if (comparable >= 3) return "high";
  if (comparable >= 1) return "medium";
  return "low";
}
