import assert from 'node:assert/strict';

const origin = process.argv[2] ?? 'http://127.0.0.1:3406';
const base = new URL(origin);
assert.ok(['127.0.0.1', 'localhost'].includes(base.hostname), 'Only loopback servers may be tested');
const routes = ['/', '/services', '/products', '/learning', '/research', '/mapsa', '/research/frameworks', '/research/frameworks/gies', '/spiritual-consciousness', '/spiritual-consciousness/bible'];
const candidates = new Set(['/mapsa','/research/frameworks','/research/frameworks/gies','/spiritual-consciousness/bible']);
const docs = new Map();
const decode = s => s.replaceAll('&amp;', '&');
for (const route of routes) {
  const response = await fetch(new URL(route, base), {redirect:'manual'});
  assert.equal(response.status,200,route);
  const html = await response.text();
  assert.match(html, /<h1[ >]/,route);
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => decode(m[1])));
  const hrefs = [...html.matchAll(/<a\b[^>]*?\bhref="([^"]+)"/g)].map(m => decode(m[1]));
  if (candidates.has(route)) assert.match(html,/<meta name="robots" content="noindex, nofollow"\/?\s*>/,route);
  docs.set(route,{html,ids,hrefs});
}
let links=0;
for (const [route,{hrefs}] of docs) {
  for(const href of hrefs) {
    if(!href.startsWith('/') && !href.startsWith('#')) continue;
    const target = new URL(href,new URL(route,base));
    if(target.origin!==base.origin) continue;
    links++;
    if(target.pathname==='/infrastructure') continue;
    assert.ok(docs.has(target.pathname),route+' → '+href);
    if(target.hash) assert.ok(docs.get(target.pathname).ids.has(decodeURIComponent(target.hash.slice(1))),route+' → '+href);
  }
}
assert.match(docs.get('/spiritual-consciousness/bible').html,/66<!-- --> books<!-- --> found|66<!-- --> book<!-- -->s<!-- --> found|66 books found/i);
const redirect = await fetch(new URL('/infrastructure',base),{redirect:'manual'});
assert.equal(redirect.status,307);
assert.match(redirect.headers.get('x-robots-tag')??'',/noindex/);
for(const route of ['/robots.txt','/sitemap.xml']){
  const res=await fetch(new URL(route,base),{redirect:'manual'});
  assert.equal(res.status,200,route);
  if(route==='/sitemap.xml'){
    const xml=await res.text();
    for(const path of candidates) assert.ok(!xml.includes('https://maxyron.com'+path),path+' unexpectedly indexed');
  }
}
console.log('PASS: '+routes.length+' rendered routes, '+links+' internal link occurrences, Bible initial count, 307 infrastructure redirect, robots and sitemap. No external request made.');
