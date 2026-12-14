"use client";

import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { PRICE_USD } from "@/lib/types";

type Props = {
  onUnlock: () => void;
};

const NAV = [
  { href: "/#review", label: "Review" },
  { href: "/guides", label: "Guides" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader({ onUnlock }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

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
          {NAV.map((item) =>
            item.href.startsWith("/#") ? (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ) : (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <ThemeToggle compact />
          </div>
          <button type="button" onClick={onUnlock} className="btn-accent px-3.5 text-xs sm:text-sm">
            Unlock ${PRICE_USD}
          </button>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-ink md:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">{menuOpen ? "Close" : "Menu"}</span>
            <span aria-hidden className="flex flex-col gap-1.5">
              <span
                className={`block h-0.5 w-4 bg-current transition ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
              />
              <span className={`block h-0.5 w-4 bg-current transition ${menuOpen ? "opacity-0" : ""}`} />
              <span
                className={`block h-0.5 w-4 bg-current transition ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav className="border-t border-[var(--line)] px-4 py-3 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {NAV.map((item) =>
              item.href.startsWith("/#") ? (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3 py-2.5 text-sm text-ink hover:bg-[var(--hover-fill)]"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3 py-2.5 text-sm text-ink hover:bg-[var(--hover-fill)]"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ),
            )}
            <div className="px-3 py-2">
              <ThemeToggle compact />
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
