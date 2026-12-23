import pages from './pageMeta.json';

type Meta = { title: string; description: string };
const meta = pages as Record<string, Meta>;

/** Keeps the document title, description and robots rule in step with in-place navigation. */
export function applyPageMeta(name: string, path: string) {
  const key = path === '/' ? 'home' : path.startsWith('/software/') ? 'software' : path.slice(1);
  const page = meta[key];
  const title = `${name} — ${page?.title ?? 'Page not found'}`;
  document.title = title;
  const set = (selector: string, value: string) => document.querySelector(selector)?.setAttribute('content', value);
  if (page) {
    set('meta[name="description"]', page.description);
    set('meta[property="og:description"]', page.description);
  }
  set('meta[property="og:title"]', title);
  set('meta[name="robots"]', path === '/admin' || !page ? 'noindex, nofollow' : 'index, follow');
}
