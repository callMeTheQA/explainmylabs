/** Canonical public site config for SEO, sitemap, and Polar return URLs. */
export const SITE_NAME = "ExplainMyLabs";
export const SITE_DOMAIN = "explainmyblood.com";

export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.replace(/\/$/, "")}`;
  }
  return `https://${SITE_DOMAIN}`;
}

export const SITE_TAGLINE = "Explain blood test & lab results in plain English";

export const SITE_DESCRIPTION =
  "Confused by HIGH / LOW flags on your blood test? Paste or upload your lab panel and get a calm, plain-English educational review — what’s looking okay, what’s flagged, and questions for your doctor. From $6.99. Not medical advice.";

export const SITE_KEYWORDS = [
  "explain blood test results",
  "explain my lab results",
  "lab results explained",
  "blood work plain English",
  "CBC explained",
  "understand lab report",
  "blood test HIGH LOW meaning",
  "ExplainMyLabs",
  "explainmyblood",
] as const;
