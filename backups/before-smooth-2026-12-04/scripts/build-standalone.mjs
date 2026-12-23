import { build } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';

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
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="theme-color" content="#020507"><meta name="description" content="Kromo Logic — development and digital marketing for your business."><title>Kromo Logic — Built around your business</title><link rel="icon" href="data:image/svg+xml,${encodeURIComponent(icon)}"><style>${css.text.replace(/<\/style/gi, '<\\/style')}</style></head><body><div id="root"></div><noscript>Enable JavaScript to explore Kromo Logic.</noscript><script>${js.text.replace(/<\/script/gi, '<\\/script')}</script></body></html>`;
await writeFile('preview.html', html);
await mkdir('dist', { recursive: true });
await writeFile('dist/preview.html', html);
// The deployment build also handles double-click opening without file-origin modules.
const indexPath = 'dist/index.html';
try {
  let index = await readFile(indexPath, 'utf8');
  index = index.replace(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g,
    (_, source) => `<script>if(location.protocol!=="file:"){const s=document.createElement("script");s.type="module";s.src=${JSON.stringify(source)};document.head.appendChild(s)}</script>`);
  index = index.replace(/<link rel="modulepreload"[^>]*>/g, '');
  await writeFile(indexPath, index);
} catch (error) { if (error.code !== 'ENOENT') throw error; }
console.log(`Standalone preview written to preview.html (${(Buffer.byteLength(html) / 1024 / 1024).toFixed(2)} MB). Open index.html directly or use npm run dev.`);

// Each entry serves the real app over HTTP and the same offline preview under file://.
const sourceEntry = await readFile('index.html', 'utf8');
const builtEntry = await readFile('dist/index.html', 'utf8');
for (const page of ['services','software','clients','about','contact','admin']) {
  const redirect = `<script>if(location.protocol==='file:'){const p=new URLSearchParams(location.search);p.set('page',${JSON.stringify(page)});location.replace(new URL('./preview.html?'+p.toString()+location.hash,location.href).href)}</script>`;
  const entry = html => html.replace(/<script>if\(location\.protocol===['"]file:['"]\)\{location\.replace\([\s\S]*?<\/script>/, '').replace('<head>', '<head>'+redirect);
  await writeFile(page+'.html', entry(sourceEntry));
  await writeFile('dist/'+page+'.html', entry(builtEntry));
}
