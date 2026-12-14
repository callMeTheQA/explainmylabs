import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { LegalShell } from "@/components/LegalShell";
import { SUPPORT_EMAIL } from "@/lib/types";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact ExplainMyLabs support about unlocks, privacy, or the product. We cannot provide medical advice or interpret labs by email.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <LegalShell title="Contact us">
      <p>
        Questions about unlocks, privacy, or the product? Send a note — we can’t provide medical
        advice or interpret your labs over email.
      </p>
      <p>
        Prefer email?{" "}
        <a className="soft-link" href={`mailto:${SUPPORT_EMAIL}`}>
          {SUPPORT_EMAIL}
        </a>
      </p>
      <div className="mt-8">
        <ContactForm />
      </div>
    </LegalShell>
  );
}
