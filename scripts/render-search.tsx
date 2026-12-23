import { renderToStaticMarkup } from 'react-dom/server';
import { Home } from '../src/Home';
import { LanguageProvider, type Lang } from '../src/i18n';
import { defaults } from '../src/store';
import { describePage, publicPaths } from '../src/seo';
import { localizedPath } from '../src/navigation';

export const paths = [...publicPaths, ...defaults.software!.map(p => '/software/' + p.id)];

export function render(path: string, lang: Lang, origin: string) {
  const { title, tags, links, schema } = describePage(defaults, path, lang, origin);
  const head = renderToStaticMarkup(<>
    <title>{title}</title>
    {Object.entries(tags).map(([key, content]) => key.startsWith('og:')
      ? <meta key={key} data-seo="" property={key} content={content} />
      : <meta key={key} data-seo="" name={key} content={content} />)}
    {Object.entries(links).map(([key, href]) => key === 'canonical'
      ? <link data-seo="" key={key} rel="canonical" href={href} />
      : <link data-seo="" key={key} rel="alternate" hrefLang={key} href={href} />)}
    {schema && <script data-seo="" type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />}
  </>);
  const body = path === '/admin' ? '' : renderToStaticMarkup(
    <LanguageProvider initialLang={lang}><Home content={defaults} path={path} /></LanguageProvider>
  );
  return { head, body, url: localizedPath(path, lang), title };
}
