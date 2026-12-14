"use client";

import { useTheme } from "./ThemeProvider";
import type { ThemePreference } from "@/lib/theme";

const CYCLE: ThemePreference[] = ["light", "system", "dark"];

const LABEL: Record<ThemePreference, string> = {
  light: "Light",
  system: "Auto",
  dark: "Dark",
};

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { preference, setPreference } = useTheme();

  if (compact) {
    return (
      <button
        type="button"
        className="inline-flex h-9 items-center rounded-full border border-[var(--line)] bg-[var(--surface-solid)] px-3 text-xs font-semibold text-ink-soft transition hover:text-ink"
        onClick={() => {
          const idx = CYCLE.indexOf(preference);
          setPreference(CYCLE[(idx + 1) % CYCLE.length]);
        }}
        aria-label={`Theme: ${LABEL[preference]}. Click to change.`}
        title={`Theme: ${LABEL[preference]}`}
      >
        {LABEL[preference]}
      </button>
    );
  }

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface-solid)] p-1">
      {CYCLE.map((id) => (
        <button
          key={id}
          type="button"
          className={`theme-toggle__btn !h-8 !w-auto px-2.5 text-[11px] font-semibold ${
            preference === id ? "is-active" : ""
          }`}
          onClick={() => setPreference(id)}
          aria-pressed={preference === id}
        >
          {LABEL[id]}
        </button>
      ))}
    </div>
  );
}
