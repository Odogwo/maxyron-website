# Homepage editorial reconciliation — 2026-12-27

Base: `8cadf1bab79661267ad228adf20490aa6bba4190` (main).
Development branch: `development/homepage-drawbridge-reconciliation`.
Scope: local acceptance only; no production merge, deployment or Actions run.

## Audit

- Reference: owner-managed Drawbridge Knowledge ChatGPT Site (version 1), https://drawbridge-knowledge.maxyron.chatgpt.site/. Published homepage inspected visually and through its rendered accessibility tree. Editor requires login and source checkout hit a certificate error; no changes were made to Drawbridge.
- Drawbridge uses deep navy, amber and orange emphasis, large editorial serif headlines, a four-step method panel, dark project rows, knowledge pathways and concise consultation copy. Retained these principles rather than importing its unrelated brand, numerical subject counts, booking placeholders, unverified product claims or Elite KOS branding.
- MAXYRON R1 requires intelligent systems engineering and research identity; four official services in order; separated services, products, learning and research; conservative maturity claims and approved external links. MAPSA governance remains private as recorded in docs/strategy/README.md (2026-11-27). No new MAPSA offering or ownership statement is published.
- GitHub workflow website-ci.yml is active, but push and pull_request triggers target main; manual dispatch is also configured. No PR or workflow dispatch is part of this change. Vercel Git deployment context reported no linked projects in the owner's team; no deployment requested or created.

## Implementation

- Preserve wordmark, tagline (Engineering Intelligent Systems), corporate navigation, contact mailto, skip link, original section anchors and approved AI Verification Capacity Diagnostic destination and disclaimer.
- Homepage-only CSS adds navy #0b2133 / #091a29, amber #ffb643 and contrast-oriented burnt orange #a94b17 alongside existing teal #0b766e and lime #c8ee81; uses Georgia with native fallback and existing DM Sans body typography. No new dependency or global stylesheet rewrite.
- Replace ornamental orbit with a concise presentation of the established Understand, Architect, Engineer, Evolve method; retain the detailed method section.
- Present the four established services, selected product work (the existing diagnostic and catalogue-listed SEKA/KEMAS candidates), learning/research links, About and a straightforward enquiry action. Candidate project statuses are inherited from the corporate Products page; no new independent application links or purchase claims.
- Add a local homepage regression check. Existing routes and integration registries unchanged.

## MacBook acceptance

From a normal terminal, with local changes preserved:
```bash
cd ~/Development/maxyron-website
git status --short
git fetch origin development/homepage-drawbridge-reconciliation
git switch -c development/homepage-drawbridge-reconciliation --track origin/development/homepage-drawbridge-reconciliation
npm install
npm run build
node scripts/verify-site-structure.mjs
node scripts/verify-spiritual-route.mjs
node scripts/validate-integration-registry.mjs
node scripts/verify-homepage-reconciliation.mjs
npm run dev -- --hostname 127.0.0.1 --port 3000
```
If this branch already exists locally, switch to it instead; do not discard uncommitted changes. No lockfile is committed in the existing project, so use npm install, not npm ci. Open http://127.0.0.1:3000 in a normal browser.

Check desktop and narrow mobile (320–390 px): no clipping or horizontal scroll; all navigation visible; teal/lime identity and navy/amber/orange hierarchy; service/product CTAs; Learning and Research; Current work anchors; diagnostic opens separately and has disclaimer; Infrastructure retains its existing restricted destination; Contact opens configured email composer. Verify keyboard focus and reduced-motion. Do not upload or deploy while reviewing.

## Acceptance gate

Local user visual acceptance, external link behavior and any later production change remain pending. No claim of live deployment.

## Local verification evidence

- Next.js 15.5.31 production build completed, including TypeScript and all generated routes.
- Existing site structure, spiritual route (generated artifact), integration registry and new homepage regression assertions passed.
- Built homepage HTML contains revised headline, diagnostic and Current work navigation.
- Existing MAPSA feature branch `feat/mapsa-website` (head `c6211b38`) remains separate; no merge, change or publication of its draft page. Integrating that branch is a distinct acceptance decision.
- Browser rendering on the user's MacBook is pending. Local HTTP smoke test passed: /, /services, /products, /learning, /research, /spiritual-consciousness, /sitemap.xml and /robots.txt returned 200; /infrastructure returned its expected 307 redirect without following it.
