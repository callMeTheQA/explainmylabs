import Link from "next/link";
import { PRICE_USD } from "@/lib/types";

const POINTS = [
  {
    title: "Math before storytelling",
    body: "In/out-of-range is locked to value vs the reference interval printed on your report. AI explains — it cannot flip those statuses.",
  },
  {
    title: "Verify panel on every review",
    body: "You see the extracted numbers to double-check against the PDF. If they don’t match, ignore the review.",
  },
  {
    title: "Pay once, no account",
    body: `$${PRICE_USD} unlocks this browser session. Close the tab and unlock ends. Built for one calm panel decode — not a health dossier.`,
  },
];

export function DifferentiatorSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-5 sm:py-14">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
        Why not just ChatGPT?
      </p>
      <h2 className="font-display mt-2 max-w-2xl text-3xl leading-snug text-ink sm:text-4xl">
        Built for lab PDFs — with honesty brakes competitors skip
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-soft sm:text-base">
        Generic chatbots can sound confident while inventing ranges. ExplainMyLabs is an educational
        decoder with printed-range checks, doctor questions, and a hard medical disclaimer.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {POINTS.map((point) => (
          <article key={point.title} className="rounded-[1.3rem] border border-[var(--line)] p-5">
            <h3 className="font-display text-xl leading-snug text-ink">{point.title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink-soft">{point.body}</p>
          </article>
        ))}
      </div>
      <p className="mt-6 text-sm text-ink-soft">
        Dig deeper in our{" "}
        <Link href="/guides" className="soft-link">
          plain-English guides
        </Link>
        .
      </p>
    </section>
  );
}
