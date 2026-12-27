# Stage 6B.07 — Verification checkpoint

2026-12-27. Source audit at de8046c: 125 literal internal href references across ten page sources and eleven known routes (including infrastructure redirect); no missing route or literal anchor detected. This does not test dynamic links or HTTP responses. Candidate routes excluded from sitemap. MAPSA stylesheet dependency explicitly imported to avoid relying on another route's CSS. Build, TypeScript, regression execution, HTTP smoke checks and desktop/mobile browser acceptance remain pending; no runtime pass claimed.

## MacBook verification

From the existing website checkout on development/homepage-drawbridge-reconciliation:

```sh
git pull --ff-only origin development/homepage-drawbridge-reconciliation
npm install
npm run build
npx tsc --noEmit
for test in scripts/verify-site-structure.mjs scripts/verify-spiritual-route.mjs scripts/validate-integration-registry.mjs scripts/verify-homepage-reconciliation.mjs scripts/verify-editorial-reconciliation.mjs; do node "$test" || break; done
npm run dev -- --hostname 127.0.0.1 --port 3000
```

Review /, /services, /products, /learning, /research, /mapsa, /research/frameworks, /research/frameworks/gies, /spiritual-consciousness, /spiritual-consciousness/bible at desktop and mobile widths. Check Bible filters, keyboard focus, amber balance, contact mailto, diagnostic external link, and infrastructure redirect without following it. No deployment or production merge.
