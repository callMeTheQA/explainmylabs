# AGENTS.md — ExplainMyLabs

Sibling micro-product to PlainClause: educational blood/lab panel decoder.

## Product rules

- Frame as education, never diagnosis or treatment advice
- Strong medical disclaimer on hero, review, unlock, terms, exports
- Polar MoR for Serbia → US/UK/AU/CA payments (no direct Stripe merchant)
- Session unlock via signed token in `sessionStorage` ($6.99)

## Local

```bash
npm install
cp .env.example .env.local
npm run dev
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
