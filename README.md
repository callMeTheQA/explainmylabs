# ExplainMyLabs

Explain blood test & lab results in plain English. Paste or upload panel text → short educational AI review of what’s looking okay, what’s flagged, and questions for your clinician.

**Educational AI only — not a diagnosis, not a doctor, not emergency care.**

## Why this name

People search “explain my lab results” / “explain blood test.” **ExplainMyLabs** matches that intent better than a coined brand like LabPlain.

## Stack

- Next.js (App Router)
- OpenAI (`gpt-4o-mini`) for live analysis
- Polar (Merchant of Record) for card checkout from a Serbia-based seller
- Client-side PDF/CSV export for unlocked sessions

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Without `OPENAI_API_KEY`, demo mode still runs. Without Polar keys, unlock issues a local demo token.

## Pricing

- Free preview (short excerpt)
- Full unlock **$6.99** / browser session

## Tutorial video

See `public/tutorial/explainmylabs-walkthrough.mp4` (screenshot + voice walkthrough).

## Go live

Follow **[LAUNCH.md](./LAUNCH.md)**.

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — run production server
