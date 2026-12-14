import { NextResponse } from "next/server";
import { createUnlockToken } from "@/lib/unlock";
import { PRICE_USD } from "@/lib/types";
import {
  appOrigin,
  getPolar,
  getPolarProductId,
  isPolarConfigured,
} from "@/lib/polar";

/**
 * Starts a session unlock checkout via Polar (Merchant of Record).
 * Serbia sellers cannot use Stripe directly; Polar MoR is the path for US/UK/AU/CA cards.
 */
export async function POST(request: Request) {
  if (isPolarConfigured()) {
    const polar = getPolar();
    const productId = getPolarProductId();
    if (!polar || !productId) {
      return NextResponse.json({ error: "Polar is misconfigured." }, { status: 500 });
    }

    try {
      const origin = appOrigin(request);
      const checkout = await polar.checkouts.create({
        products: [productId],
        success_url: `${origin}/success?checkout_id={CHECKOUT_ID}`,
        return_url: `${origin}/?canceled=1#review`,
        metadata: {
          product: "explainmylabs_unlock",
          plan: "once",
        },
      });

      if (!checkout.url) {
        return NextResponse.json(
          { error: "Polar did not return a checkout URL." },
          { status: 502 },
        );
      }

      return NextResponse.json({
        mode: "polar",
        url: checkout.url,
        checkoutId: checkout.id,
        price: PRICE_USD,
      });
    } catch (error) {
      console.error("polar checkout error", error);
      return NextResponse.json(
        {
          error:
            "Could not start Polar Checkout. Check POLAR_ACCESS_TOKEN and POLAR_PRODUCT_ID.",
        },
        { status: 500 },
      );
    }
  }

  const token = createUnlockToken();
  return NextResponse.json({
    mode: "demo",
    token,
    price: PRICE_USD,
    message:
      "Demo unlock issued. Add Polar keys (recommended from Serbia) to charge real US/UK/AU/CA customers.",
  });
}
