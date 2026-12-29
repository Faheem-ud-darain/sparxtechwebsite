import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { PassThrough } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppContent } from '../App';
import { getMetadata, headTags, publicRoutes, SITE_URL } from './metadata';

const dir = 'dist';
const template = readFileSync(join(dir, 'index.html'), 'utf8');
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function render(route: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    const stream = new PassThrough();
    stream.on('data', chunk => chunks.push(Buffer.from(chunk)));
    stream.on('end', () => { clearTimeout(timer); resolve(Buffer.concat(chunks).toString()); });
    stream.on('error', reject);
    const { pipe, abort } = renderToPipeableStream(
      <StaticRouter location={route}><AppContent isStatic /></StaticRouter>,
      { onAllReady() { pipe(stream); }, onShellError: reject, onError: reject }
    );
    const timer = setTimeout(() => { abort(); reject(new Error('Prerender timed out: ' + route)); }, 30000);
  });
}
const routes = publicRoutes();
if (new Set(routes).size !== routes.length) throw new Error('Duplicate public paths');
for (const route of [...routes, '/404']) {
  const meta = getMetadata(route);
  const tags = headTags(meta).map(({tag, attrs, text}) =>
    '<' + tag + ' data-sparx-seo="true" ' + Object.entries(attrs).map(([key,value]) => key + '="' + escape(value) + '"').join(' ') + '>' + (tag === 'script' ? (text || '') + '</script>' : '')
  ).join('\n');
  const body = await render(route);
  if ((body.match(/<h1[\s>]/gi) || []).length !== 1) throw new Error('Expected exactly one H1: ' + route);
  const html = template.replace(/<title>.*?<\/title>/s, () => '<title>' + escape(meta.title) + '</title>')
    .replace(/<meta name="seo-placeholder" content="true"\s*\/?\s*>/, () => tags)
    .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>');
  if (!html.includes('data-sparx-seo')) throw new Error('Missing metadata: ' + route);
  const target = route === '/404' ? join(dir, '404.html') : join(dir, route.slice(1), 'index.html');
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
}
writeFileSync(join(dir, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + routes.map(route => {
  const meta = getMetadata(route);
  return '<url><loc>' + escape(meta.canonical || SITE_URL + route) + '</loc>' + (meta.dateModified ? '<lastmod>' + escape(meta.dateModified) + '</lastmod>' : '') + '</url>';
}).join('\n') + '\n</urlset>\n');
console.log('Prerendered ' + routes.length + ' public URLs and 404.');
