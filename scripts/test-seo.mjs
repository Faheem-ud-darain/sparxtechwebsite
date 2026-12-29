import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
const dist = 'dist';
const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const routes = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname);
assert(routes.length >= 83, 'Unexpected sitemap coverage');
assert.equal(new Set(routes).size, routes.length);
const titles = new Set(), descriptions = new Set();
for (const route of routes) {
  const file = join(dist, route.slice(1), 'index.html');
  const html = readFileSync(file, 'utf8');
  assert.equal((html.match(/<h1[\s>]/gi) || []).length, 1, route + ': H1');
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1, route + ': canonical');
  assert.equal((html.match(/name="description"/g) || []).length, 1, route + ': description');
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert(title && !titles.has(title), route + ': unique title'); titles.add(title);
  const desc = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert(desc && !descriptions.has(desc), route + ': unique description'); descriptions.add(desc);
  assert.match(html, /name="robots" content="index, follow"/);
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)];
  assert.equal(schemas.length, 1, route + ': schema');
  JSON.parse(schemas[0][1]);
  for (const m of html.matchAll(/(?:src|href)="(\/(?!\/)[^"#?]+)"/g)) {
    const url = m[1].replace(/&amp;/g,'&');
    const pathname = decodeURI(url);
    const path = join(dist, pathname.slice(1));
    assert(existsSync(path) || existsSync(join(path,'index.html')) || existsSync(path+'.html'), route + ': missing local asset or link ' + url);
  }
}
const notFound = readFileSync(join(dist,'404.html'),'utf8');
assert.match(notFound,/name="robots" content="noindex, follow"/);
assert(!notFound.includes('rel="canonical"'));
console.log('Validated',routes.length,'indexable HTML routes and noindex 404');
