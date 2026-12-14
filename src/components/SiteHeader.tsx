"use client";

import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { PRICE_USD } from "@/lib/types";

type Props = {
  onUnlock: () => void;
};

export function SiteHeader({ onUnlock }: Props) {
  return (
    <header className="relative z-[2] border-b border-[var(--line)]/70 bg-[color-mix(in_srgb,var(--panel)_82%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
        <Link
          href="/"
          className="font-display text-lg tracking-tight text-ink outline-2 outline-offset-4 outline-transparent transition hover:outline-[var(--hover-outline)] sm:text-xl"
        >
          ExplainMyLabs
        </Link>

        <nav className="hidden items-center gap-5 text-sm md:flex">
          <a href="/#review" className="nav-link">
            Review
          </a>
          <Link href="/enter" className="nav-link">
            Enter results
          </Link>
          <a href="/#news" className="nav-link">
            News
          </a>
          <Link href="/guides" className="nav-link">
            Guides
          </Link>
          <Link href="/pricing" className="nav-link">
            Pricing
          </Link>
          <Link href="/contact" className="nav-link">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <button type="button" onClick={onUnlock} className="btn-accent px-3.5 text-xs sm:text-sm">
            Unlock ${PRICE_USD}
          </button>
        </div>
      </div>
    </header>
  );
}
