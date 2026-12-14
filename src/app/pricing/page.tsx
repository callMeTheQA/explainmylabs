import type { Metadata } from "next";
import { PricingPageClient } from "@/components/PricingPageClient";
import { PRICE_USD } from "@/lib/types";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Free lab preview, then unlock a full plain-English blood test review for $${PRICE_USD} per browser session. Educational only — not medical advice.`,
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return <PricingPageClient />;
}
