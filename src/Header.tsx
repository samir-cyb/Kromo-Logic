import { useLayoutEffect, useRef } from 'react';
import { BriefcaseBusiness, Code2, Home as HomeIcon, LayoutGrid, MessageCircle, Send, Users } from 'lucide-react';
import Brand from './Brand';
import { composeMessage, whatsappLink } from './send';
import { useLang } from './i18n';
import './header.css';

export const pages = [
  { url: '/', icon: HomeIcon, label: ['Home', 'প্রথম পাতা'], short: ['Home', 'শুরু'] },
  { url: '/services', icon: LayoutGrid, label: ['Services', 'আমাদের সেবা'], short: ['Services', 'সেবা'] },
  { url: '/software', icon: Code2, label: ['Our work', 'আমাদের কাজ'], short: ['Work', 'কাজ'] },
  { url: '/clients', icon: BriefcaseBusiness, label: ['Clients', 'যাঁদের কাজ করি'], short: ['Clients', 'ক্লায়েন্ট'] },
  { url: '/about', icon: Users, label: ['About us', 'আমাদের কথা'], short: ['About', 'পরিচিতি'] },
] as const;

const isCurrent = (path: string, url: string) => path === url || (url === '/software' && path.startsWith('/software/'));


export function LanguageToggle() {
  const { lang, setLang } = useLang();
  return <div className={`lang-toggle is-${lang}`} role="group" aria-label={lang === 'bn' ? 'ভাষা বেছে নিন' : 'Choose language'}>
    <i aria-hidden="true" />
    <button type="button" lang="en" aria-pressed={lang === 'en'} onClick={() => setLang('en')} aria-label="English">EN</button>
    <button type="button" lang="bn" aria-pressed={lang === 'bn'} onClick={() => setLang('bn')}>বাংলা</button>
  </div>;
}

export default function Header({ name, path }: { name: string; path: string }) {
  const { lang, t, hrefFor } = useLang();
  const language = lang === 'bn' ? 1 : 0;
  const nav = useRef<HTMLElement>(null), glide = useRef<HTMLElement>(null);
  const place = (target?: Element | null) => {
    const marker = glide.current, link = (target ?? nav.current?.querySelector('[aria-current=page]')) as HTMLElement | null;
    if (!marker) return;
    if (!link) { marker.style.opacity = '0'; return; }
    marker.style.opacity = '1';
    marker.style.width = `${link.offsetWidth}px`;
    marker.style.transform = `translateX(${link.offsetLeft}px)`;
  };

  // The highlight slides to the current page, and follows the pointer while it is over the menu.
  useLayoutEffect(() => {
    place();
    const frame = requestAnimationFrame(() => glide.current?.classList.add('is-set'));
    const resize = new ResizeObserver(() => place());
    if (nav.current) resize.observe(nav.current);
    void document.fonts.ready.then(() => place());
    return () => { cancelAnimationFrame(frame); resize.disconnect(); };
  }, [path, lang]);

  const chat = whatsappLink(composeMessage([], t('Hello Kromo Logic, I need help.', 'হ্যালো Kromo Logic, আমার ব্যবসার একটা কাজ নিয়ে কথা বলতে চাই।')));

  return <>
    <header className="topbar">
      <Brand name={name} animated />
      <nav className="main-nav" ref={nav} aria-label={t('Main menu', 'প্রধান মেনু')} onPointerLeave={() => place()}>
        <i className="nav-glide" ref={glide} aria-hidden="true" />
        {pages.map(({ url, icon: Icon, label }) => <a key={url} href={hrefFor(url)} aria-current={isCurrent(path, url) ? 'page' : undefined} onPointerEnter={event => place(event.currentTarget)}>
          <Icon size={17} aria-hidden="true" /><span>{label[language]}</span>
        </a>)}
      </nav>
      <div className="topbar-tools">
        <LanguageToggle />
        <a className="topbar-chat" href={chat} target="_blank" rel="noopener noreferrer" aria-label={t('Chat on WhatsApp', 'WhatsApp-এ কথা বলুন')} title="WhatsApp"><MessageCircle size={20} /></a>
        <a className="topbar-contact" href={hrefFor('/contact')} aria-current={path === '/contact' ? 'page' : undefined}><Send size={16} aria-hidden="true" /><span>{t('Contact us', 'যোগাযোগ')}</span></a>
      </div>
      <i className="scroll-progress" aria-hidden="true" />
    </header>
    <nav className="tab-bar" aria-label={t('Quick menu', 'পাতার মেনু')}>
      {pages.map(({ url, icon: Icon, short }) => <a key={url} href={hrefFor(url)} aria-current={isCurrent(path, url) ? 'page' : undefined}>
        <span><Icon size={20} aria-hidden="true" /></span><b>{short[language]}</b>
      </a>)}
    </nav>
  </>;
}
