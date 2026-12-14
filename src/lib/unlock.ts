import { createHmac, timingSafeEqual } from "crypto";

const UNLOCK_TTL_MS = 1000 * 60 * 60 * 24 * 7;

function getSecret() {
  return process.env.UNLOCK_SECRET || process.env.OPENAI_API_KEY || "explainmylabs-dev-secret";
}

export function createUnlockToken(issuedAt = Date.now()): string {
  const payload = `unlock:once:${issuedAt}`;
  const sig = createHmac("sha256", getSecret()).update(payload).digest("hex");
  return Buffer.from(`once.${issuedAt}.${sig}`).toString("base64url");
}

export function verifyUnlockToken(token: string | null | undefined): boolean {
  if (!token) return false;
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const parts = decoded.split(".");
    if (parts.length !== 3) return false;
    const [planRaw, issuedRaw, sig] = parts;
    if (planRaw !== "once") return false;
    const issuedAt = Number(issuedRaw);
    if (!issuedAt || !sig || Number.isNaN(issuedAt)) return false;
    if (Date.now() - issuedAt > UNLOCK_TTL_MS) return false;

    const expected = createHmac("sha256", getSecret())
      .update(`unlock:once:${issuedAt}`)
      .digest("hex");

    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length) return false;
    return timingSafeEqual(a, b);
  } catch {
    return false;
  }
}
