import { createHash } from 'node:crypto';

const keys = (obj, allowed) => obj && typeof obj === 'object' && !Array.isArray(obj) && Object.keys(obj).length === allowed.length && allowed.every(k => Object.hasOwn(obj,k));
const nonempty = x => typeof x === 'string' && x.trim().length > 0;
const stableId = x => typeof x === 'string' && /^[A-Z0-9][A-Z0-9._-]{1,127}$/.test(x);
const categories = new Set(['scripture-text','source-claim','textual-analysis','interpretation','theological-argument','philosophical-argument','empirical-result','hypothesis','personal-reflection','counterargument','unverified']);
const types = new Set(['book-note','article','research','lesson','framework','knowledge-object']);
const canonical = x => Array.isArray(x) ? '['+x.map(canonical).join(',')+']' : x !== null && typeof x === 'object' ? '{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',')+'}' : JSON.stringify(x);
export function objectChecksum(object) {
  const { checksum, ...body } = object;
  return createHash('sha256').update(canonical(body)).digest('hex');
}
export function validateManifest(manifest, { trustedSources, approvedChecksums } = {}) {
  const fail = reason => { throw new Error('Content export rejected: '+reason); };
  if (!(trustedSources instanceof Map) || !(approvedChecksums instanceof Set)) fail('trusted review inputs required');
  if (!keys(manifest,['version','objects']) || manifest.version !== 1 || !Array.isArray(manifest.objects)) fail('schema');
  const ids = new Set();
  for (const o of manifest.objects) {
    if (!keys(o,['id','type','source','attribution','epistemicCategory','rights','privacy','review','revision','approvedFields','relatedIds','checksum'])) fail('object schema');
    if (!stableId(o.id) || ids.has(o.id)) fail('invalid or duplicate identity');
    ids.add(o.id);
    if (!types.has(o.type) || !categories.has(o.epistemicCategory)) fail('classification');
    if (!keys(o.source,['repository','commit','path']) || !nonempty(o.source.repository) || !/^[a-f0-9]{40}$/.test(o.source.commit) || !nonempty(o.source.path) || o.source.path.startsWith('/') || o.source.path.split('/').some(p=>!p || p==='.' || p==='..') || /[\\\x00-\x1f]/.test(o.source.path)) fail('source identity');
    const sourceKey = o.source.repository+'@'+o.source.commit+':'+o.source.path;
    if (trustedSources.get(sourceKey) !== true) fail('source not independently verified');
    if (!nonempty(o.attribution) || !nonempty(o.revision) || o.privacy !== 'public') fail('attribution, revision or privacy');
    if (!keys(o.rights,['status','basis']) || o.rights.status !== 'cleared' || !nonempty(o.rights.basis)) fail('rights');
    if (!keys(o.review,['status','reviewer','date']) || o.review.status !== 'approved' || !nonempty(o.review.reviewer) || typeof o.review.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(o.review.date) || !Number.isFinite(Date.parse(o.review.date)) || new Date(o.review.date).toISOString().slice(0,10)!==o.review.date) fail('review');
    if (!keys(o.approvedFields,['title','summary','body']) || !Object.values(o.approvedFields).every(nonempty)) fail('approved fields');
    if (!Array.isArray(o.relatedIds) || !o.relatedIds.every(stableId) || new Set(o.relatedIds).size!==o.relatedIds.length || o.relatedIds.includes(o.id)) fail('related identities');
    if (o.checksum !== objectChecksum(o) || !approvedChecksums.has(o.checksum)) fail('checksum or independent approval');
  }
  for (const o of manifest.objects) if (o.relatedIds.some(id=>!ids.has(id))) fail('unresolved relationship');
  return manifest.objects.map(o=>({id:o.id,type:o.type,revision:o.revision,attribution:o.attribution,epistemicCategory:o.epistemicCategory,...o.approvedFields,relatedIds:[...o.relatedIds]}));
}
