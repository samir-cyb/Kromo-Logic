import type { Lang } from './i18n';

const directFile = typeof location !== 'undefined' && location.protocol === 'file:';

export function localizedPath(path: string, lang: Lang) {
  return lang === 'bn' && path !== '/admin' ? '/bn' + path : path;
}

export function withoutLanguage(pathname: string) {
  return pathname.replace(/^\/bn(?=\/|$)/, '') || '/';
}

export function hrefFor(path: string, lang: Lang = 'en') {
  if (!directFile) return localizedPath(path, lang);
  const url = new URL(path, location.href);
  const parts = url.pathname.split('/').filter(Boolean);
  const page = parts[0] || 'home';
  if (page === 'home') return './index.html' + url.search + url.hash;
  if (page === 'software' && parts[1]) url.searchParams.set('project', parts[1]);
  return './' + page + '.html' + url.search + url.hash;
}
export const homeHref = hrefFor('/');
export const adminHref = hrefFor('/admin');

export function getRoute() {
  const params = new URLSearchParams(location.search);
  const project = params.get('project');
  const id = project === 'tablemint' ? 'dinevela' : project;
  if (directFile && params.get('view') === 'admin') return '/admin';
  const page = params.get('page') || 'home';
  const path = directFile ? (page === 'home' ? '/' : '/' + page)
    : withoutLanguage(location.pathname).replace(/\/$/, '').replace(/\.html$/, '') || '/';
  if (path === '/software' && id) return '/software/' + encodeURIComponent(id);
  return path === '/index' ? '/' : path;
}

export function safeWebsite(value: string) {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch { return ''; }
}
