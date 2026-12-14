"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import {
  EMPTY_CONTEXT,
  buildPanelTextFromForm,
  countFilledMarkers,
  createStarterRows,
  newMarkerRow,
  type LabContextFields,
  type LabMarkerRow,
} from "@/lib/lab-form";
import { exportAnalysisCsv, exportAnalysisPdf } from "@/lib/export-analysis";
import {
  DISCLAIMER_SHORT,
  FULL_CHAR_LIMIT,
  PRICE_USD,
  type AnalysisResult,
} from "@/lib/types";
import { readStoredUnlockToken } from "@/lib/unlock-client";
import { extractTextFromPdf, isPdfFile } from "@/lib/extract-pdf-text";
import { VerifiedFactsPanel } from "@/components/VerifiedFactsPanel";

type Props = {
  onNeedUnlock: () => void;
};

export function ResultsEntryForm({ onNeedUnlock }: Props) {
  const [unlockToken, setUnlockToken] = useState<string | null>(null);
  const [context, setContext] = useState<LabContextFields>(EMPTY_CONTEXT);
  const [markers, setMarkers] = useState<LabMarkerRow[]>([]);

  useEffect(() => {
    setMarkers(createStarterRows());
  }, []);
  const [pasteFallback, setPasteFallback] = useState("");
  const [mode, setMode] = useState<"form" | "paste">("form");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isReadingFile, setIsReadingFile] = useState(false);

  useEffect(() => {
    const saved = readStoredUnlockToken();
    if (saved) setUnlockToken(saved);
    const onUnlocked = () => setUnlockToken(readStoredUnlockToken());
    window.addEventListener("explainmylabs-unlocked", onUnlocked);
    return () => window.removeEventListener("explainmylabs-unlocked", onUnlocked);
  }, []);

  const filledCount = useMemo(() => countFilledMarkers(markers), [markers]);

  function updateMarker(id: string, patch: Partial<LabMarkerRow>) {
    setMarkers((rows) => rows.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  }

  function removeMarker(id: string) {
    setMarkers((rows) => (rows.length <= 1 ? rows : rows.filter((row) => row.id !== id)));
  }

  async function ingestFile(file: File) {
    setError(null);
    setIsReadingFile(true);
    try {
      let content = "";
      if (isPdfFile(file)) {
        content = await extractTextFromPdf(file);
        if (content.trim().length < 20) {
          setError(
            "Couldn’t find selectable text in that PDF. Enter markers in the form, or paste the text.",
          );
          return;
        }
      } else {
        content = await file.text();
      }
      setMode("paste");
      setPasteFallback(content.slice(0, FULL_CHAR_LIMIT));
    } catch {
      setError("Could not read that file.");
    } finally {
      setIsReadingFile(false);
    }
  }

  function review() {
    setError(null);
    if (!unlockToken) {
      onNeedUnlock();
      setError(`This entry form is for unlocked sessions. Unlock for $${PRICE_USD} to continue.`);
      return;
    }
    if (!acceptedTerms) {
      setError("Please confirm the medical disclaimer before reviewing.");
      return;
    }

    const text =
      mode === "form"
        ? buildPanelTextFromForm(context, markers)
        : pasteFallback.trim();

    if (mode === "form" && filledCount < 1) {
      setError("Add at least one marker with a name and value.");
      return;
    }
    if (mode === "paste" && text.length < 40) {
      setError("Paste a bit more of your panel, or switch to the marker form.");
      return;
    }

    startTransition(async () => {
      try {
        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: text.slice(0, FULL_CHAR_LIMIT),
            acceptedTerms: true,
            unlockToken,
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

  if (!unlockToken) {
    return (
      <div className="panel-surface mx-auto max-w-xl rounded-[1.5rem] p-6 text-center sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">Unlocked entry</p>
        <h2 className="font-display mt-2 text-3xl leading-snug text-ink">Unlock to enter your results</h2>
        <p className="mt-3 text-sm leading-6 text-ink-soft">
          After you unlock for ${PRICE_USD}, you’ll get this guided form to enter markers, ranges, and
          optional context — then a full educational review.
        </p>
        <button type="button" className="btn-accent mt-6 px-5 text-sm" onClick={onNeedUnlock}>
          Unlock for ${PRICE_USD}
        </button>
        <p className="mt-4 text-xs text-ink-soft">
          Or try the free preview on the{" "}
          <Link href="/#review" className="soft-link">
            home page
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="panel-surface rounded-[1.5rem] p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              Your panel
            </p>
            <h2 className="font-display mt-1 text-2xl leading-snug text-ink sm:text-3xl">
              Enter your blood results
            </h2>
          </div>
          <span className="status-pill status-in_range">Session unlocked</span>
        </div>
        <p className="mt-2 text-sm leading-6 text-ink-soft">
          Fill the marker rows below, or switch to paste / PDF. {DISCLAIMER_SHORT}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            className={`chip-interactive px-3 py-1.5 text-xs ${mode === "form" ? "is-active" : ""}`}
            onClick={() => setMode("form")}
          >
            Marker form
          </button>
          <button
            type="button"
            className={`chip-interactive px-3 py-1.5 text-xs ${mode === "paste" ? "is-active" : ""}`}
            onClick={() => setMode("paste")}
          >
            Paste / PDF
          </button>
        </div>

        {mode === "form" ? (
          <div className="mt-5 space-y-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
                Drawn date
                <input
                  type="date"
                  className="field-interactive mt-1 block w-full px-3 py-2.5 text-sm font-normal normal-case tracking-normal"
                  value={context.drawnDate}
                  onChange={(e) => setContext((c) => ({ ...c, drawnDate: e.target.value }))}
                />
              </label>
              <label className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
                Fasting
                <select
                  className="field-interactive mt-1 block w-full px-3 py-2.5 text-sm font-normal normal-case tracking-normal"
                  value={context.fasting}
                  onChange={(e) =>
                    setContext((c) => ({
                      ...c,
                      fasting: e.target.value as LabContextFields["fasting"],
                    }))
                  }
                >
                  <option value="">Not specified</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="unknown">Unknown</option>
                </select>
              </label>
              <label className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
                Sex (optional)
                <select
                  className="field-interactive mt-1 block w-full px-3 py-2.5 text-sm font-normal normal-case tracking-normal"
                  value={context.sex}
                  onChange={(e) =>
                    setContext((c) => ({ ...c, sex: e.target.value as LabContextFields["sex"] }))
                  }
                >
                  <option value="">Prefer not to say</option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                  <option value="prefer_not">Prefer not to say</option>
                </select>
              </label>
              <label className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
                Age (years, optional)
                <input
                  type="number"
                  min={1}
                  max={120}
                  className="field-interactive mt-1 block w-full px-3 py-2.5 text-sm font-normal normal-case tracking-normal"
                  value={context.ageYears}
                  onChange={(e) => setContext((c) => ({ ...c, ageYears: e.target.value }))}
                />
              </label>
            </div>

            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
              Notes for context (optional)
              <textarea
                rows={2}
                className="field-interactive mt-1 block w-full resize-y px-3 py-2.5 text-sm font-normal normal-case tracking-normal"
                placeholder="e.g. pregnant, on statin, recent illness…"
                value={context.notes}
                onChange={(e) => setContext((c) => ({ ...c, notes: e.target.value }))}
              />
            </label>

            <div className="overflow-x-auto rounded-2xl border border-[var(--line)]">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-paper-deep/70 text-xs uppercase tracking-[0.1em] text-ink-soft">
                  <tr>
                    <th className="px-2 py-2 font-semibold">Marker</th>
                    <th className="px-2 py-2 font-semibold">Value</th>
                    <th className="px-2 py-2 font-semibold">Unit</th>
                    <th className="px-2 py-2 font-semibold">Low</th>
                    <th className="px-2 py-2 font-semibold">High</th>
                    <th className="px-2 py-2 font-semibold">Flag</th>
                    <th className="px-2 py-2" />
                  </tr>
                </thead>
                <tbody>
                  {markers.map((row) => (
                    <tr key={row.id} className="border-t border-[var(--line)]">
                      <td className="px-1.5 py-1">
                        <input
                          className="field-interactive w-28 min-w-[7rem] px-2 py-1.5 text-sm sm:w-36"
                          value={row.name}
                          placeholder="Name"
                          onChange={(e) => updateMarker(row.id, { name: e.target.value })}
                        />
                      </td>
                      <td className="px-1.5 py-1">
                        <input
                          className="field-interactive w-20 px-2 py-1.5 text-sm"
                          value={row.value}
                          placeholder="0.0"
                          onChange={(e) => updateMarker(row.id, { value: e.target.value })}
                        />
                      </td>
                      <td className="px-1.5 py-1">
                        <input
                          className="field-interactive w-20 px-2 py-1.5 text-sm"
                          value={row.unit}
                          placeholder="unit"
                          onChange={(e) => updateMarker(row.id, { unit: e.target.value })}
                        />
                      </td>
                      <td className="px-1.5 py-1">
                        <input
                          className="field-interactive w-16 px-2 py-1.5 text-sm"
                          value={row.rangeLow}
                          placeholder="—"
                          onChange={(e) => updateMarker(row.id, { rangeLow: e.target.value })}
                        />
                      </td>
                      <td className="px-1.5 py-1">
                        <input
                          className="field-interactive w-16 px-2 py-1.5 text-sm"
                          value={row.rangeHigh}
                          placeholder="—"
                          onChange={(e) => updateMarker(row.id, { rangeHigh: e.target.value })}
                        />
                      </td>
                      <td className="px-1.5 py-1">
                        <select
                          className="field-interactive w-14 px-1 py-1.5 text-sm"
                          value={row.flag}
                          onChange={(e) =>
                            updateMarker(row.id, {
                              flag: e.target.value as LabMarkerRow["flag"],
                            })
                          }
                        >
                          <option value="">—</option>
                          <option value="H">H</option>
                          <option value="L">L</option>
                        </select>
                      </td>
                      <td className="px-1.5 py-1">
                        <button
                          type="button"
                          className="btn-ghost px-2 text-xs"
                          onClick={() => removeMarker(row.id)}
                          aria-label="Remove row"
                        >
                          ✕
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="btn-secondary px-4 text-sm"
                onClick={() => setMarkers((rows) => [...rows, newMarkerRow()])}
              >
                Add marker
              </button>
              <p className="self-center text-xs text-ink-soft">
                {filledCount} marker{filledCount === 1 ? "" : "s"} filled
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            <textarea
              rows={14}
              className="field-interactive min-h-[260px] w-full resize-y p-4 font-mono text-[13px] leading-6"
              placeholder="Paste your full panel text here…"
              value={pasteFallback}
              onChange={(e) => setPasteFallback(e.target.value)}
            />
            <label className="soft-link inline-flex cursor-pointer text-sm">
              {isReadingFile ? "Reading…" : "Upload PDF / txt / csv"}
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
          </div>
        )}

        <label className="check-row mt-5 flex cursor-pointer items-start gap-3 px-3 py-3 text-sm leading-6 text-ink-soft">
          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]"
          />
          <span>
            I understand this is an AI educational review only — not a diagnosis or a substitute for
            a licensed clinician. I accept the{" "}
            <a href="/terms" className="soft-link" target="_blank" rel="noreferrer">
              Terms & Medical Disclaimer
            </a>
            .
          </span>
        </label>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            disabled={isPending || !acceptedTerms}
            onClick={review}
            className="btn-accent px-5 text-sm"
          >
            {isPending ? "Reviewing…" : "Review my results"}
          </button>
          <button
            type="button"
            className="btn-ghost px-5 text-sm"
            onClick={() => {
              setMarkers(createStarterRows());
              setContext(EMPTY_CONTEXT);
              setPasteFallback("");
              setResult(null);
              setError(null);
            }}
          >
            Reset form
          </button>
        </div>

        {error ? (
          <p className="mt-4 rounded-xl border border-[var(--highlight)]/40 bg-[rgba(224,122,95,0.1)] px-3 py-3 text-sm text-ink">
            {error}
          </p>
        ) : null}
      </div>

      <div className="panel-surface rounded-[1.5rem] p-4 sm:p-6">
        {!result ? (
          <div className="flex h-full min-h-[280px] flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">Outcome</p>
            <h3 className="font-display mt-2 text-2xl leading-snug text-ink">
              Your full review appears here
            </h3>
            <p className="mt-3 text-sm leading-6 text-ink-soft">
              After you submit, you’ll get what’s looking okay, what’s flagged, educational
              associations, and questions for your clinician.
            </p>
          </div>
        ) : (
          <div className="reveal space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              Outcome · {result.mode}
            </p>
            <h3 className="font-display text-2xl leading-snug text-ink">
              {result.overall.replaceAll("_", " ")}
            </h3>
            <p className="text-sm leading-7 text-ink-soft">{result.summary}</p>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--accent-soft)] px-3 py-3 text-xs leading-5 text-ink-soft">
              {DISCLAIMER_SHORT}
            </div>
            <VerifiedFactsPanel result={result} />
            <div>
              <h4 className="text-sm font-semibold text-ink">Looking okay</h4>
              <ul className="mt-2 space-y-2">
                {result.goodNews.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-[var(--line)] px-3 py-2 text-sm text-ink-soft"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-ink">Markers</h4>
              <ul className="mt-2 space-y-2">
                {result.markers.map((m) => (
                  <li
                    key={`${m.name}-${m.value}`}
                    className="rounded-xl border border-[var(--line)] px-3 py-2 text-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-medium text-ink">{m.name}</span>
                      <span className={`status-pill status-${m.status}`}>{m.status}</span>
                    </div>
                    <p className="mt-1 text-ink-soft">
                      {m.value}
                      {m.unit ? ` ${m.unit}` : ""}
                    </p>
                    <p className="mt-1 text-ink-soft">{m.note}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-ink">Ask your clinician</h4>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-ink-soft">
                {result.questionsForDoctor.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
            </div>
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
          </div>
        )}
      </div>
    </div>
  );
}
