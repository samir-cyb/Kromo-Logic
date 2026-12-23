import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { ArrowDown, ArrowRight, Check, Code2, Megaphone, MessageCircle, Minus, Plus } from 'lucide-react';
import type { Content, Service } from './store';
import { isMarketing } from './marketing';
import { hrefFor } from './navigation';
import { detailsFor } from './catalog';
import { iconMap } from './icons';
import { composeMessage, whatsappLink } from './send';
import { useLang } from './i18n';
import Scene from './HeroScenes';
import './services.css';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const fromHash = (services: Service[]) => {
  const hash = decodeURIComponent(location.hash.slice(1));
  if (hash === 'development' || hash === 'marketing') return services.find(s => isMarketing(s) === (hash === 'marketing'))?.id;
  return services.find(s => s.id === hash)?.id;
};

function Row({ service, open, toggle }: { service: Service; open: boolean; toggle: (id: string, row: HTMLElement) => void }) {
  const { lang, t } = useLang();
  const detail = detailsFor(service, lang);
  const Icon = iconMap[service.id] || Code2;
  const chat = whatsappLink(composeMessage([[t('Service', 'সার্ভিস'), service.title]], t('Hello Kromo Logic, I want to know about this.', 'হ্যালো Kromo Logic, আমি এটা সম্পর্কে জানতে চাই।')));
  return <article className={`need-row${open ? ' is-open' : ''}`} id={service.id} tabIndex={-1}>
    <h3><button type="button" aria-expanded={open} aria-controls={`panel-${service.id}`} onClick={(event: MouseEvent<HTMLButtonElement>) => toggle(service.id, event.currentTarget.closest('article')!)}>
      <span className="need-icon"><Icon size={26} aria-hidden="true" /></span>
      <span className="need-words"><strong>{detail.problem}</strong><small>{t('Service:', 'সার্ভিস:')} {service.title}</small></span>
      <span className="need-toggle" aria-hidden="true">{open ? <Minus size={20} /> : <Plus size={20} />}</span>
    </button></h3>
    <div className="need-panel" id={`panel-${service.id}`} hidden={!open}>
      <div className="need-picture"><Scene id={service.id} /><p>{t('Example picture', 'উদাহরণ ছবি')}</p></div>
      <div className="need-info">
        <p className="need-solution">{service.description}</p>
        <h4>{t('You get', 'আপনি পাবেন')}</h4>
        <ul>{detail.includes.map(item => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
        {detail.example && <p className="need-example"><b>{t('For example:', 'যেমন:')}</b> {detail.example}</p>}
        {detail.goodFor && <p className="need-example"><b>{t('Good for:', 'কাদের জন্য:')}</b> {detail.goodFor}</p>}
        {detail.note && <p className="need-money">{detail.note}</p>}
        <div className="need-actions">
          <a className="button button-whatsapp" href={chat} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />{t('Ask on WhatsApp', 'WhatsApp-এ জিজ্ঞেস করুন')}</a>
          <a className="button kromo-outline" href={hrefFor(`/contact?service=${service.id}`)}>{t('Send a message', 'মেসেজ পাঠান')}<ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  </article>;
}

export default function Services({ content }: { content: Content }) {
  const { t, n } = useLang();
  const [open, setOpen] = useState(() => fromHash(content.services) ?? content.services[0]?.id ?? '');
  useEffect(() => {
    const follow = () => { const id = fromHash(content.services); if (id) setOpen(id); };
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, [content.services]);

  /** Opens one row at a time and keeps the tapped row where the visitor can see it. */
  const toggle = (id: string, row: HTMLElement) => {
    const before = row.getBoundingClientRect().top;
    const opening = open !== id;
    flushSync(() => setOpen(opening ? id : ''));
    window.scrollBy({ top: row.getBoundingClientRect().top - before, behavior: 'instant' });
    if (opening && row.getBoundingClientRect().top > innerHeight * 0.4) row.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
  };

  const jump = (hash: string) => (event: MouseEvent) => {
    const target = document.getElementById(hash);
    if (!target || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    history.replaceState(null, '', `#${hash}`);
    const id = fromHash(content.services);
    if (id) flushSync(() => setOpen(id));
    target.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    if (event.detail === 0) target.focus({ preventScroll: true });
  };

  const groups = [
    { id: 'development', marketing: false, icon: Code2, title: t('I want to build something', 'আমি কিছু বানাতে চাই'), text: t('Website, app, software and help.', 'ওয়েবসাইট, অ্যাপ, সফটওয়্যার ও সাহায্য।') },
    { id: 'marketing', marketing: true, icon: Megaphone, title: t('I want more customers', 'আমি আরও কাস্টমার চাই'), text: t('Facebook, ads and Google.', 'ফেসবুক, বিজ্ঞাপন ও গুগল।') },
  ].filter(group => content.services.some(s => isMarketing(s) === group.marketing));

  const how = [t('Tap your problem', 'আপনার সমস্যায় চাপ দিন'), t('See what you get', 'কী পাবেন দেখুন'), t('Send us a message', 'আমাদের মেসেজ দিন')];
  const chat = whatsappLink(composeMessage([], t('Hello Kromo Logic, I am not sure what I need. Please help me.', 'হ্যালো Kromo Logic, কোনটা দরকার বুঝতে পারছি না। সাহায্য করুন।')));

  return <div className="services-simple">
    <section className="page-lead services-lead">
      <h1 className="page-title"><span className="title-line"><span>{t('What do you need?', 'আপনার কী দরকার?')}</span></span></h1>
      <p className="page-description">{t('Find your problem below. Tap it. We show you the answer.', 'নিচে আপনার সমস্যা খুঁজুন। চাপ দিন। সমাধান দেখুন।')}</p>
      <div className="services-jumps page-actions">{groups.map(group => <a key={group.id} href={`#${group.id}`} onClick={jump(group.id)} className={`jump-${group.id}`}>
        <group.icon size={28} aria-hidden="true" /><span><strong>{group.title}</strong><small>{group.text}</small></span><ArrowDown size={20} aria-hidden="true" />
      </a>)}</div>
      <ol className="how-pick">{how.map((step, i) => <li key={step}><b>{n(i + 1)}</b>{step}</li>)}</ol>
    </section>
    {groups.map(group => <section className={`section need-group group-${group.id}`} id={group.id} tabIndex={-1} key={group.id} aria-labelledby={`${group.id}-title`}>
      <div className="group-title"><span aria-hidden="true"><group.icon size={28} /></span><div><h2 id={`${group.id}-title`}>{group.title}</h2><p>{group.text}</p></div></div>
      <div className="need-list">{content.services.filter(s => isMarketing(s) === group.marketing).map(service => <Row key={service.id} service={service} open={open === service.id} toggle={toggle} />)}</div>
    </section>)}
    <section className="section"><div className="help-card">
      <h2>{t('Not sure what you need?', 'কোনটা দরকার বুঝছেন না?')}</h2>
      <p>{t('No problem. Tell us what is happening in your business. We will choose with you.', 'সমস্যা নেই। আপনার ব্যবসায় কী হচ্ছে বলুন। আমরা একসাথে ঠিক করব।')}</p>
      <div><a className="button button-whatsapp" href={chat} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />{t('Chat on WhatsApp', 'WhatsApp-এ কথা বলুন')}</a><a className="button kromo-outline" href={hrefFor('/contact')}>{t('Send a message', 'মেসেজ পাঠান')}</a></div>
    </div></section>
  </div>;
}
