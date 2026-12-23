import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { getRoute, withoutLanguage } from './navigation';

type Location = { path: string; search: string };
const read = (): Location => ({ path: getRoute(), search: location.search });
const PAGES = /^\/(?:$|(?:index|services|software|clients|about|contact)(?:\.html)?\/?$|software\/[^/]+\/?$)/;

/**
 * Swaps pages in place over HTTP, so navigation no longer reloads and re-parses the whole app.
 * Opening the files directly from disk keeps ordinary browser navigation.
 */
export function useRoute(): Location {
  const [current, setCurrent] = useState(read);

  useEffect(() => {
    const pop = () => setCurrent(previous => {
      const next = read();
      return next.path === previous.path && next.search === previous.search ? previous : next;
    });

    const click = (event: MouseEvent) => {
      if (location.protocol === 'file:' || event.defaultPrevented || event.button !== 0) return;
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link || link.target || link.hasAttribute('download')) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || !PAGES.test(withoutLanguage(url.pathname))) return;
      // Admin keeps full page loads, as do intro replays; in-page anchors stay native.
      if (location.pathname.startsWith('/admin') || url.searchParams.has('intro')) return;
      const samePage = url.pathname === location.pathname && url.search === location.search;
      if (samePage && url.hash) return;
      event.preventDefault();
      const swap = () => {
        if (!samePage) history.pushState(null, '', url.pathname + url.search + url.hash);
        flushSync(() => setCurrent(read()));
        if (!url.hash) {
          window.scrollTo({ top: 0, behavior: 'instant' });
          if (!samePage) document.getElementById('main')?.focus({ preventScroll: true });
        }
      };
      if (!samePage && document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(swap);
      else swap();
    };

    window.addEventListener('popstate', pop);
    document.addEventListener('click', click);
    return () => { window.removeEventListener('popstate', pop); document.removeEventListener('click', click); };
  }, []);

  return current;
}
