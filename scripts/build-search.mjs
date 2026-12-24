import { build } from 'esbuild';
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile, unlink } from 'node:fs/promises';
import { dirname, relative, resolve } from 'node:path';
import { loadEnv } from 'vite';

const env = loadEnv('production', process.cwd(), ['SITE_URL', 'VITE_SITE_URL']);
const configured = env.SITE_URL || env.VITE_SITE_URL || (process.env.NETLIFY && process.env.URL)
  || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.CF_PAGES_URL;

function siteOrigin(input) {
  if (!input) return '';
  const url = new URL(input.includes('://') ? input : 'https://' + input);
  if (!['https:', 'http:'].includes(url.protocol) || url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
    throw Error('SITE_URL must be a site origin without a path, credentials or query.');
  }
  return url.origin;
}

const origin = siteOrigin(configured);
const dist = resolve('dist');

const manifest = JSON.parse(await readFile(resolve(dist, '.vite/manifest.json'), 'utf8'));

// Use the same React pages and hashed images as the browser build.
const renderer = resolve('node_modules/.vite/render-search-' + process.pid + '.cjs');
await build({
  entryPoints: ['scripts/render-search.tsx'], outfile: renderer, platform: 'node', bundle: true,
  format: 'cjs', jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.css': 'empty', '.svg': 'dataurl' },
  plugins: [{
    name: 'vite-images',
    setup(builder) {
      builder.onLoad({ filter: /\.(jpe?g|png|webp)$/i }, ({ path }) => {
        const key = relative(process.cwd(), path).replaceAll('\\', '/');
        if (!manifest[key]) throw Error('Missing image in Vite manifest: ' + key);
        return { contents: 'export default ' + JSON.stringify('/' + manifest[key].file), loader: 'js' };
      });
    }
  }]
});
let app;
try {
  app = createRequire(import.meta.url)(renderer);
} finally {
  await unlink(renderer);
}

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const entry = manifest['index.html'];
const main = Object.values(manifest).find(chunk => chunk.name === 'main' && chunk.isDynamicEntry);
if (!main?.css?.length) throw Error('Cannot locate the public page styles.');
const styles = main.css.map(file => '<link rel="stylesheet" crossorigin href="/' + file + '">').join('');
const preloads = [main.file, ...(main.imports ?? []).filter(key => key !== 'index.html').map(key => manifest[key].file)]
  .map(file => '<link rel="modulepreload" crossorigin href="/' + file + '">').join('');
const boot = '<script type="module">if(location.protocol!=="file:")import("/' + entry.file + '")</script>';

const routes = [];
const redirects = [];
async function emit(path, lang) {
  const { head, body, url, title } = app.render(path, lang, origin);
  const isPublic = app.paths.includes(path);
  const htmlPath = url.endsWith('/') ? url + 'index.html' : url + '.html';
  const file = resolve(dist, htmlPath.slice(1));
  const query = new URLSearchParams();
  if (lang === 'bn') query.set('lang', lang);
  if (path !== '/') query.set('page', path.split('/')[1]);
  if (path.startsWith('/software/')) query.set('project', path.split('/')[2]);
  const previewPath = relative(dirname(file), resolve(dist, 'preview.html')).replaceAll('\\', '/');
  const localRedirect = '<script>if(location.protocol==="file:"){const u=new URL(' + JSON.stringify(previewPath)
    + ',location.href);u.search=location.search;for(const [k,v] of new URLSearchParams(' + JSON.stringify(query.toString())
    + '))u.searchParams.set(k,v);u.hash=location.hash;location.replace(u.href)}</script>';
  const fallback = isPublic ? '<noscript><a style="color:#bde8ff" href="' + (lang === 'en' ? '/bn' + path : path)
    + '" lang="' + (lang === 'en' ? 'bn' : 'en') + '">' + (lang === 'en' ? 'বাংলা' : 'English') + '</a></noscript>' : '';
  const html = [
    '<!doctype html><html lang="' + lang + '" data-site-origin="' + escape(origin) + '"><head>',
    '<meta charset="UTF-8">', localRedirect,
    '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
    '<meta name="theme-color" content="#020507"><link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48 96x96"><link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any"><link rel="icon" href="/favicon.png" type="image/png" sizes="192x192"><link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180">',
    head, styles, preloads, boot,
    '<noscript><style>.lang-toggle,.ask,.contact-form-panel form,.portfolio-toolbar,.need-toggle{display:none}.need-info *{animation:none!important}</style></noscript>',
    '</head><body style="margin:0;background:#020507">', fallback, '<div id="root">', body, '</div></body></html>'
  ].join('');
  if (isPublic && (!html.includes('<h1') || !html.includes('rel="canonical"'))) throw Error('Incomplete page: ' + url);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  if (!isPublic) return;
  routes.push({ url, title });
  if (url !== '/' && url !== '/bn/') redirects.push(url + ' ' + htmlPath + ' 200');
}

for (const path of app.paths) {
  await emit(path, 'en');
  await emit(path, 'bn');
}
await emit('/404', 'en');
await emit('/admin', 'en');
redirects.push('/admin /admin.html 200');
await writeFile(resolve(dist, '_redirects'), redirects.join('\n') + '\n');
const list = routes.map(page => '- [' + page.title + '](' + origin + page.url + ')').join('\n');
const overview = (await readFile('public/llms.txt', 'utf8')).split('## Pages')[0];
await writeFile(resolve(dist, 'llms.txt'), overview + '## Pages in English and Bangla\n' + list + '\n');
if (origin) {
  const urls = routes.map(page => '  <url><loc>' + escape(origin + page.url) + '</loc></url>').join('\n');
  await writeFile(resolve(dist, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n');
  const robots = await readFile('public/robots.txt', 'utf8');
  await writeFile(resolve(dist, 'robots.txt'), robots.trimEnd() + '\n\nSitemap: ' + origin + '/sitemap.xml\n');
} else {
  console.warn('Set SITE_URL to the public origin at build time for sitemap.xml and absolute language links.');
}
console.log('Prerendered ' + routes.length + ' public pages and a noindex 404 page.');
