import { createPolar } from "@polar-sh/sdk/2026-10";

export function isPolarConfigured() {
  return Boolean(process.env.POLAR_ACCESS_TOKEN && process.env.POLAR_PRODUCT_ID);
}

export function getPolarEnvironment(): "sandbox" | "production" {
  return process.env.POLAR_ENVIRONMENT === "production" ? "production" : "sandbox";
}

export function getPolar() {
  const accessToken = process.env.POLAR_ACCESS_TOKEN;
  if (!accessToken) return null;

  return createPolar({
    accessToken,
    environment: getPolarEnvironment(),
  });
}

export function getPolarProductId() {
  return process.env.POLAR_PRODUCT_ID || "";
}

export function appOrigin(request: Request) {
  const configured = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "");
  if (configured) return configured;
  const url = new URL(request.url);
  return url.origin;
}
