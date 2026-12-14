import { NextResponse } from "next/server";
import { z } from "zod";
import { createUnlockToken } from "@/lib/unlock";
import { getPolar, isPolarConfigured } from "@/lib/polar";

const bodySchema = z.object({
  checkoutId: z.string().min(8).optional(),
});

/** Confirms Polar payment, then issues a signed unlock token. Never trust the browser alone. */
export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "Missing checkout reference." }, { status: 400 });
    }

    const { checkoutId } = parsed.data;
    if (!checkoutId) {
      return NextResponse.json({ error: "Missing checkout reference." }, { status: 400 });
    }

    if (!isPolarConfigured()) {
      return NextResponse.json(
        { error: "Polar is not configured on this server." },
        { status: 400 },
      );
    }

    const polar = getPolar();
    if (!polar) {
      return NextResponse.json({ error: "Polar unavailable." }, { status: 500 });
    }

    const checkout = await polar.checkouts.get(checkoutId);
    if (checkout.status !== "succeeded") {
      return NextResponse.json(
        { error: `Payment is not completed yet (status: ${checkout.status}).` },
        { status: 402 },
      );
    }

    const token = createUnlockToken();
    return NextResponse.json({
      ok: true,
      provider: "polar",
      token,
    });
  } catch (error) {
    console.error("checkout confirm error", error);
    return NextResponse.json({ error: "Could not confirm payment." }, { status: 500 });
  }
}
