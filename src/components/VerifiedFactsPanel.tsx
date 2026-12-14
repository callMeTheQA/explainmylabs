import type { AnalysisResult } from "@/lib/types";

type Props = {
  result: AnalysisResult;
};

function statusLabel(status: string) {
  if (status === "in_range") return "In range";
  if (status === "high") return "High";
  if (status === "low") return "Low";
  return "Unclear";
}

export function VerifiedFactsPanel({ result }: Props) {
  const facts = result.verifiedFacts || [];

  return (
    <section className="rounded-2xl border border-[var(--line)] bg-paper-deep/50 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-semibold text-ink">Verify these numbers</h4>
        <span
          className={`status-pill ${
            result.confidence === "high"
              ? "status-in_range"
              : result.confidence === "medium"
                ? "status-watch"
                : "status-attention"
          }`}
        >
          {result.confidence} confidence · {result.mode}
        </span>
      </div>
      <p className="mt-2 text-xs leading-5 text-ink-soft">
        Before you trust the summary, check that these extracted values match your original PDF /
        form. If anything looks wrong, ignore the review and ask your clinician.
      </p>

      {facts.length === 0 ? (
        <p className="mt-3 text-sm text-ink-soft">
          No value+range pairs were confidently parsed. Prefer entering markers in the unlocked form.
        </p>
      ) : (
        <ul className="mt-3 space-y-2">
          {facts.map((fact) => (
            <li
              key={`${fact.name}-${fact.valueLabel}`}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-solid)] px-3 py-2 text-sm"
            >
              <div>
                <p className="font-medium text-ink">{fact.name}</p>
                <p className="text-ink-soft">
                  {fact.valueLabel}
                  {fact.unit ? ` ${fact.unit}` : ""}
                  {fact.rangeLabel ? ` · printed range ${fact.rangeLabel}` : " · range unclear"}
                </p>
              </div>
              <span className={`status-pill status-${fact.status}`}>
                {statusLabel(fact.status)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
