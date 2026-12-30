import assert from 'node:assert/strict';

const origin = process.argv[2] ?? 'http://127.0.0.1:3406';
const base = new URL(origin);
assert.ok(['127.0.0.1', 'localhost'].includes(base.hostname), 'Only loopback servers may be tested');
const routes = ['/', '/services', '/products', '/learning', '/research', '/mapsa', '/research/frameworks', '/research/frameworks/gies', '/spiritual-consciousness', '/spiritual-consciousness/bible'];
const bookIds = ["101","102","103","104","105","106","107","108","109","110","111","112","113","114","115","116","117","118","119","120","121","122","123","124","125","126","127","128","129","130","131","132","133","134","135","136","137","138","139","201","202","203","204","205","206","207","208","209","210","211","212","213","214","215","216","217","218","219","220","221","222","223","224","225","226","227"];
const bookRoutes = bookIds.map(id => '/spiritual-consciousness/bible/books/' + id);
routes.push(...bookRoutes);
const candidates = new Set(['/mapsa','/research/frameworks','/research/frameworks/gies','/spiritual-consciousness/bible', ...bookRoutes]);
const docs = new Map();
const approvedDemo = 'https://maxyron-ai-verification.vercel.app/';
const privateInfrastructure = 'https://maxyron-infrastructure.maxyron.chatgpt.site';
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
const demoLocations = new Set();
let demoLinks=0;
let contactLinks=0;
for (const [route,{hrefs}] of docs) {
  for(const href of hrefs) {
    if (href.startsWith('mailto:')) {
      const contact = new URL(href);
      assert.equal(contact.pathname, 'hello@maxyron.com', route + ' contact destination');
      assert.ok(contact.searchParams.get('subject')?.trim(), route + ' missing enquiry subject');
      contactLinks++;
      continue;
    }
    if (/^https?:/i.test(href)) {
      assert.equal(href, approvedDemo, route + ' unapproved external link');
      assert.ok(['/', '/products'].includes(route), route + ' unexpected diagnostic placement');
      demoLinks++;
      demoLocations.add(route);
      continue;
    }
    assert.ok(href.startsWith('/') || href.startsWith('#'), route + ' unapproved link scheme: ' + href);
    const target = new URL(href,new URL(route,base));
    assert.equal(target.origin,base.origin,route + ' unapproved external origin');
    links++;
    if(target.pathname==='/infrastructure') continue;
    assert.ok(docs.has(target.pathname),route+' → '+href);
    if(target.hash) assert.ok(docs.get(target.pathname).ids.has(decodeURIComponent(target.hash.slice(1))),route+' → '+href);
  }
}
assert.match(docs.get('/spiritual-consciousness/bible').html,/66<!-- --> books<!-- --> found|66<!-- --> book<!-- -->s<!-- --> found|66 books found/i);
assert.equal(demoLinks,2,'Expected approved diagnostic on Home and Products');
assert.deepEqual([...demoLocations].sort(),['/','/products']);
assert.ok(contactLinks>0,'Expected contact enquiries');
for(const method of ['GET','HEAD']) {
  const redirect = await fetch(new URL('/infrastructure',base),{method,redirect:'manual'});
  assert.equal(redirect.status,307,method+' infrastructure redirect');
  assert.equal(redirect.headers.get('location'),privateInfrastructure,method+' canonical destination');
  assert.match(redirect.headers.get('x-robots-tag')??'',/noindex/);
  assert.match(redirect.headers.get('cache-control')??'',/no-store/);
}
for(const route of ['/robots.txt','/sitemap.xml']){
  const res=await fetch(new URL(route,base),{redirect:'manual'});
  assert.equal(res.status,200,route);
  if(route==='/sitemap.xml'){
    const xml=await res.text();
    for(const path of candidates) assert.ok(!xml.includes('https://maxyron.com'+path),path+' unexpectedly indexed');
  }
}
console.log('PASS: '+routes.length+' rendered routes, '+links+' internal link occurrences, Bible initial count, '+demoLinks+' approved demo links, '+contactLinks+' validated enquiry links, canonical infrastructure GET/HEAD redirects, robots and sitemap. No external request made.');
