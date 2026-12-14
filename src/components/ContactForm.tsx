"use client";

import { useState, useTransition } from "react";
import { SUPPORT_EMAIL } from "@/lib/types";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("general");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    startTransition(async () => {
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, topic, message }),
        });
        const data = await response.json();
        if (!response.ok) {
          setStatus(data.error || "Could not send message.");
          return;
        }

        if (data.mode === "mailto" && data.mailto) {
          window.location.href = data.mailto;
          setStatus(
            "Opening your email app… If nothing opens, write us at " + SUPPORT_EMAIL + ".",
          );
          return;
        }

        setStatus("Thanks — your message was sent. We’ll get back to you soon.");
        setName("");
        setEmail("");
        setMessage("");
        setTopic("general");
      } catch {
        setStatus("Network error. Email us directly at " + SUPPORT_EMAIL + ".");
      }
    });
  }

  return (
    <form onSubmit={submit} className="panel-surface space-y-4 rounded-[1.5rem] p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
          Name
          <input
            required
            className="field-interactive mt-1 block w-full px-3 py-2.5 text-sm font-normal normal-case tracking-normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
          />
        </label>
        <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
          Email
          <input
            required
            type="email"
            className="field-interactive mt-1 block w-full px-3 py-2.5 text-sm font-normal normal-case tracking-normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </label>
      </div>

      <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
        Topic
        <select
          className="field-interactive mt-1 block w-full px-3 py-2.5 text-sm font-normal normal-case tracking-normal"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        >
          <option value="general">General question</option>
          <option value="billing">Billing / unlock</option>
          <option value="bug">Bug / technical issue</option>
          <option value="privacy">Privacy</option>
          <option value="press">Press / partnership</option>
        </select>
      </label>

      <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
        Message
        <textarea
          required
          minLength={20}
          rows={6}
          className="field-interactive mt-1 block w-full resize-y px-3 py-2.5 text-sm font-normal normal-case tracking-normal"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help? Please don’t paste full lab reports here."
        />
      </label>

      <p className="text-xs leading-5 text-ink-soft">
        Don’t include full medical records or sensitive identifiers. For product support only — we
        cannot give medical advice. Or email{" "}
        <a className="soft-link" href={`mailto:${SUPPORT_EMAIL}`}>
          {SUPPORT_EMAIL}
        </a>
        .
      </p>

      <button type="submit" disabled={isPending} className="btn-accent px-5 text-sm">
        {isPending ? "Sending…" : "Send message"}
      </button>

      {status ? <p className="text-sm text-ink-soft">{status}</p> : null}
    </form>
  );
}
