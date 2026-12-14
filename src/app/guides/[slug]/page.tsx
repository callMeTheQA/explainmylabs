import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarketingChrome } from "@/components/MarketingChrome";
import { getGuide, GUIDES } from "@/lib/guides";
import { getSiteUrl, SITE_NAME } from "@/lib/site";
import { DISCLAIMER_SHORT, PRICE_USD } from "@/lib/types";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide not found" };
  return {
    title: guide.title,
    description: guide.description,
    keywords: guide.keywords,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: guide.title,
      description: guide.description,
      type: "article",
      publishedTime: guide.published,
    },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.published,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME, url: siteUrl },
    mainEntityOfPage: `${siteUrl}/guides/${guide.slug}`,
  };

  return (
    <MarketingChrome>
      <main className="relative z-[1] mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-5 sm:py-14">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
          <Link href="/guides" className="soft-link">
            Guides
          </Link>
          {" · "}
          {guide.readMinutes} min read
        </p>
        <h1 className="font-display mt-3 text-4xl leading-snug text-ink sm:text-5xl">
          {guide.title}
        </h1>
        <p className="mt-4 text-sm leading-7 text-ink-soft sm:text-base">{guide.description}</p>
        <p className="mt-3 text-xs leading-5 text-ink-soft">{DISCLAIMER_SHORT}</p>

        <div className="mt-10 space-y-8">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl leading-snug text-ink">{section.heading}</h2>
              <div className="mt-3 space-y-3 text-sm leading-7 text-ink-soft sm:text-base">
                {section.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="panel-surface mt-12 rounded-[1.4rem] p-5">
          <h2 className="font-display text-2xl leading-snug text-ink">
            Paste your own panel next
          </h2>
          <p className="mt-2 text-sm leading-6 text-ink-soft">
            Free preview on a short excerpt. Full unlock ${PRICE_USD} for one browser session —
            educational decode with verify-the-numbers checks.
          </p>
          <Link href="/#review" className="btn-accent mt-5 inline-flex px-5 text-sm">
            Review my results
          </Link>
        </div>
      </main>
    </MarketingChrome>
  );
}
