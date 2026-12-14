import { NextResponse } from "next/server";

/** Optional Polar webhook sink — unlock is confirmed via /api/checkout/confirm. */
export async function POST() {
  return NextResponse.json({ received: true });
}
