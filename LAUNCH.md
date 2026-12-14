# ExplainMyLabs launch checklist

Goal: live site on Vercel + Polar checkout ($6.99 session unlock) + OpenAI analysis.

## How we know a user paid (no user database)

1. User clicks **Unlock** → `/api/unlock` creates a Polar Checkout for `POLAR_PRODUCT_ID`.
2. User pays on Polar; Polar redirects to `/success?checkout_id=...`.
3. `/api/checkout/confirm` calls Polar and checks `status === "succeeded"`.
4. Only then we mint a **signed unlock token** in the browser’s `sessionStorage`.
5. `/api/analyze` verifies that token with HMAC before allowing the full character limit.

Closing the tab ends the unlock. Intentional — no accounts.

## 1) Polar (payments from Serbia → US/UK/AU/CA)

Stripe does **not** onboard Serbian merchants. Use Polar MoR instead (same pattern as PlainClause).

1. Create org at [https://polar.sh](https://polar.sh) (Sandbox first, then Production).
2. **Settings → Access Tokens** → create token → `POLAR_ACCESS_TOKEN`.
3. Create one **one-time** product (USD): **ExplainMyLabs Full Unlock** — `$6.99` → `POLAR_PRODUCT_ID`.
4. (Optional) Webhook → `https://YOUR_DOMAIN/api/webhook/polar`.
5. Connect payouts as Polar shows for Serbia.

## 2) OpenAI

1. Create key at [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Set `OPENAI_API_KEY` (default model `gpt-4o-mini`)
3. Add prepaid balance

Without this key the site runs in **demo mode**.

## 3) Vercel

1. Import the repo in [https://vercel.com/new](https://vercel.com/new)
2. Add Production env:

```
OPENAI_API_KEY=...
OPENAI_MODEL=gpt-4o-mini
UNLOCK_SECRET=<long random string>
NEXT_PUBLIC_APP_URL=https://YOUR_VERCEL_DOMAIN
NEXT_PUBLIC_SUPPORT_EMAIL=support@yourdomain.com
POLAR_ACCESS_TOKEN=...
POLAR_PRODUCT_ID=...
POLAR_ENVIRONMENT=production
```

3. Deploy → smoke test free preview → pay $6.99 → success unlocks

## Unit economics (approx)

| Plan | Price | Polar MoR cut (rough) | OpenAI / review | Net ballpark |
| --- | --- | --- | --- | --- |
| Full unlock | $6.99 | ~8–15% | cents on gpt-4o-mini | ~$5.5+ |

Price in the UI must match the Polar product amount.

## Safety framing (do not weaken)

- Market as educational lab decode / plain-English panel review
- Never “AI doctor”, “diagnoses X”, “guaranteed accurate”
- Keep checkbox + Terms medical disclaimer before analyze / pay
- Prompt already refuses diagnosis / prescriptions — keep it that way

## SEO & ads (after domain is live)

1. Confirm `NEXT_PUBLIC_APP_URL=https://explainmyblood.com` on Vercel and redeploy.
2. Google Search Console → add `https://explainmyblood.com` → verify DNS TXT or HTML tag → submit `https://explainmyblood.com/sitemap.xml`.
3. Bing Webmaster Tools (optional) → import from Google or submit sitemap.
4. Ads: start with Google Ads / Meta Ads to landing page; compliance copy must say **educational / not medical advice**. Avoid “diagnose”, “treat”, “cure”.
5. Share OG preview: `https://www.opengraph.xyz/url/https%3A%2F%2Fexplainmyblood.com`
