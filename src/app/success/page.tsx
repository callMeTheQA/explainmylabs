"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { storeUnlockToken } from "@/lib/unlock-client";

function SuccessInner() {
  const params = useSearchParams();
  const checkoutId = params.get("checkout_id");
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");
  const [message, setMessage] = useState("Confirming your payment…");

  useEffect(() => {
    if (!checkoutId) {
      setStatus("error");
      setMessage("Missing payment session. Return home and try unlock again.");
      return;
    }

    let cancelled = false;

    (async () => {
      try {
        const response = await fetch("/api/checkout/confirm", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ checkoutId }),
        });
        const data = await response.json();
        if (!response.ok || !data.token) {
          if (!cancelled) {
            setStatus("error");
            setMessage(data.error || "Payment could not be confirmed.");
          }
          return;
        }

        storeUnlockToken(data.token);
        if (!cancelled) {
          setStatus("ok");
          setMessage(
            "Payment confirmed. Taking you to the results entry form…",
          );
          window.setTimeout(() => {
            window.location.href = "/enter";
          }, 1200);
        }
      } catch {
        if (!cancelled) {
          setStatus("error");
          setMessage("Network error while confirming payment.");
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [checkoutId]);

  return (
    <main className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Checkout</p>
      <h1 className="font-display mt-2 text-4xl leading-snug text-ink">
        {status === "ok" ? "You’re unlocked" : status === "error" ? "Payment issue" : "One moment"}
      </h1>
      <p className="mt-4 text-sm leading-7 text-ink-soft">{message}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        {status === "ok" ? (
          <Link href="/enter" className="btn-primary px-5 text-sm">
            Enter your results
          </Link>
        ) : (
          <Link href="/#review" className="btn-primary px-5 text-sm">
            Back to review
          </Link>
        )}
        <Link href="/" className="btn-secondary px-5 text-sm">
          Home
        </Link>
      </div>
      <p className="mt-6 text-xs leading-5 text-ink-soft">
        Reminder: ExplainMyLabs is educational AI only — not a diagnosis or a substitute for a clinician.
      </p>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <div className="relative z-[1] flex min-h-full flex-col">
      <Suspense
        fallback={
          <main className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-5 py-16">
            <p className="text-sm text-ink-soft">Confirming payment…</p>
          </main>
        }
      >
        <SuccessInner />
      </Suspense>
    </div>
  );
}
