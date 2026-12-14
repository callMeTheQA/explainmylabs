"use client";

import { RangeBar } from "@/components/RangeBar";
import { DISCLAIMER_SHORT, PRICE_USD, type AnalysisResult, type MarkerStatus } from "@/lib/types";

type Props = {
  result: AnalysisResult;
  unlocked: boolean;
  onNeedUnlock: () => void;
  onExportPdf: () => void;
  onExportCsv: () => void;
};

function statusLabel(status: MarkerStatus | string) {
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

function overallTone(overall: AnalysisResult["overall"]) {
  if (overall === "mostly_in_range") return "in_range";
  if (overall === "needs_attention") return "attention";
  return "watch";
}

export function ResultsReport({
  result,
  unlocked,
  onNeedUnlock,
  onExportPdf,
  onExportCsv,
}: Props) {
  const facts = result.verifiedFacts || [];
  const inRange = facts.filter((f) => f.status === "in_range").length;
  const high = facts.filter((f) => f.status === "high").length;
  const low = facts.filter((f) => f.status === "low").length;

  return (
    <div className="results-report reveal space-y-5">
      <header className="results-report__hero">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
            Educational report · {result.mode}
          </p>
          <h3 className="font-display mt-1 text-2xl leading-snug text-ink sm:text-3xl">
            {overallLabel(result.overall)}
          </h3>
        </div>
        <span className={`status-pill status-${overallTone(result.overall)}`}>
          {overallLabel(result.overall)}
        </span>
      </header>

      <p className="text-sm leading-7 text-ink-soft">{result.summary}</p>

      <div className="results-report__stats">
        <div>
          <p className="results-report__stat-value text-[var(--good)]">{inRange}</p>
          <p className="results-report__stat-label">In range</p>
        </div>
        <div>
          <p className="results-report__stat-value text-[var(--danger)]">{high}</p>
          <p className="results-report__stat-label">High</p>
        </div>
        <div>
          <p className="results-report__stat-value text-[var(--highlight)]">{low}</p>
          <p className="results-report__stat-label">Low</p>
        </div>
        <div>
          <p className="results-report__stat-value">{facts.length}</p>
          <p className="results-report__stat-label">Parsed</p>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--accent-soft)] px-4 py-3 text-xs leading-5 text-ink-soft">
        {DISCLAIMER_SHORT} If you feel unwell or this is an emergency, seek local emergency care —
        do not wait on this tool.
      </div>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-semibold text-ink">Markers vs printed ranges</h4>
          <span
            className={`status-pill ${
              result.confidence === "high"
                ? "status-in_range"
                : result.confidence === "medium"
                  ? "status-watch"
                  : "status-attention"
            }`}
          >
            {result.confidence} confidence
          </span>
        </div>
        <p className="mt-1 text-xs leading-5 text-ink-soft">
          Bars show your value against the reference interval printed on the report. Verify each
          number against your PDF before trusting the write-up.
        </p>

        {facts.length === 0 ? (
          <p className="mt-3 text-sm text-ink-soft">
            No value+range pairs were confidently parsed. Prefer the unlocked entry form.
          </p>
        ) : (
          <div className="mt-3 space-y-3">
            {facts.map((fact) => (
              <article
                key={`${fact.name}-${fact.valueLabel}`}
                className="results-marker rounded-2xl border border-[var(--line)] bg-[var(--surface-solid)] px-3 py-3 sm:px-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-ink">{fact.name}</p>
                    <p className="mt-0.5 text-sm text-ink-soft">
                      <span className="font-semibold text-ink">{fact.valueLabel}</span>
                      {fact.unit ? ` ${fact.unit}` : ""}
                      {fact.rangeLabel ? (
                        <span className="text-ink-soft"> · range {fact.rangeLabel}</span>
                      ) : null}
                    </p>
                  </div>
                  <span className={`status-pill status-${fact.status}`}>
                    {statusLabel(fact.status)}
                  </span>
                </div>
                {fact.valueNum !== undefined && (fact.low !== undefined || fact.high !== undefined) ? (
                  <div className="mt-3">
                    <RangeBar
                      value={fact.valueNum}
                      low={fact.low}
                      high={fact.high}
                      status={fact.status}
                    />
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        )}
      </section>

      {result.markers.length > 0 ? (
        <section>
          <h4 className="text-sm font-semibold text-ink">Plain-English notes</h4>
          <div className="mt-2 space-y-2">
            {result.markers.map((marker) => (
              <article
                key={`${marker.name}-${marker.value}`}
                className="rounded-xl border border-[var(--line)] bg-paper-deep/40 px-3 py-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium text-ink">{marker.name}</p>
                  <span className={`status-pill status-${marker.status}`}>
                    {statusLabel(marker.status)}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-6 text-ink-soft">{marker.note}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {result.goodNews.length > 0 ? (
        <section>
          <h4 className="text-sm font-semibold text-ink">Looking okay</h4>
          <ul className="mt-2 flex flex-wrap gap-2">
            {result.goodNews.map((item) => (
              <li
                key={item}
                className="rounded-full border border-[var(--line)] bg-paper-deep/50 px-3 py-1.5 text-xs leading-5 text-ink-soft"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {result.flags.length > 0 ? (
        <section>
          <h4 className="text-sm font-semibold text-ink">Flags to discuss</h4>
          <ul className="mt-2 space-y-2">
            {result.flags.map((flag) => (
              <li
                key={flag.title}
                className="rounded-xl border border-[var(--line)] px-3 py-3"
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
      ) : null}

      {result.possibleAssociations.length > 0 ? (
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
      ) : null}

      {result.questionsForDoctor.length > 0 ? (
        <section className="results-report__questions">
          <h4 className="text-sm font-semibold text-ink">Ask your clinician</h4>
          <ol className="mt-2 space-y-2">
            {result.questionsForDoctor.map((q, i) => (
              <li key={q} className="flex gap-3 rounded-xl border border-[var(--line)] px-3 py-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-xs font-semibold text-accent">
                  {i + 1}
                </span>
                <p className="text-sm leading-6 text-ink-soft">{q}</p>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {result.truncated ? (
        <p className="text-xs text-ink-soft">
          Input was truncated to the current plan limit. Unlock for ${PRICE_USD} for longer panels.
        </p>
      ) : null}

      {unlocked ? (
        <div className="flex flex-wrap gap-2 pt-1">
          <button type="button" className="btn-secondary px-4 text-sm" onClick={onExportPdf}>
            Download PDF
          </button>
          <button type="button" className="btn-ghost px-4 text-sm" onClick={onExportCsv}>
            Download CSV
          </button>
        </div>
      ) : (
        <button type="button" className="btn-primary px-4 text-sm" onClick={onNeedUnlock}>
          Unlock exports · ${PRICE_USD}
        </button>
      )}
    </div>
  );
}
