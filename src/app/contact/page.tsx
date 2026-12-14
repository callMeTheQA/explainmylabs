import { ContactForm } from "@/components/ContactForm";
import { LegalShell } from "@/components/LegalShell";
import { SUPPORT_EMAIL } from "@/lib/types";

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
