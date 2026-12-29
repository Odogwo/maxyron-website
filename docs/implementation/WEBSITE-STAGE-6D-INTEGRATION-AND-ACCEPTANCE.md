# Stage 6D — Integration verification and local acceptance handoff

Date: 2026-12-29. Authority: `Odogwo/maxyron-website`; development branch `development/homepage-drawbridge-reconciliation`. Base checkpoint: `23ee803d258442383435a1cd2dd8e3d7eaf78f2f`.

## Completed

- Retain MAXYRON identity, teal and lime, wider amber accents, restrained navy and selective burnt orange. Stage 6C editorial, portfolio and MAPSA boundaries remain in force.
- Correct the Infrastructure shortcut to the current owner-restricted MAXYRON Infrastructure Site. The corporate route returns a 307 redirect, with no-store and noindex headers, for GET and HEAD. Label the destination private. No public operational records or access changes. The destination's access policy, not the redirect or robots headers, enforces access.
- Live browser check: the AI Verification Capacity Diagnostic opened without a login prompt, displayed its 12-question, six-domain screening interface and limitations, and both return links opened the intended corporate pages. The corporate live homepage and Products page still show the earlier design. No answers entered, report generated or data submitted. Anonymous access, scoring, print and full mobile accessibility were not independently retested.
- Learning remains listed-only with enquiry contact; the hosting project's protection setting remains enabled for all deployments. No external learner onboarding or fresh authenticated session test was performed. Do not expose private application links or change access settings.
- Keep only the approved diagnostic as a public external product link. Preserve SEKA/Psychology deferral, candidate indexing rules, MAPSA ownership and independently governed application boundaries.

## Local evidence

Reconstructed source tree matched the Stage 6C remote tree before edits. Next.js production build, TypeScript and six regression scripts passed. Local production HTTP smoke test passed: ten rendered pages, 127 internal link occurrences, two approved demo links, 30 enquiry links (destination and subject), Bible initial 66-book count, canonical Infrastructure GET/HEAD redirects, robots and sitemap exclusion checks. No external requests from the smoke test and no emails sent.

The repeatable entry points are `npm run verify:local` and `npm run verify:routes -- http://127.0.0.1:3406`. No dependency changes were made.

## Stage 6E — Owner's MacBook acceptance (pending)

Run in the existing website checkout; if git status shows local changes, preserve them before switching. Never reset or discard user's work.

```bash
cd ~/Development/maxyron-website
git status --short
git fetch origin development/homepage-drawbridge-reconciliation
git switch development/homepage-drawbridge-reconciliation
git pull --ff-only origin development/homepage-drawbridge-reconciliation
npm install --no-audit --no-fund
npm run verify:local
npm run start -- --hostname 127.0.0.1 --port 3406
```

If the local branch does not yet exist, use `git switch --track origin/development/homepage-drawbridge-reconciliation` in place of the switch command. Keep the server running. Open http://127.0.0.1:3406 in the normal browser. In a second terminal run:

```bash
cd ~/Development/maxyron-website
npm run verify:routes -- http://127.0.0.1:3406
```

Review desktop and narrow mobile widths: homepage, Services, Products, Learning, Research, MAPSA, Research frameworks, GIES, Spiritual Consciousness and Bible. Check readable contrast, headings, spacing, navigation, keyboard focus and reduced motion; confirm no unintended overflow. Compare the approved palette and wording. Check the Bible filter (all 66, Old Testament 39, New Testament 27), search, and clearing controls. Confirm contact links open the mail composer without sending; verify the diagnostic's return navigation and owner-authorized Infrastructure access if needed. Record any defects and acceptance against the branch SHA. Automated HTML checks cannot substitute for this interactive visual review; no local browser engine was available for the agent.

## Stage 6F — Release (held)

Do not merge, deploy, enable Actions or expose any new product or learner routes. Only after owner visual acceptance and separate explicit release instruction, review the current triggers, production environment and rollback reference. No release is implied by completed source and local HTTP tests. Stage 6D is implementation-verified; Stage 6E visual acceptance and Stage 6F production release remain open.
