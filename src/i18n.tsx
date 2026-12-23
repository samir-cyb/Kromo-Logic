import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { hrefFor, localizedPath, withoutLanguage } from './navigation';
import './fonts.css';

export type Lang = 'en' | 'bn';
const KEY = 'kromo:lang';
type Api = { hrefFor: (path: string) => string; lang: Lang; setLang: (next: Lang) => void; t: (en: string, bn: string) => string; n: (value: number) => string };

const digits = '০১২৩৪৫৬৭৮৯';
const banglaNumber = (value: number) => String(value).replace(/\d/g, d => digits[Number(d)]);
const english: Api = { hrefFor, lang: 'en', setLang: () => {}, t: en => en, n: String };
const Context = createContext<Api>(english);

function initial(): Lang {
  try {
    const asked = new URLSearchParams(location.search).get('lang');
    if (asked === 'bn' || asked === 'en') return asked;
    if (location.protocol !== 'file:' && !location.pathname.endsWith('/preview.html')) {
      return withoutLanguage(location.pathname) !== location.pathname ? 'bn' : 'en';
    }
    return localStorage.getItem(KEY) === 'bn' ? 'bn' : 'en';
  } catch { return 'en'; }
}

function keepLanguageInUrl(language: Lang) {
  if (location.protocol === 'file:' || location.pathname.endsWith('/preview.html')) return;
  const url = new URL(location.href);
  url.searchParams.delete('lang');
  url.pathname = localizedPath(withoutLanguage(url.pathname), language);
  if (url.href !== location.href) history.replaceState(history.state, '', url);
}

export function LanguageProvider({ children, initialLang }: { children: ReactNode; initialLang?: Lang }) {
  const [lang, setState] = useState<Lang>(() => initialLang ?? initial());
  useEffect(() => {
    const restore = () => setState(initial());
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    keepLanguageInUrl(lang);
    try { localStorage.setItem(KEY, lang); } catch { /* The choice still works for this visit. */ }
  }, [lang]);
  const setLang = useCallback((next: Lang) => {
    const apply = () => flushSync(() => setState(next));
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(apply);
    else apply();
  }, []);
  const api = useMemo<Api>(() => ({ lang, setLang, hrefFor: path => hrefFor(path, lang), t: (en, bn) => lang === 'bn' ? bn : en, n: lang === 'bn' ? banglaNumber : String }), [lang, setLang]);
  return <Context.Provider value={api}>{children}</Context.Provider>;
}

export const useLang = () => useContext(Context);
