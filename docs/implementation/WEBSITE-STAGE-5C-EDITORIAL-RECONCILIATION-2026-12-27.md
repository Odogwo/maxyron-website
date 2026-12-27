# MAXYRON Website Stage 5C — design and editorial reconciliation

Date: 2026-12-27
Development branch: `development/homepage-drawbridge-reconciliation`
Prior verified GitHub commit: `b7118840f9e2a54cfa9df1ac189f247d7d0ed894`.

## Authority and scope

The owner requested greater retention of the Drawbridge Knowledge reference (published Site version 1, https://drawbridge-knowledge.maxyron.chatgpt.site/), while retaining MAXYRON's existing teal/lime brand, corporate R1, product readiness boundaries and private MAPSA governance. No live deployment, production merge, GitHub Actions run or changes to other applications were authorized.

## Implementation

- Homepage: retain the reference wording “We turn complex knowledge into working systems”, “The laboratory is open”, “Explore by field. Discover by connection”, and “One source of thought. Many forms of value”. Preserve the tagline, established service taxonomy, diagnostic disclaimer and candidate product statuses.
- Six discovery fields introduce existing public research, learning and service directions and link to the already-existing public pages; internal anchors are added where needed. They are not availability/credential claims.
- The Capture, Review, Publish, Transform framework is a guiding editorial principle with provenance, permission and review safeguards; it is expressly not a claim that an automated publishing pipeline exists.
- Shared editorial styling applies to Services, Products, Research, Learning and the Spiritual Consciousness overview only. It reuses navy, amber, burnt orange, off-white, original teal and lime; uses serif heads, restrained borders, navy dark bands and lime contact sections; retains original page content and links. Scope excludes independent learner applications, restricted Infrastructure and the separate MAPSA development branch.
- Page headings keep the reference's useful language (“Bring us the complexity”, “Knowledge you can use”, “Explore by field. Discover by connection”). No new integrations, dependencies, client claims or commercial offers.
- New regression script: `node scripts/verify-editorial-reconciliation.mjs`.

## Local acceptance

In the existing MacBook project directory, check `git status --short` before switching or updating. No need to delete existing local work.

```bash
cd ~/Development/maxyron-website
git fetch origin development/homepage-drawbridge-reconciliation
# If the development branch is already local:
git switch development/homepage-drawbridge-reconciliation
git pull --ff-only origin development/homepage-drawbridge-reconciliation
# If the branch does not yet exist locally, use instead:
# git switch --track origin/development/homepage-drawbridge-reconciliation
npm install
npm run dev -- --hostname 127.0.0.1 --port 3000
```

Open http://127.0.0.1:3000 in a normal browser. Stop any previous instance with Ctrl+C before restarting. Check the homepage, Services, Products, Research, Learning and Spiritual Consciousness at desktop/mobile widths; verify links, reading order, typography, focus states and no horizontal overflow. Do not deploy until owner acceptance.

## Automation

Website CI is active but its push and pull_request triggers target main. Vercel Git deployment context showed no linked projects in the owner's team. This change is restricted to the existing development branch, without a PR, CI dispatch, production merge or Vercel deployment.

## Verified local evidence

- Next.js 15.5.31 production build and TypeScript passed.
- Site structure, generated spiritual route, integration registry, homepage reconciliation and new editorial regression scripts passed.
- All preexisting static href destinations, including mailto and approved external routes, remain present.
- Local HTTP: /, /services, /products, /learning, /research, /spiritual-consciousness, /sitemap.xml and /robots.txt returned 200; /infrastructure returned 307 (redirect not followed).
- Generated homepage response contains revised headline, laboratory, field-discovery and publishing framework. Visual rendering on MacBook remains pending; no assertion of pixel-level parity or deployed changes.

## Owner palette refinement — amber emphasis

The owner requested amber across the pages, less deep navy and selective burnt orange. Use amber #ffb643 as a recurring visible accent; warm amber #fff1d9 for broad backgrounds; teal and lime as the existing brand anchors; deep navy as a focal point rather than a dominant full-page surface. Keep the original navy method panel and dark navy typography. The homepage Current Work section is warm amber with teal action and amber status styling; publishing uses warm ivory with amber border. Corporate pages use amber header actions and hero bands, amber product/learning feature motifs, alternating amber card accents, and dark teal rather than navy for dark service/research sections and footers. Burnt orange remains confined to selected editorial accents; no new content or functionality was introduced. Selected text/background pairs passed 4.5:1 contrast checks. Actual desktop/mobile visual acceptance remains pending.
Rebuilt after palette refinement: production build and all five existing regression scripts passed. No deployment or GitHub Actions was requested.
