"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { SAMPLE_LABS, getSampleById } from "@/lib/sample-labs";
import { exportAnalysisCsv, exportAnalysisPdf } from "@/lib/export-analysis";
import {
  DISCLAIMER_SHORT,
  FREE_CHAR_LIMIT,
  FULL_CHAR_LIMIT,
  PRICE_USD,
  type AnalysisResult,
  type MarkerStatus,
} from "@/lib/types";
import { readStoredUnlockToken } from "@/lib/unlock-client";
import { extractTextFromPdf, isPdfFile } from "@/lib/extract-pdf-text";
import { VerifiedFactsPanel } from "@/components/VerifiedFactsPanel";

type Props = {
  onNeedUnlock: () => void;
};

function statusLabel(status: MarkerStatus) {
  if (status === "in_range") return "In range";
  if (status === "high") return "High";
  if (status === "low") return "Low";
  return "Unclear";
}

function overallLabel(overall: AnalysisResult["overall"]) {
  if (overall === "mostly_in_range") return "Mostly in range";
  if (overall === "mixed") return "Mixed signals";
  if (overall === "needs_attention") return "Discuss with a clinician";
  return "Needs clearer data";
}

export function LabReviewer({ onNeedUnlock }: Props) {
  const [text, setText] = useState(SAMPLE_LABS[0].text);
  const [activeSample, setActiveSample] = useState(SAMPLE_LABS[0].id);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [unlockToken, setUnlockToken] = useState<string | null>(null);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [dragOver, setDragOver] = useState(false);
  const [isReadingFile, setIsReadingFile] = useState(false);

  useEffect(() => {
    const saved = readStoredUnlockToken();
    if (saved) setUnlockToken(saved);

    const onUnlocked = () => setUnlockToken(readStoredUnlockToken());
    window.addEventListener("explainmylabs-unlocked", onUnlocked);
    return () => window.removeEventListener("explainmylabs-unlocked", onUnlocked);
  }, []);

  const limit = unlockToken ? FULL_CHAR_LIMIT : FREE_CHAR_LIMIT;
  const overFreeLimit = !unlockToken && text.length > FREE_CHAR_LIMIT;
  const charsLabel = useMemo(
    () => `${text.length.toLocaleString()} / ${limit.toLocaleString()} chars`,
    [text.length, limit],
  );

  function loadSample(id: string) {
    const sample = getSampleById(id);
    setActiveSample(sample.id);
    setText(sample.text);
    setResult(null);
    setError(null);
  }

  async function ingestFile(file: File) {
    setError(null);
    if (file.type.startsWith("image/")) {
      setError(
        "Image OCR is coming next — for now upload a PDF with selectable text, or paste the report.",
      );
      return;
    }

    setIsReadingFile(true);
    try {
      let content = "";

      if (isPdfFile(file)) {
        content = await extractTextFromPdf(file);
        if (content.trim().length < 20) {
          setError(
            "Couldn’t find selectable text in that PDF (it may be a scan). Paste the lab lines, or export a text-based PDF from your portal.",
          );
          return;
        }
      } else {
        content = await file.text();
        if (content.trim().length < 20) {
          setError("That file looks empty. Try pasting the panel text instead.");
          return;
        }
      }

      setActiveSample("");
      setText(content.slice(0, FULL_CHAR_LIMIT));
      setResult(null);
      if (!unlockToken && content.length > FREE_CHAR_LIMIT) {
        setError(
          `Loaded ${content.length.toLocaleString()} characters from “${file.name}”. Free preview is ${FREE_CHAR_LIMIT} chars — unlock for $${PRICE_USD} to review the full PDF.`,
        );
      }
    } catch {
      setError(
        isPdfFile(file)
          ? "Could not read that PDF. Try another export, or paste the text."
          : "Could not read that file. Paste the text instead.",
      );
    } finally {
      setIsReadingFile(false);
    }
  }

  function analyze() {
    setError(null);
    if (!acceptedTerms) {
      setError("Please confirm the medical disclaimer before reviewing.");
      return;
    }
    if (overFreeLimit) {
      onNeedUnlock();
      setError(`Free preview tops out at ${FREE_CHAR_LIMIT.toLocaleString()} characters. Unlock for $${PRICE_USD}.`);
      return;
    }
    startTransition(async () => {
      try {
        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text,
            acceptedTerms: true,
            ...(unlockToken ? { unlockToken } : {}),
          }),
        });
        const data = await response.json();
        if (!response.ok) {
          setError(data.error || "Something went wrong.");
          setResult(null);
          return;
        }
        setResult(data as AnalysisResult);
      } catch {
        setError("Network error. Please try again.");
        setResult(null);
      }
    });
  }

  return (
    <section
      id="review"
      className="relative mx-auto w-full max-w-6xl scroll-mt-20 px-4 pb-16 pt-4 sm:px-5 sm:pb-24 sm:pt-6"
    >
      <div className="mb-6 max-w-2xl sm:mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
          Lab review
        </p>
        <h2 className="font-display mt-2 text-2xl leading-snug text-ink sm:text-3xl sm:leading-snug md:text-4xl md:leading-[1.2]">
          Paste or upload. Get a calm plain-English read.
        </h2>
        <p className="mt-3 text-sm leading-6 text-ink-soft sm:text-base">
          Free preview on a short excerpt. Full unlock ${PRICE_USD} for one browser session.{" "}
          {DISCLAIMER_SHORT}
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="panel-surface panel-interactive rounded-[1.5rem] p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap gap-2">
            {SAMPLE_LABS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                className={`chip-interactive px-3 py-1.5 text-xs ${
                  activeSample === sample.id ? "is-active" : ""
                }`}
                onClick={() => loadSample(sample.id)}
              >
                {sample.label}
              </button>
            ))}
          </div>

          <label className="sr-only" htmlFor="lab-text">
            Lab results text
          </label>
          <textarea
            id="lab-text"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setActiveSample("");
            }}
            rows={16}
            className="field-interactive min-h-[280px] resize-y p-4 font-mono text-[13px] leading-6"
            placeholder="Paste CBC, CMP, lipids, thyroid… marker / value / range lines work best."
          />

          <div
            className={`mt-3 rounded-2xl border border-dashed px-4 py-5 text-center transition ${
              dragOver
                ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                : "border-[var(--line-strong)] bg-paper-deep/40"
            }`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              const file = e.dataTransfer.files?.[0];
              if (file) void ingestFile(file);
            }}
          >
            <p className="text-sm text-ink">
              {isReadingFile ? "Reading file…" : "Drop a PDF, .txt, or .csv lab export"}
            </p>
            <p className="mt-1 text-xs text-ink-soft">
              Or{" "}
              <label className="soft-link cursor-pointer">
                browse files
                <input
                  type="file"
                  accept=".pdf,.txt,.csv,application/pdf,text/plain,text/csv"
                  className="hidden"
                  disabled={isReadingFile}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void ingestFile(file);
                    e.target.value = "";
                  }}
                />
              </label>
              . Text-based PDFs work best; scanned image PDFs need a paste for now.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-ink-soft">{charsLabel}</p>
            {!unlockToken ? (
              <button type="button" className="soft-link text-xs" onClick={onNeedUnlock}>
                Need longer panels? Unlock ${PRICE_USD}
              </button>
            ) : (
              <span className="status-pill status-in_range">Session unlocked</span>
            )}
          </div>

          <label className="check-row mt-4 flex cursor-pointer items-start gap-3 px-3 py-3 text-sm leading-6 text-ink-soft">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]"
            />
            <span>
              I understand ExplainMyLabs is an AI educational review only — not a diagnosis, not
              emergency care, and not a substitute for a licensed clinician. I accept the{" "}
              <a href="/terms" className="soft-link" target="_blank" rel="noreferrer">
                Terms & Medical Disclaimer
              </a>
              .
            </span>
          </label>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
            <button
              type="button"
              disabled={isPending || !acceptedTerms}
              onClick={analyze}
              className="btn-accent px-5 text-sm"
              title={!acceptedTerms ? "Accept the medical disclaimer to continue" : undefined}
            >
              {isPending
                ? "Reviewing…"
                : !acceptedTerms
                  ? "Accept disclaimer to continue"
                  : "Review my results"}
            </button>
            <button
              type="button"
              className="btn-secondary px-5 text-sm"
              onClick={() => {
                setText("");
                setResult(null);
                setError(null);
                setActiveSample("");
              }}
            >
              Clear
            </button>
          </div>
          {!acceptedTerms ? (
            <p className="mt-2 text-xs text-ink-soft">
              Tick the disclaimer above to enable review. Educational only — not a diagnosis.
            </p>
          ) : null}

          {error ? (
            <p className="mt-4 rounded-xl border border-[var(--highlight)]/40 bg-[rgba(224,122,95,0.1)] px-3 py-3 text-sm text-ink">
              {error}
            </p>
          ) : null}
        </div>

        <div className="panel-surface rounded-[1.5rem] p-4 sm:p-5">
          {!result ? (
            <div className="flex h-full min-h-[360px] flex-col justify-center opacity-90">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
                Sample outcome preview
              </p>
              <h3 className="font-display mt-2 text-2xl leading-snug text-ink">Mixed signals</h3>
              <p className="mt-3 text-sm leading-6 text-ink-soft">
                Example of what a review looks like after you accept the disclaimer and hit Review.
                Live output uses your pasted numbers vs printed ranges.
              </p>
              <div className="mt-5 space-y-2">
                <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-solid)] px-3 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-ink">Hemoglobin</p>
                    <span className="status-pill status-in_range">In range</span>
                  </div>
                  <p className="mt-1 text-xs text-ink-soft">13.8 within 13.0–17.0 g/dL</p>
                </div>
                <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-solid)] px-3 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-ink">LDL Cholesterol</p>
                    <span className="status-pill status-high">High</span>
                  </div>
                  <p className="mt-1 text-xs text-ink-soft">
                    Above printed range — discuss with your clinician
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--line)] bg-paper-deep/50 px-3 py-3 text-sm text-ink-soft">
                  Ask your clinician: Does this LDL goal fit my history?
                </div>
              </div>
            </div>
          ) : (
            <div className="reveal space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
                    Outcome · {result.mode}
                  </p>
                  <h3 className="font-display mt-1 text-2xl leading-snug text-ink">
                    {overallLabel(result.overall)}
                  </h3>
                </div>
                <span className={`status-pill status-${result.overall === "mostly_in_range" ? "in_range" : result.overall === "needs_attention" ? "attention" : "watch"}`}>
                  {overallLabel(result.overall)}
                </span>
              </div>

              <p className="text-sm leading-7 text-ink-soft">{result.summary}</p>

              <div className="rounded-2xl border border-[var(--line)] bg-[var(--accent-soft)] px-4 py-3 text-xs leading-5 text-ink-soft">
                {DISCLAIMER_SHORT} If you feel unwell or this is an emergency, seek local
                emergency care — do not wait on this tool.
              </div>

              <VerifiedFactsPanel result={result} />

              <section>
                <h4 className="text-sm font-semibold text-ink">Looking okay</h4>
                <ul className="reveal-stagger mt-2 space-y-2">
                  {result.goodNews.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-[var(--line)] bg-paper-deep/40 px-3 py-2.5 text-sm leading-6 text-ink-soft transition hover:outline hover:outline-2 hover:outline-offset-2 hover:outline-[var(--hover-outline)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h4 className="text-sm font-semibold text-ink">Markers</h4>
                <div className="reveal-stagger mt-2 space-y-2">
                  {result.markers.map((marker) => (
                    <article
                      key={`${marker.name}-${marker.value}`}
                      className="rounded-xl border border-[var(--line)] bg-[var(--surface-solid)] px-3 py-3 transition hover:-translate-y-0.5 hover:outline hover:outline-2 hover:outline-offset-2 hover:outline-[var(--hover-outline)]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-medium text-ink">{marker.name}</p>
                        <span className={`status-pill status-${marker.status}`}>
                          {statusLabel(marker.status)}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-ink-soft">
                        {marker.value}
                        {marker.unit ? ` ${marker.unit}` : ""}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-ink-soft">{marker.note}</p>
                    </article>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="text-sm font-semibold text-ink">Flags</h4>
                <ul className="mt-2 space-y-2">
                  {result.flags.map((flag) => (
                    <li
                      key={flag.title}
                      className="rounded-xl border border-[var(--line)] px-3 py-3 transition hover:outline hover:outline-2 hover:outline-offset-2 hover:outline-[var(--hover-outline)]"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium text-ink">{flag.title}</p>
                        <span className={`status-pill status-${flag.severity}`}>{flag.severity}</span>
                      </div>
                      <p className="mt-1 text-sm leading-6 text-ink-soft">{flag.why}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h4 className="text-sm font-semibold text-ink">
                  What that might relate to (educational)
                </h4>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-ink-soft">
                  {result.possibleAssociations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h4 className="text-sm font-semibold text-ink">Ask your clinician</h4>
                <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-ink-soft">
                  {result.questionsForDoctor.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ol>
              </section>

              {result.truncated ? (
                <p className="text-xs text-ink-soft">
                  Input was truncated to the current plan limit. Unlock for ${PRICE_USD} for longer
                  panels.
                </p>
              ) : null}

              {unlockToken ? (
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    className="btn-secondary px-4 text-sm"
                    onClick={() => exportAnalysisPdf(result)}
                  >
                    Download PDF
                  </button>
                  <button
                    type="button"
                    className="btn-ghost px-4 text-sm"
                    onClick={() => exportAnalysisCsv(result)}
                  >
                    Download CSV
                  </button>
                </div>
              ) : (
                <button type="button" className="btn-primary px-4 text-sm" onClick={onNeedUnlock}>
                  Unlock exports · ${PRICE_USD}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
