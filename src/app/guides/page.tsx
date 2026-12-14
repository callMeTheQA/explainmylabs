import type { Metadata } from "next";
import Link from "next/link";
import { MarketingChrome } from "@/components/MarketingChrome";
import { GUIDES } from "@/lib/guides";
import { DISCLAIMER_SHORT } from "@/lib/types";

export const metadata: Metadata = {
  title: "Guides — blood tests explained in plain English",
  description:
    "Educational guides on reading lab reports, CBC lines, TSH flags, and questions to ask your clinician. Not medical advice.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  return (
    <MarketingChrome>
      <main className="relative z-[1] mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-5 sm:py-14">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Guides</p>
        <h1 className="font-display mt-2 max-w-2xl text-4xl leading-snug text-ink sm:text-5xl">
          Blood tests explained without the panic spiral
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-soft sm:text-base">
          Short educational articles to help you read common panels and prepare better questions.{" "}
          {DISCLAIMER_SHORT}
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="panel-surface panel-interactive rounded-[1.4rem] p-5 transition hover:-translate-y-1"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {guide.readMinutes} min read
              </p>
              <h2 className="font-display mt-2 text-2xl leading-snug text-ink">{guide.title}</h2>
              <p className="mt-3 text-sm leading-6 text-ink-soft">{guide.description}</p>
            </Link>
          ))}
        </div>

        <p className="mt-10 text-sm text-ink-soft">
          Ready to decode your own panel?{" "}
          <Link href="/#review" className="soft-link">
            Review my results
          </Link>
        </p>
      </main>
    </MarketingChrome>
  );
}
