"use client";

import { useTheme } from "./ThemeProvider";
import type { ThemePreference } from "@/lib/theme";

const OPTIONS: { id: ThemePreference; label: string }[] = [
  { id: "light", label: "Light" },
  { id: "system", label: "Auto" },
  { id: "dark", label: "Dark" },
];

export function ThemeToggle() {
  const { preference, setPreference } = useTheme();

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface-solid)] p-1">
      {OPTIONS.map((opt) => (
        <button
          key={opt.id}
          type="button"
          className={`theme-toggle__btn !h-8 !w-auto px-2.5 text-[11px] font-semibold ${
            preference === opt.id ? "is-active" : ""
          }`}
          onClick={() => setPreference(opt.id)}
          aria-pressed={preference === opt.id}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
