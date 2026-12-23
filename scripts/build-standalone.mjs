import { build } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const pages = JSON.parse(await readFile('src/pageMeta.json', 'utf8'));
const brand = 'Kromo Logic';
const escape = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
/** Gives each HTML entry its own title, description and robots rule for crawlers that do not run scripts. */
function withMeta(html, key) {
  const title = escape(pages[key].title.includes(brand) ? pages[key].title : pages[key].title + " | " + brand);
  const description = escape(pages[key].description);
  const content = (source, attribute, value) => source.replace(new RegExp(`(<meta ${attribute} content=")[^"]*(")`), `$1${value}$2`);
  let out = html.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
  out = content(out, 'name="description"', description);
  out = content(out, 'property="og:title"', title);
  out = content(out, 'property="og:description"', description);
  return key === 'admin' ? content(out, 'name="robots"', 'noindex, nofollow').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '') : out;
}

// Classic inline JavaScript and data-URL fonts work under file:// as well as HTTP.
// Keep the regular Vite build for deployment and live development.
const result = await build({
  entryPoints: ['src/main.tsx'],
  outfile: 'preview.js',
  bundle: true,
  splitting: false,
  format: 'iife',
  platform: 'browser',
  target: ['es2022'],
  minify: true,
  write: false,
  legalComments: 'inline',
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.woff2': 'dataurl', '.woff': 'dataurl', '.ttf': 'dataurl', '.jpg': 'dataurl', '.jpeg': 'dataurl', '.png': 'dataurl', '.webp': 'dataurl', '.svg': 'dataurl' }
});
const js = result.outputFiles.find(file => file.path.endsWith('.js'));
const css = result.outputFiles.find(file => file.path.endsWith('.css'));
if (!js || !css) throw new Error('Standalone build needs both JavaScript and CSS output.');
const icon = await readFile('public/favicon.svg', 'utf8');
const html = `<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="robots" content="noindex, nofollow"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="theme-color" content="#020507"><meta name="description" content="${escape(pages.home.description)}"><title>${escape(`${brand} — ${pages.home.title}`)}</title><link rel="icon" href="data:image/svg+xml,${encodeURIComponent(icon)}"><style>${css.text.replace(/<\/style/gi, '<\\/style')}</style></head><body><div id="root"></div><noscript>Enable JavaScript to explore Kromo Logic.</noscript><script>${js.text.replace(/<\/script/gi, '<\\/script')}</script></body></html>`;
await writeFile('preview.html', html);
await mkdir('dist', { recursive: true });
await writeFile('dist/preview.html', html);
console.log(`Standalone preview written to preview.html (${(Buffer.byteLength(html) / 1024 / 1024).toFixed(2)} MB). Open index.html directly or use npm run dev.`);

// Each entry serves the real app over HTTP and the same offline preview under file://.
const sourceEntry = await readFile('index.html', 'utf8');

for (const page of ['services','software','clients','about','contact','admin']) {
  const redirect = `<script>if(location.protocol==='file:'){const p=new URLSearchParams(location.search);p.set('page',${JSON.stringify(page)});location.replace(new URL('./preview.html?'+p.toString()+location.hash,location.href).href)}</script>`;
  const entry = html => html.replace(/<script>if\(location\.protocol===['"]file:['"]\)\{location\.replace\([\s\S]*?<\/script>/, '').replace('<head>', '<head>'+redirect);
  await writeFile(page+'.html', withMeta(entry(sourceEntry), page));

}
