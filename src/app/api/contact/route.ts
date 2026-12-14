import { NextResponse } from "next/server";
import { z } from "zod";
import { SUPPORT_EMAIL } from "@/lib/types";

const bodySchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  topic: z.enum(["general", "billing", "bug", "privacy", "press"]),
  message: z.string().trim().min(20).max(4000),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid contact form." },
        { status: 400 },
      );
    }

    const { name, email, topic, message } = parsed.data;
    const subject = `[ExplainMyLabs] ${topic} — from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`;

    // Optional: Resend if configured
    if (process.env.RESEND_API_KEY) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "ExplainMyLabs <onboarding@resend.dev>",
          to: [SUPPORT_EMAIL],
          reply_to: email,
          subject,
          text: body,
        }),
      });
      if (!res.ok) {
        console.error("resend error", await res.text());
        return NextResponse.json(
          { error: "Could not send email right now. Please try again later." },
          { status: 502 },
        );
      }
      return NextResponse.json({ ok: true, mode: "email" });
    }

    // Default: hand off to the visitor’s mail client (no server mail required)
    const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return NextResponse.json({ ok: true, mode: "mailto", mailto });
  } catch (error) {
    console.error("contact error", error);
    return NextResponse.json({ error: "Could not process contact form." }, { status: 500 });
  }
}
