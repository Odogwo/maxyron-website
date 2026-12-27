import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(path, 'utf8');
const home = read('app/page.tsx');
const design = read('app/editorial.css');
assert.match(read('app/layout.tsx'), /import '\.\/editorial\.css'/);
for (const path of ['services','products','research','learning','spiritual-consciousness']) {
  assert.match(read('app/'+path+'/page.tsx'), /className="editorial-page(?: spiritual-editorial)?"/);
}
for (const token of ['#0b2133','#091a29','#ffb643','#a94b17','var(--teal)','var(--lime)']) assert.ok(design.includes(token), 'Missing shared colour '+token);
for (const text of ['We turn complex knowledge into','The laboratory is open.','Discover by connection.','One source of thought.','Capture','Review','Publish','Transform']) assert.ok(home.includes(text), 'Missing editorial content '+text);
assert.match(home, /not a claim of an automated publishing platform/);
assert.match(home, /Development is not the same as availability/);
for (const field of ['Artificial intelligence','Research methods','Knowledge architecture','Mathematics &amp; physics','Human understanding','Scripture &amp; meaning']) assert.ok(home.includes(field), 'Missing field '+field);
for (const [route,id] of [['research','research-fields'],['research','publication-principles'],['learning','learning-domains']]) {
  assert.ok(home.includes('href="/'+route+'#'+id+'"'));
  assert.ok(read('app/'+route+'/page.tsx').includes('id="'+id+'"'));
}
assert.ok(home.includes('href="/services#ai-engineering"'));
assert.match(read('app/services/page.tsx'), /id: 'ai-engineering'/);
assert.ok(home.includes('href="/spiritual-consciousness"'));
assert.ok(home.includes('href="/mapsa"'), 'MAPSA overview must be discoverable');
assert.match(readFileSync('app/mapsa/page.tsx','utf8'), /robots: \{ index: false, follow: false \}/);
assert.ok(!home.includes('27 registered candidates'), 'Do not expose unreviewed candidate inventory');
console.log('PASS: scoped editorial styles, interdisciplinary routes, provenance framework and public-readiness boundaries.');
