import {
  factsConfidence,
  overallFromFacts,
  parseLabFacts,
  type LabFact,
} from "./lab-facts";
import type { AnalysisResult, FlagItem, MarkerFinding, VerifiedFact } from "./types";

function factToVerified(fact: LabFact): VerifiedFact {
  return {
    name: fact.name,
    valueLabel: fact.valueLabel,
    unit: fact.unit,
    rangeLabel: fact.rangeLabel,
    status: fact.status,
    source: fact.source,
    valueNum: fact.value,
    low: fact.low,
    high: fact.high,
  };
}

function factToMarker(fact: LabFact): MarkerFinding {
  if (fact.status === "in_range" && fact.rangeLabel) {
    return {
      name: fact.name,
      value: `${fact.valueLabel} (within ${fact.rangeLabel})`,
      unit: fact.unit,
      status: "in_range",
      note: `${fact.name} appears inside the reference interval printed on this report. Compared by number vs printed range only — not a clinical clearance.`,
    };
  }
  if (fact.status === "high" && fact.rangeLabel) {
    return {
      name: fact.name,
      value: `${fact.valueLabel} (above ${fact.rangeLabel})`,
      unit: fact.unit,
      status: "high",
      note: `${fact.name} sits above the printed reference interval. Flag for clinician discussion — not a diagnosis.`,
    };
  }
  if (fact.status === "low" && fact.rangeLabel) {
    return {
      name: fact.name,
      value: `${fact.valueLabel} (below ${fact.rangeLabel})`,
      unit: fact.unit,
      status: "low",
      note: `${fact.name} sits below the printed reference interval. Discuss with a clinician before changing anything.`,
    };
  }
  return {
    name: fact.name,
    value: fact.valueLabel,
    unit: fact.unit,
    status: "unknown",
    note: `Found ${fact.name}, but could not confidently read a reference interval next to it.`,
  };
}

/** Deterministic educational review from printed ranges. Used for free preview / fallback. */
export function buildDemoAnalysis(text: string, truncated: boolean): AnalysisResult {
  const facts = parseLabFacts(text);
  const markers = facts.map(factToMarker);
  const flags: FlagItem[] = [];
  const overall = overallFromFacts(facts);
  const confidence = factsConfidence(facts);

  for (const fact of facts) {
    if (fact.status === "high") {
      flags.push({
        title: `${fact.name} above printed range`,
        why: "Reference intervals are lab-specific. Ask your clinician how this fits your history.",
        severity: "watch",
      });
    } else if (fact.status === "low") {
      flags.push({
        title: `${fact.name} below printed range`,
        why: "Low values have many explanations. Only a licensed clinician should interpret your case.",
        severity: "watch",
      });
    }
  }

  if (markers.length === 0) {
    markers.push({
      name: "Panel text detected",
      value: "could not parse",
      status: "unknown",
      note: "Could not confidently map marker/value/range rows. Enter markers in the unlocked form, or ensure the PDF has selectable text.",
    });
  }

  if (flags.length === 0) {
    flags.push({
      title:
        confidence === "low"
          ? "Low parse confidence"
          : "No out-of-range flags from printed intervals",
      why:
        confidence === "low"
          ? "We could not reliably read enough value+range pairs. Please verify numbers yourself before relying on this summary."
          : "Compared detected values to the reference ranges printed on the report. Always confirm against the original PDF with your clinician.",
      severity: confidence === "low" ? "attention" : "info",
    });
  }

  return {
    summary:
      overall === "mostly_in_range"
        ? "Number check: markers we could read look inside the printed reference ranges on this report. Educational only — not a medical clearance."
        : overall === "needs_attention"
          ? "Number check: several values appear outside the printed reference ranges. Discuss with a clinician — not a diagnosis."
          : overall === "unclear"
            ? "Number check: we could not confidently read enough marker/value/range pairs. Please verify the PDF or enter markers manually."
            : "Number check: a mixed picture vs the printed ranges we could read. Educational guide only.",
    overall,
    goodNews: [
      "When we can read a value and its printed range, status comes from that comparison — not from guessing keywords.",
      "Please confirm the verified numbers below match your original report.",
      "Nothing here replaces a licensed clinician.",
    ],
    markers: markers.slice(0, truncated ? 4 : 12),
    flags: flags.slice(0, truncated ? 2 : 8),
    possibleAssociations: [
      "In-range vs printed cutoffs only means the number sits between the lab’s printed low and high — clinicians still use symptoms and history.",
      "Out-of-range flags are a reason to ask your clinician questions, not to self-diagnose.",
      "Pregnancy trimesters, age, sex, and assay method can change thyroid and other ranges.",
      "If any verified number looks wrong, ignore this review and trust your original PDF + doctor.",
    ].slice(0, truncated ? 2 : 4),
    questionsForDoctor: [
      "Do these numbers match what you see on the official report?",
      "Which values matter most for my age, sex, and history?",
      "Should any tests be repeated?",
      "Do my medications or supplements affect these markers?",
      "Is any follow-up urgent?",
    ].slice(0, truncated ? 2 : 5),
    verifiedFacts: facts.map(factToVerified),
    confidence,
    truncated,
    mode: "deterministic",
  };
}

export function mergeAiWithFacts(
  ai: Omit<AnalysisResult, "truncated" | "mode" | "verifiedFacts" | "confidence">,
  facts: LabFact[],
  truncated: boolean,
): AnalysisResult {
  const byName = new Map(facts.map((f) => [f.name.toLowerCase(), f]));

  const markers: MarkerFinding[] = ai.markers.map((m) => {
    const fact = byName.get(m.name.toLowerCase());
    if (!fact || fact.source !== "parsed_range") return m;
    // Never let the model override a clear numeric comparison
    return {
      ...m,
      status: fact.status,
      value:
        fact.status === "in_range"
          ? `${fact.valueLabel} (within ${fact.rangeLabel})`
          : fact.status === "high"
            ? `${fact.valueLabel} (above ${fact.rangeLabel})`
            : fact.status === "low"
              ? `${fact.valueLabel} (below ${fact.rangeLabel})`
              : fact.valueLabel,
      unit: m.unit || fact.unit,
      note: `${m.note} [Status locked to printed-range math: ${fact.valueLabel} vs ${fact.rangeLabel}.]`,
    };
  });

  // Ensure every parsed fact appears
  for (const fact of facts) {
    if (!markers.some((m) => m.name.toLowerCase() === fact.name.toLowerCase())) {
      markers.unshift(factToMarker(fact));
    }
  }

  const overall =
    facts.some((f) => f.source === "parsed_range") ? overallFromFacts(facts) : ai.overall;

  return {
    ...ai,
    markers: markers.slice(0, 12),
    overall,
    verifiedFacts: facts.map(factToVerified),
    confidence: factsConfidence(facts),
    truncated,
    mode: "live",
  };
}
