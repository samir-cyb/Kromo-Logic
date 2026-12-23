import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { ArrowDown, ArrowRight, Check, ChevronRight, Code2, FileBadge, ListChecks, Megaphone, MessageCircle, Minus, Plus, Send } from 'lucide-react';
import type { Content, Service } from './store';
import { isMarketing, isPaperwork } from './marketing';
import { detailsFor } from './catalog';
import { iconMap } from './icons';
import { composeMessage, whatsappLink } from './send';
import { useLang } from './i18n';
import Scene from './HeroScenes';
import './services.css';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
type Kind = 'development' | 'marketing' | 'paperwork';
const kindOf = (service: Service): Kind => isPaperwork(service) ? 'paperwork' : isMarketing(service) ? 'marketing' : 'development';
const fromHash = (services: Service[]) => {
  if (typeof location === 'undefined') return;
  const hash = decodeURIComponent(location.hash.slice(1));
  if (hash === 'development' || hash === 'marketing' || hash === 'paperwork') return services.find(s => kindOf(s) === hash)?.id;
  return services.find(s => s.id === hash)?.id;
};

/** A small line drawing for each group. It draws itself slowly, and only while the group is on screen. */
function GroupArt({ kind }: { kind: Kind }) {
  const draw = (d: string, i: number) => <path key={d} d={d} pathLength="1" className="art-draw" style={{ '--i': i } as CSSProperties} />;
  const shapes: Record<Kind, string[]> = {
    development: ['M10 8h76a6 6 0 0 1 6 6v36a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6z', 'M4 20h88', 'M36 30 26 38l10 8', 'M60 30l10 8-10 8', 'M52 28l-4 20'],
    marketing: ['M10 26v14l26 5V21L10 26z', 'M36 21 70 8v50L36 45', 'M16 41l4 14h8l-3-11', 'M80 24c5 5 5 11 0 16', 'M90 17c9 9 9 21 0 30'],
    paperwork: ['M26 6h36l14 14v38H26z', 'M62 6v14h14', 'M36 30h30', 'M36 38h20', 'M38 49l6 6 12-12'],
  };
  return <svg className={`group-art art-${kind}`} viewBox="0 0 100 64" aria-hidden="true" focusable="false">{shapes[kind].map(draw)}</svg>;
}

function LicenseSteps() {
  const { t } = useLang();
  const steps = [
    { icon: MessageCircle, text: t('Tell us about your business', 'আপনি কী ব্যবসা করেন, বলুন।') },
    { icon: ListChecks, text: t('We list the papers you need', 'কোন কোন কাগজ লাগবে, লিখে দেব।') },
    { icon: Send, text: t('We help you apply', 'তারপর আবেদন করতে সাহায্য করব।') },
  ];
  return <ol className="lic-steps">{steps.map((step, i) => <li key={step.text} style={{ '--i': i } as CSSProperties}><span><step.icon size={20} aria-hidden="true" /></span><p>{step.text}</p></li>)}</ol>;
}

