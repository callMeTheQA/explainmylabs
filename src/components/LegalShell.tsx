import Link from "next/link";
import { SiteFooter } from "./SiteSections";

export function LegalShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative z-[1] flex min-h-full flex-col">
      <header className="border-b border-[var(--line)] px-4 py-4 sm:px-5">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between">
          <Link href="/" className="font-display text-lg text-ink">
            ExplainMyLabs
          </Link>
          <Link href="/" className="nav-link text-sm">
            Home
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-5">
        <h1 className="font-display text-4xl leading-snug text-ink">{title}</h1>
        <div className="prose-legal mt-8 space-y-4 text-sm leading-7 text-ink-soft">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}
