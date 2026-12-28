# Stage 6C — Corporate portfolio reconciliation and local verification

Date: 2026-12-28 (Africa/Lagos). Development branch only. Source baseline: `10bbe7453587a7eb8fd9f8fb9ed5e6f1896213f0`. All 83 baseline tracked blobs independently matched the repository tree before editing.

## Reconciled visitor-facing scope

- MAPSA retains three commercial areas (AI Products, AI Services, Business Agents), supported by two complementary workstreams: Content & Commercial Development and Engineering & Website. MAPSA-SAP remains an enterprise capability subprogramme, not a fourth commercial area or an advertised certification. The existing assessment enquiry remains a proposal. No register entries, client data or candidate inventory have been copied.
- MAXYRON Learning is presented as a separate protected pilot. Dated operator evidence supports tested sign-in and journal persistence; public registration remains closed. The corporate integration manifest now records the existing overview as MX-APP-025, listed-only, with no approved application URL. Product identity and implementation remain independent.
- The AI Verification Capacity Diagnostic remains the only approved linked independent demonstration. Its self-report and unvalidated-screening caveats stay intact. No later development capability, empirical calibration or independent certification is implied.
- KEMAS is described as source-linked knowledge extraction with review, not independently verified mastery. SEKA and Psychology remain listed only; their corporate onboarding is still deferred.
- GIES remains a conceptual candidate: the owning repository foundations do not establish a verified empirical timeline. Preserve the intellectual questions and clearly mark the proposed research pathway; no observed results or validated assessment claim.
- Spiritual Consciousness remains an introductory overview; the Bible explorer remains a noindex prototype. No private articles, learner notes, research records or restricted inquiry have been introduced. Further programme introductions require an explicit publication review; private portfolio and governance remain with their respective owners.
- Four corporate services, existing navigation, warm ivory, amber emphasis, teal, lime, restrained navy and burnt orange remain intact. Flex alignment compatibility warnings were corrected without changing the palette.

## Local checks, exact reconstructed source plus this patch

- Next.js 15.5.31 production build: PASS; 16 static-generation entries; no CSS compiler warnings after alignment fixes.
- TypeScript no-emit: PASS.
- Six source/build regression scripts: PASS (`validate-integration-registry`, `verify-editorial-reconciliation`, `verify-homepage-reconciliation`, `verify-portfolio-boundaries`, `verify-site-structure`, `verify-spiritual-route`).
- Local production server: 10 rendered routes HTTP 200, 127 internal link occurrences validated against rendered route/anchor targets, Bible initial 66-book count, infrastructure 307/noindex redirect without following it, robots and sitemap HTTP 200. Candidate routes have noindex metadata and are excluded from sitemap. No external request made by route smoke script.
- Browser interaction and viewport acceptance remain pending: Chromium binary unavailable in this execution environment. No visual, keyboard, live email, external demonstration or learner-authentication test is claimed. Installed dependencies were reused locally; no lockfile or generated Next.js file is included in this patch.

## MacBook acceptance

From a clean local checkout (do not overwrite uncommitted changes), run:

```bash
cd ~/Development/maxyron-website
git fetch origin development/homepage-drawbridge-reconciliation
git switch development/homepage-drawbridge-reconciliation
git pull --ff-only origin development/homepage-drawbridge-reconciliation
npm install --no-audit --no-fund
npm run build
npx tsc --noEmit
for test in scripts/validate-integration-registry.mjs scripts/verify-editorial-reconciliation.mjs scripts/verify-homepage-reconciliation.mjs scripts/verify-portfolio-boundaries.mjs scripts/verify-site-structure.mjs scripts/verify-spiritual-route.mjs; do node "$test" || break; done
npm run start -- --hostname 127.0.0.1 --port 3406
```

If the branch does not exist locally, use `git switch --track origin/development/homepage-drawbridge-reconciliation` instead. In another terminal in the same repository, run `node scripts/verify-local-routes.mjs http://127.0.0.1:3406`.

Open http://127.0.0.1:3406 in the normal browser. Review Home, Services, Products, Learning, Research, MAPSA, Frameworks, GIES, Spiritual Consciousness and Bible. Check desktop and mobile: readable navigation and headings, amber distribution, contrast, teal/lime continuity, keyboard focus, zoom and overflow. On Bible, verify 66 total, 39 Old Testament, 27 New Testament, filter by book and clear the query. Test email composer without sending, public diagnostic and its return links, and protected infrastructure access separately. Do not open public registration.

Preflight: only main push/pull request and manual dispatch CI; no open PR from the development branch; no linked Git repository on the Vercel corporate project at inspection. No workflow configuration changes, merge, deployment or production authorization.

Next: local browser/owner acceptance and controlled approved external-link check. Production rollout remains a separate decision.