function Row({ service, open, toggle }: { service: Service; open: boolean; toggle: (id: string, row: HTMLElement) => void }) {
  const { lang, t, hrefFor } = useLang();
  const detail = detailsFor(service, lang);
  const Icon = iconMap[service.id] || Code2;
  const chat = whatsappLink(composeMessage([[t('Service', 'কাজের ধরন'), service.title]], t('Hello Kromo Logic, I want to know about this.', 'হ্যালো Kromo Logic, এই সেবাটা নিয়ে একটু জানতে চাই।')));
  return <article className={`need-row${open ? ' is-open' : ''}`} id={service.id} tabIndex={-1}>
    <h3><button type="button" aria-expanded={typeof window === 'undefined' || open} aria-controls={`panel-${service.id}`} onClick={(event: MouseEvent<HTMLButtonElement>) => toggle(service.id, event.currentTarget.closest('article')!)}>
      <span className="need-icon"><Icon size={26} aria-hidden="true" /></span>
      <span className="need-words"><strong>{detail.problem}</strong><small>{t('Service:', 'এই কাজে সাহায্য করি:')} {service.title}</small></span>
      <span className="need-toggle" aria-hidden="true">{open ? <Minus size={20} /> : <Plus size={20} />}</span>
    </button></h3>
    <div className="need-panel" id={`panel-${service.id}`} hidden={typeof window !== 'undefined' && !open}>
      <div className="need-picture"><Scene id={service.id} /><p>{t('Example picture', 'নমুনা ছবি')}</p></div>
      <div className="need-info">
        <p className="need-solution">{service.description}</p>
        {service.id === 'licenses' && <LicenseSteps />}
        <h4>{t('You get', 'এই কাজে কী থাকে?')}</h4>
        <ul>{detail.includes.map((item, i) => <li key={item} style={{ '--n': i } as CSSProperties}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
        {detail.example && <p className="need-example"><b>{t('For example:', 'যেমন,')}</b> {detail.example}</p>}
        {detail.goodFor && <p className="need-example"><b>{t('Good for:', 'কাদের কাজে লাগবে?')}</b> {detail.goodFor}</p>}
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
  const { t, n, hrefFor } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(() => fromHash(content.services) ?? content.services[0]?.id ?? '');
  useEffect(() => {
    const follow = () => { const id = fromHash(content.services); if (id) setOpen(id); };
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, [content.services]);

  // Line drawings only move while their group is on screen.
  useEffect(() => {
    const groups = root.current?.querySelectorAll('.need-group');
    if (!groups?.length) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('is-seen', entry.isIntersecting)), { rootMargin: '60px' });
    groups.forEach(group => observer.observe(group));
    return () => observer.disconnect();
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

  const groups: { id: Kind; icon: typeof Code2; title: string; text: string }[] = [
    { id: 'development', icon: Code2, title: t('I want to build something', 'আমার ওয়েবসাইট বা সফটওয়্যার লাগবে।'), text: t('Website, app, software, testing and help.', 'ওয়েবসাইট আর অ্যাপ বানাই। আগে থেকে কোনো অ্যাপ থাকলে চালিয়ে দেখি, কোথায় সমস্যা হচ্ছে।') },
    { id: 'marketing', icon: Megaphone, title: t('I want more customers', 'আমি আরও ক্রেতা পেতে চাই।'), text: t('Facebook, ads and Google.', 'ফেসবুকে পোস্ট দিতে আর বিজ্ঞাপন চালাতে সাহায্য করি। গুগলে আপনার দোকানের তথ্যও ঠিক করে দিই।') },
    { id: 'paperwork', icon: FileBadge, title: t('I need business papers', 'আমার ব্যবসার কাগজপত্র দরকার।'), text: t('Licenses and registrations.', 'ব্যবসার লাইসেন্স করতে বা ব্যবসার নাম নিবন্ধন করতে সাহায্য করি।') },
  ].filter(group => content.services.some(s => kindOf(s) === group.id)) as { id: Kind; icon: typeof Code2; title: string; text: string }[];

  const how = [t('Tap your problem', 'যে কাজটা চান, তাতে চাপুন।'), t('See what you get', 'আমরা কী করব, পড়ে দেখুন।'), t('Send us a message', 'তারপর আমাদের মেসেজ দিন।')];
  const chat = whatsappLink(composeMessage([], t('Hello Kromo Logic, I am not sure what I need. Please help me.', 'হ্যালো, আমার ব্যবসার জন্য কোনটা ভালো হবে, একটু বুঝিয়ে বলবেন?')));

  return <div className="services-simple" ref={root}>
    <section className="page-lead services-lead">
      <h1 className="page-title"><span className="title-line"><span>{t('How can we help your business?', 'কী কাজে সাহায্য চান?')}</span></span></h1>
      <p className="page-description">{t('Choose a service to see what we do, who it helps and what you get.', 'নিচে কয়েকটা কাজের কথা লেখা আছে। আপনার দরকারের সঙ্গে যেটা মেলে, সেটায় চাপুন।')}</p>
      <div className="services-jumps page-actions">{groups.map(group => <a key={group.id} href={`#${group.id}`} onClick={jump(group.id)} className={`jump-${group.id}`}>
        <group.icon size={28} aria-hidden="true" /><span><strong>{group.title}</strong><small>{group.text}</small></span><ArrowDown size={20} aria-hidden="true" />
      </a>)}</div>
      <ol className="how-pick">{how.map((step, i) => <li key={step}><b>{n(i + 1)}</b>{step}{i < how.length - 1 && <ChevronRight className="how-arrow" size={18} aria-hidden="true" />}</li>)}</ol>
    </section>
    {groups.map(group => <section className={`section need-group group-${group.id}`} id={group.id} tabIndex={-1} key={group.id} aria-labelledby={`${group.id}-title`}>
      <div className="group-title"><span aria-hidden="true"><group.icon size={28} /></span><div><h2 id={`${group.id}-title`}>{group.title}</h2><p>{group.text}</p></div><GroupArt kind={group.id} /></div>
      <div className="need-list">{content.services.filter(s => kindOf(s) === group.id).map(service => <Row key={service.id} service={service} open={open === service.id} toggle={toggle} />)}</div>
    </section>)}
    <section className="section"><div className="help-card">
      <h2>{t('Not sure what you need?', 'কোনটা নেবেন বুঝতে পারছেন না?')}</h2>
      <p>{t('No problem. Tell us what is happening in your business. We will choose with you.', 'আপনি কী ব্যবসা করেন আর কোন কাজে অসুবিধা হচ্ছে, বলুন। কী করলে সুবিধা হবে, আমরা বুঝিয়ে বলব।')}</p>
      <div><a className="button button-whatsapp" href={chat} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />{t('Chat on WhatsApp', 'WhatsApp-এ কথা বলুন')}</a><a className="button kromo-outline" href={hrefFor('/contact')}>{t('Send a message', 'মেসেজ পাঠান')}</a></div>
    </div></section>
  </div>;
}
