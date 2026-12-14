import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";
import { SUPPORT_EMAIL } from "@/lib/types";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How ExplainMyLabs handles lab text, payments via Polar, and contact messages. Built to avoid creating a patient record.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalShell title="Privacy Policy">
      <p>
        ExplainMyLabs is built to avoid creating a patient record. We do not ask you to create an
        account for the core review flow.
      </p>
      <h2 className="font-display text-2xl leading-snug text-ink">Lab text</h2>
      <p>
        Text you paste or upload is sent to our server for the active review request so the model
        can generate an educational summary. We do not intentionally store that text as a durable
        medical chart. Do not paste identifiers you are unwilling to transmit (full name, MRN,
        address) if you can avoid it — redact when possible.
      </p>
      <h2 className="font-display text-2xl leading-snug text-ink">Payments</h2>
      <p>
        Payment details are handled by Polar (Merchant of Record). We receive payment confirmation
        needed to unlock a browser session; we do not store full card numbers.
      </p>
      <h2 className="font-display text-2xl leading-snug text-ink">Cookies / local storage</h2>
      <p>
        We use browser storage for theme preference and a signed session unlock token. Closing the
        tab clears the unlock token (sessionStorage).
      </p>
      <h2 className="font-display text-2xl leading-snug text-ink">Contact</h2>
      <p>
        Privacy questions:{" "}
        <a className="soft-link" href={`mailto:${SUPPORT_EMAIL}`}>
          {SUPPORT_EMAIL}
        </a>
        .
      </p>
      <p className="text-xs">Last updated: December 2026. This page is not legal advice.</p>
    </LegalShell>
  );
}
