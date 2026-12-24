import { founders } from './founders';
import type { Lang } from './i18n';
import type { Content } from './store';
import { localizeContent } from './catalog';
import { localizedPath } from './navigation';
import { WHATSAPP_NUMBER } from './siteConfig';
import { projectDetails } from './projectDetails';
import pages from './pageMeta.json';

type Copy = { title: string; description: string };
const meta: Record<string, Copy & { bn?: Copy }> = pages;
export const publicPaths = Object.keys(pages).filter(key => key !== 'admin')
  .map(key => key === 'home' ? '/' : '/' + key);

export function describePage(source: Content, path: string, lang: Lang, origin: string) {
  const content = localizeContent(source, lang);
  const { name, services, software = [] } = content;
  const index = lang === 'bn' ? 1 : 0;
  const project = software.find(item => '/software/' + encodeURIComponent(item.id) === path);
  const detail = project && Object.hasOwn(projectDetails, project.id) ? projectDetails[project.id] : undefined;
  const key = path === '/' ? 'home' : path.slice(1);
  const entry = Object.hasOwn(meta, key) ? meta[key] : undefined;
  const page = entry && lang === 'bn' && entry.bn ? entry.bn : entry;
  const missing = lang === 'bn' ? 'এই পাতা খুঁজে পাওয়া যায়নি' : 'Page not found';
  const subject = project ? [project.title, detail?.title[index]].filter(Boolean).join(' | ') : page?.title ?? missing;
  const title = subject.includes(name) ? subject : subject + ' | ' + name;
  const description = detail?.description[index] ?? project?.summary ?? page?.description ?? missing;
  const visible = publicPaths.includes(path) || Boolean(detail);
  const link = (url: string, language = lang) => origin + localizedPath(url, language);
  const canonical = link(path);
  const tags: Record<string, string> = {
    description,
    robots: visible ? 'index, follow, max-image-preview:large' : 'noindex, nofollow',
    'og:title': title, 'og:description': description, 'og:type': 'website', 'og:site_name': name,
    'og:locale': lang === 'bn' ? 'bn_BD' : 'en_BD',
    'twitter:title': title, 'twitter:description': description, 'twitter:card': 'summary'
  };
  const links: Record<string, string> = {};
  if (!visible) return { title, tags, links, schema: null };
  links.canonical = canonical;
  if (origin) {
    links.en = link(path, 'en');
    links.bn = link(path, 'bn');
    links['x-default'] = links.en;
    tags['og:url'] = canonical;
    tags['og:image'] = tags['twitter:image'] = origin + '/kromo-logic.png';
    tags['og:image:alt'] = tags['twitter:image:alt'] = name;
    if (project?.image.startsWith('/assets/')) {
      tags['og:image'] = tags['twitter:image'] = origin + project.image;
      tags['og:image:alt'] = tags['twitter:image:alt'] = project.title + (index ? '-এর ছবি' : ' screenshot');
      tags['twitter:card'] = 'summary_large_image';
    }
  }
  const orgId = origin + '/#organization';
  const siteId = origin + '/#website';
  // Keep the same person IDs on both language versions of the About page.
  const people = Object.entries(founders).map(([key, person]) => ({
    '@type': 'Person',
    '@id': origin + '/about#' + key,
    name: person.name,
    jobTitle: person.jobTitle,
    worksFor: { '@id': orgId },
    url: person.url,
    sameAs: Object.values(person.profiles),
  }));
  const organization = {
    '@type': 'Organization', '@id': orgId, name, url: origin + '/', logo: origin + '/kromo-logic.png',
    address: { '@type': 'PostalAddress', addressCountry: 'BD' },
    contactPoint: { '@type': 'ContactPoint', telephone: '+' + WHATSAPP_NUMBER, contactType: 'sales', availableLanguage: ['en', 'bn'] },
    founder: people.map(person => path === '/about' ? { '@id': person['@id'] }
      : { '@type': 'Person', '@id': person['@id'], name: person.name })
  };
  const website = {
    '@type': 'WebSite', '@id': siteId, name, url: origin + '/', inLanguage: ['en', 'bn'], publisher: { '@id': orgId }
  };
  const type = path === '/about' ? 'AboutPage' : path === '/contact' ? 'ContactPage'
    : ['/software', '/services', '/clients'].includes(path) ? 'CollectionPage' : 'WebPage';
  const graph: object[] = [organization, website];
  let mainEntity: object | undefined;
  if (project) {
    mainEntity = { '@type': 'CreativeWork', name: project.title, description, creator: { '@id': orgId },
      url: canonical, image: tags['og:image'] };
  } else if (path === '/services' || path === '/software') {
    const items = path === '/services'
      ? services.map(s => ({ '@type': 'Service', name: s.title, description: s.description,
          provider: { '@id': orgId }, url: canonical + '#' + s.id }))
      : software.filter(p => Object.hasOwn(projectDetails, p.id)).map(p => ({
          '@type': 'CreativeWork', name: p.title, url: link('/software/' + p.id) }));
    mainEntity = { '@type': 'ItemList', itemListElement: items.map((item, i) =>
      ({ '@type': 'ListItem', position: i + 1, item })) };
  } else if (path === '/about') {
    mainEntity = { '@id': orgId };
    graph.push(...people);
  }
  if (path !== '/') {
    const crumbs = [{ name: index ? 'প্রথম পাতা' : 'Home', item: link('/') }];
    if (project) crumbs.push({ name: index ? 'আমাদের কাজ' : 'Our work', item: link('/software') });
    crumbs.push({ name: project?.title ?? subject, item: canonical });
    graph.push({ '@type': 'BreadcrumbList', '@id': canonical + '#breadcrumbs',
      itemListElement: crumbs.map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, ...crumb })) });
  }
  graph.push({ '@type': type, '@id': canonical + '#page', name: title, description, url: canonical,
    inLanguage: lang, isPartOf: { '@id': siteId }, mainEntity,
    breadcrumb: path === '/' ? undefined : { '@id': canonical + '#breadcrumbs' } });
  return { title, tags, links, schema: { '@context': 'https://schema.org', '@graph': graph } };
}

export function applyPageMeta(content: Content, path: string, lang: Lang) {
  const offline = location.protocol === 'file:' || location.pathname.endsWith('/preview.html');
  const origin = offline ? '' : document.documentElement.dataset.siteOrigin || location.origin;
  const page = describePage(content, path, lang, origin);
  document.title = page.title;
  const head = document.head;
  head.querySelectorAll('[data-seo], meta[name="description"], meta[name="robots"], meta[property^="og:"], meta[name^="twitter:"], script[type="application/ld+json"]').forEach(node => node.remove());
  const add = (element: HTMLElement) => {
    element.dataset.seo = '';
    head.append(element);
  };
  if (offline) page.tags.robots = 'noindex, nofollow';
  for (const [key, value] of Object.entries(page.tags)) {
    const tag = document.createElement('meta');
    tag.setAttribute(key.startsWith('og:') ? 'property' : 'name', key);
    tag.content = value;
    add(tag);
  }
  if (offline) return;
  for (const [key, href] of Object.entries(page.links)) {
    const link = document.createElement('link');
    link.rel = key === 'canonical' ? 'canonical' : 'alternate';
    if (key !== 'canonical') link.hreflang = key;
    link.href = href;
    add(link);
  }
  if (page.schema) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(page.schema);
    add(script);
  }
}
