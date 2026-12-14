"use client";

import { useState, useTransition } from "react";
import { PRICE_USD } from "@/lib/types";
import { storeUnlockToken } from "@/lib/unlock-client";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function UnlockModal({ open, onClose }: Props) {
  const [message, setMessage] = useState<string | null>(null);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (!open) return null;

  function unlock() {
    setMessage(null);
    if (!acceptedTerms) {
      setMessage("Please accept the medical disclaimer to continue.");
      return;
    }
    startTransition(async () => {
      try {
        const response = await fetch("/api/unlock", { method: "POST" });
        const data = await response.json();
        if (!response.ok) {
          setMessage(data.error || data.message || "Could not start unlock.");
          return;
        }

        if (data.mode === "polar" && data.url) {
          window.location.href = data.url;
          return;
        }

        if (!data.token) {
          setMessage(data.message || "Could not unlock yet.");
          return;
        }

        storeUnlockToken(data.token);
        setMessage("Unlocked. Opening your results form…");
        setTimeout(() => {
          onClose();
          window.location.href = "/enter";
        }, 500);
      } catch {
        setMessage("Network error while unlocking.");
      }
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
      style={{ background: "var(--overlay)" }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="unlock-title"
      onClick={onClose}
    >
      <div
        className="modal-surface reveal max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl p-5 sm:max-w-md sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
          Full unlock
        </p>
        <h3 id="unlock-title" className="font-display mt-2 text-3xl leading-snug text-ink">
          Unlock for ${PRICE_USD}
        </h3>
        <p className="mt-3 text-sm leading-6 text-ink-soft">
          One payment unlocks a full educational review for this browser session — longer panels,
          marker flags, doctor questions, and PDF/CSV export. No account. No subscription.
        </p>
        <ul className="mt-4 space-y-2 text-sm text-ink">
          <li>• Up to 20,000 characters per review</li>
          <li>• Marker-by-marker plain-English decode</li>
          <li>• Questions to bring to your clinician</li>
          <li>• Download results as PDF and CSV</li>
          <li>• Guided form to enter your markers after payment</li>
        </ul>

        <p className="mt-4 rounded-2xl border border-[var(--line)] bg-paper-deep/50 px-3 py-3 text-xs leading-5 text-ink-soft">
          Strong disclaimer: ExplainMyLabs is an AI educational tool only. It is not a doctor, not a
          diagnosis, not emergency care, and not a substitute for licensed medical advice. We do not
          store your lab text.
        </p>

        <label className="check-row mt-5 flex cursor-pointer items-start gap-3 px-3 py-3 text-sm leading-6 text-ink-soft">
          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]"
          />
          <span>
            I understand this is AI education only, that output can be wrong, and I accept the{" "}
            <a href="/terms" className="soft-link" target="_blank" rel="noreferrer">
              Terms & Medical Disclaimer
            </a>{" "}
            and{" "}
            <a href="/privacy" className="soft-link" target="_blank" rel="noreferrer">
              Privacy Policy
            </a>
            .
          </span>
        </label>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            disabled={isPending || !acceptedTerms}
            onClick={unlock}
            className="btn-primary px-4 py-2.5 text-sm"
          >
            {isPending ? "Starting checkout…" : `Pay $${PRICE_USD} · unlock`}
          </button>
          <button type="button" onClick={onClose} className="btn-ghost px-4 py-2.5 text-sm">
            Not now
          </button>
        </div>

        {message ? <p className="mt-4 text-sm text-ink-soft">{message}</p> : null}
      </div>
    </div>
  );
}
