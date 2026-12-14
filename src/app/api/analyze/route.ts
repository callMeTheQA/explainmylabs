import { NextResponse } from "next/server";
import OpenAI from "openai";
import { z } from "zod";
import { buildDemoAnalysis, mergeAiWithFacts } from "@/lib/demo-analysis";
import { parseLabFacts } from "@/lib/lab-facts";
import {
  FREE_CHAR_LIMIT,
  FULL_CHAR_LIMIT,
  type AnalysisResult,
} from "@/lib/types";
import { verifyUnlockToken } from "@/lib/unlock";

const bodySchema = z.object({
  text: z.string().min(40, "Paste at least a short lab excerpt."),
  unlockToken: z.string().nullish(),
  acceptedTerms: z.boolean().refine((value) => value === true, {
    message: "You must accept the medical disclaimer before analyzing.",
  }),
});

const analysisSchema = z.object({
  summary: z.string(),
  overall: z.enum(["mostly_in_range", "mixed", "needs_attention", "unclear"]),
  goodNews: z.array(z.string()).min(1).max(8),
  markers: z
    .array(
      z.object({
        name: z.string(),
        value: z.string(),
        unit: z.string().optional(),
        status: z.enum(["in_range", "high", "low", "unknown"]),
        note: z.string(),
      }),
    )
    .min(1)
    .max(16),
  flags: z
    .array(
      z.object({
        title: z.string(),
        why: z.string(),
        severity: z.enum(["info", "watch", "attention"]),
      }),
    )
    .min(1)
    .max(10),
  possibleAssociations: z.array(z.string()).min(1).max(8),
  questionsForDoctor: z.array(z.string()).min(1).max(8),
});

function deterministicResponse(text: string, truncated: boolean, unlocked: boolean) {
  const deterministic = buildDemoAnalysis(text, truncated);
  if (!unlocked) return deterministic;
  return {
    ...deterministic,
    summary: `${deterministic.summary} Note: live AI narrative is offline — this paid review is number-vs-printed-range only. Please confirm verified facts against your PDF.`,
  } satisfies AnalysisResult;
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid request." },
        { status: 400 },
      );
    }

    const unlocked = verifyUnlockToken(parsed.data.unlockToken);
    const limit = unlocked ? FULL_CHAR_LIMIT : FREE_CHAR_LIMIT;
    const truncated = parsed.data.text.length > limit;
    const text = parsed.data.text.slice(0, limit).trim();
    const facts = parseLabFacts(text);

    // Without OpenAI: always return deterministic printed-range math.
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(deterministicResponse(text, truncated, unlocked));
    }

    try {
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      const factsBlock =
        facts.length > 0
          ? `DETERMINISTIC FACTS (already computed from printed ranges — you MUST keep these statuses):\n${facts
              .map(
                (f) =>
                  `- ${f.name}: value=${f.valueLabel}${f.unit ? ` ${f.unit}` : ""}; range=${f.rangeLabel || "unknown"}; status=${f.status}`,
              )
              .join("\n")}\n\n`
          : "DETERMINISTIC FACTS: none confidently parsed. Prefer overall=unclear and ask the user to verify.\n\n";

      const completion = await openai.chat.completions.create({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        temperature: 0.1,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: `You are ExplainMyLabs, an educational blood / lab-panel decoder.
You are NOT a doctor and must NEVER diagnose, prescribe, or tell someone to start/stop medication.
Your job: explain printed lab lines calmly for laypeople and suggest questions for a clinician.

CRITICAL ACCURACY RULES:
1) If DETERMINISTIC FACTS are provided, you MUST use those statuses for those markers. Do not contradict them.
2) Prefer saying a value is inside/outside the *printed* reference interval — never invent ranges.
3) If data is incomplete or messy, set overall to "unclear" and say so.
4) Never claim medical certainty. This is education only.

Return ONLY valid JSON:
{
  "summary": string,
  "overall": "mostly_in_range" | "mixed" | "needs_attention" | "unclear",
  "goodNews": string[],
  "markers": [{"name": string, "value": string, "unit"?: string, "status": "in_range"|"high"|"low"|"unknown", "note": string}],
  "flags": [{"title": string, "why": string, "severity": "info"|"watch"|"attention"}],
  "possibleAssociations": string[],
  "questionsForDoctor": string[]
}`,
          },
          {
            role: "user",
            content: `${factsBlock}Educate me about this lab panel text (not a diagnosis):\n\n${text}`,
          },
        ],
      });

      const raw = completion.choices[0]?.message?.content;
      if (!raw) {
        console.error("analyze: empty OpenAI content — falling back to deterministic");
        return NextResponse.json(deterministicResponse(text, truncated, unlocked));
      }

      let parsedJson: unknown;
      try {
        parsedJson = JSON.parse(raw);
      } catch (parseError) {
        console.error("analyze: OpenAI JSON parse failed", parseError);
        return NextResponse.json(deterministicResponse(text, truncated, unlocked));
      }

      const content = analysisSchema.safeParse(parsedJson);
      if (!content.success) {
        console.error("analyze: OpenAI schema mismatch", content.error.issues.slice(0, 5));
        return NextResponse.json(deterministicResponse(text, truncated, unlocked));
      }

      const merged = mergeAiWithFacts(content.data, facts, truncated);
      return NextResponse.json(merged satisfies AnalysisResult);
    } catch (aiError) {
      // Quota, auth, network, or model errors — never hard-fail a paid/free review.
      console.error("analyze: OpenAI path failed — falling back to deterministic", aiError);
      return NextResponse.json(deterministicResponse(text, truncated, unlocked));
    }
  } catch (error) {
    console.error("analyze error", error);
    return NextResponse.json(
      { error: "Could not review that panel. Please try again." },
      { status: 500 },
    );
  }
}
