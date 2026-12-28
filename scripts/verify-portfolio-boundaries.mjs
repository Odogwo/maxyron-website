import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const read = p => readFileSync(p, 'utf8');
const walk = p => readdirSync(p, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(join(p,e.name)) : [join(p,e.name)]);
const pages = walk('app').filter(p => p.endsWith('/page.tsx'));
const publicDemo = 'https://maxyron-ai-verification.vercel.app/';
const protectedCandidates = ['/mapsa','/research/frameworks','/research/frameworks/gies','/spiritual-consciousness/bible'];
const sitemap = read('app/sitemap.ts');
for (const route of protectedCandidates) {
  assert.match(read('app'+route+'/page.tsx'), /robots: \{ index: false, follow: false \}/, route);
  assert.ok(!sitemap.includes(route), route + ' must remain outside sitemap');
}
const manifest = JSON.parse(read('docs/integrations/systems.json'));
assert.deepEqual(manifest.records.filter(r => r.website_entry.state === 'linked-user-confirmed').map(r => r.hosting.approved_public_url), [publicDemo]);
const learning = manifest.records.find(r => r.system_id === 'MX-APP-025');
assert.equal(learning.website_entry.state, 'listed-only');
assert.equal(learning.hosting.approved_public_url, null);
assert.match(read('app/learning/page.tsx'), /Public registration is closed/);
for (const path of pages) {
  const src = read(path);
  for (const match of src.matchAll(/href=["'](https?:\/\/[^"']+)["']/g)) assert.equal(match[1],publicDemo,path+' unexpected external app link');
  assert.doesNotMatch(src,/href=["'][^"']*\/(?:sign-in|sign-up|register)(?:[/?#"' ]|$)/i,path+' unexpected direct onboarding link');
}
const mapsa = read('app/mapsa/page.tsx');
for (const label of ['AI Products','AI Services','Business Agents','MAPSA-SAP','Content &amp; Commercial Development','Engineering &amp; Website']) assert.ok(mapsa.includes(label),label);
assert.match(mapsa,/not additional product categories/);
assert.doesNotMatch(mapsa,/27 (?:offerings|registered|candidates)|MAPSA-[PSA]-\d{2}/);
assert.match(read('app/research/frameworks/gies/page.tsx'), /Not empirically validated/);
assert.match(read('app/spiritual-consciousness/bible/page.tsx'), /No private source records are loaded/);
console.log('PASS: public demo allowlist, candidate indexing, protected Learning, MAPSA categories and pilot maturity boundaries.');
