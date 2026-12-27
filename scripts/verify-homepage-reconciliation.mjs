import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const home = readFileSync('app/page.tsx', 'utf8');
const style = readFileSync('app/homepage.css', 'utf8');
const products = readFileSync('app/products/page.tsx', 'utf8');

for (const service of ['AI Engineering', 'Intelligent Automation', 'Knowledge Architecture', 'Research & Advisory']) {
  assert.ok(home.includes(service), 'Missing canonical service: ' + service);
}
const services = ['AI Engineering', 'Intelligent Automation', 'Knowledge Architecture', 'Research & Advisory'];
assert.deepEqual(services.map(s => home.indexOf("title: '" + s + "'")).sort((a,b) => a-b), services.map(s => home.indexOf("title: '" + s + "'")), 'Service order changed');
for (const route of ['/services', '/products', '/learning', '/research', '/infrastructure', '#expertise', '#approach', '#about', '#work']) {
  assert.ok(home.includes('href="' + route + '"'), 'Missing link: ' + route);
}
for (const id of ['main-content','expertise','approach','diagnostic','about','contact','work']) assert.ok(home.includes('id="' + id + '"'));
assert.match(home, /href="https:\/\/maxyron-ai-verification\.vercel\.app\/" target="_blank" rel="noopener noreferrer"/);
assert.match(home, /not an independent audit, certification or validated measure/);
assert.ok(home.includes('href="mailto:hello@maxyron.com?subject=MAXYRON%20enquiry"'));
for (const candidate of ['SEKA', 'KEMAS']) {
  assert.ok(products.includes("name: '" + candidate + "'"));
  assert.ok(home.includes('<h3>' + candidate + '</h3>'));
}
assert.ok(home.includes('href="/mapsa"'), 'MAPSA overview must be discoverable');
assert.match(readFileSync('app/mapsa/page.tsx','utf8'), /robots: \{ index: false, follow: false \}/);
assert.ok(!home.includes('27 registered candidates'), 'Do not expose unreviewed candidate inventory');
assert.match(style, /--home-navy:/);
assert.match(style, /--home-amber:/);
assert.match(style, /--home-orange:/);
assert.ok(style.includes('var(--teal)') && style.includes('var(--lime)'));
assert.ok(style.includes('prefers-reduced-motion') && style.includes(':focus-visible'));
console.log('PASS: canonical services, existing routes/anchors, diagnostic boundaries, candidate catalogue and homepage design tokens.');
