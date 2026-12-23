import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Blocks, BriefcaseBusiness, Check, Code2, ExternalLink, FileText, Fingerprint, Github, Globe, GraduationCap, LayoutDashboard, Linkedin, Mail, Megaphone, MessageCircle, MessageSquare, Monitor, Package, Play, Plus, Search, ShieldCheck, Wrench } from 'lucide-react';
import type { Content, Service, Software } from './store';
import { adminHref, homeHref, hrefFor, safeWebsite } from './navigation';
import Intro from './Intro';
import Brand from './Brand';
import Header, { pages } from './Header';
import { WorkspaceLead } from './KromoHome';
import HeroDeck from './HeroDeck';
import DeviceStage from './DeviceStage';
import Services from './Services';
import Journey from './Journey';
import { ClientTicker, FounderBackdrop, ReviewSamples, ServiceShowcase } from './Enhancements';
import Contact from './Contact';
import { isMarketing } from './marketing';
import { categoryLabel, localizeContent } from './catalog';
import { iconMap } from './icons';
import { composeMessage, whatsappLink } from './send';
import { WHATSAPP_DISPLAY } from './siteConfig';
import { useLang } from './i18n';
import { useReveal } from './reveal';
import samirPortrait from './assets/team/samir.jpg';
import shezanPortrait from './assets/team/shezan.jpeg';
import './reveal.css';
import './i18n.css';
gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ProductPreview({ product }: { product: Software }) {
  const { lang, t } = useLang();
  if (product.image) return <img className="product-image" src={product.image} alt={t(`${product.title} screenshot`, `${product.title}-এর ছবি`)} loading="lazy" />;
  const Icon = product.category === 'Mobile app' ? ShieldCheck : product.category === 'ERP software' ? LayoutDashboard : product.id === 'utsob' ? Package : Monitor;
  return <div className={`product-cover cover-${product.id}`} aria-hidden="true"><div className="cover-browser"><span /><span /><span /></div><div className="cover-content"><span className="cover-icon"><Icon size={38} /></span><strong>{product.title}</strong><span>{categoryLabel(product.category, lang)}</span></div><div className="cover-base">{t('Built by our team', 'আমাদের টিমের তৈরি')} <Code2 size={17} /></div></div>;
}

function ProjectCard({ product }: { product: Software }) {
  const { lang, t } = useLang();
  const url = safeWebsite(product.url);
  const detail = hrefFor(`/software/${product.id}`);
  return <article className="software-card tilt-card">
    <a className="product-image-link" href={detail} aria-label={t(`About ${product.title}`, `${product.title} সম্পর্কে`)}><ProductPreview product={product} /></a>
    <div className="software-card-body"><span className="project-category">{categoryLabel(product.category, lang)}</span><h3><a href={detail}>{product.title}</a></h3><p>{product.summary}</p>
      <div className="project-actions"><a href={detail}>{t('See details', 'বিস্তারিত দেখুন')} <Plus size={16} /></a>{url && <a href={url} target="_blank" rel="noreferrer">{t('Open it', 'খুলে দেখুন')} <ExternalLink size={15} /></a>}</div></div>
  </article>;
}

function ServiceCard({ service }: { service: Service }) {
  const { t } = useLang();
  const Icon = iconMap[service.id] || Code2;
  return <a className="service-card tilt-card" href={hrefFor(`/services#${service.id}`)}><Icon size={27} /><h3>{service.title}</h3><p>{service.description}</p><span className="card-link">{t('See more', 'আরও দেখুন')} <Plus size={16} /></span></a>;
}

function PageLead({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return <section className="page-lead"><h1 className="page-title">{title.split('\n').map((text, i) => <span className="title-line" key={i}><span>{text}</span></span>)}</h1><p className="page-description">{description}</p>{children}</section>;
}

function CTA() {
  const { t } = useLang();
  const chat = whatsappLink(composeMessage([], t('Hello Kromo Logic, I need help.', 'হ্যালো Kromo Logic, আমার সাহায্য দরকার।')));
  return <section className="bottom-cta"><div><h2>{t('What do you need?', 'আপনার কী দরকার?')}</h2><p>{t('Just tell us. We will explain the next step.', 'শুধু বলুন। পরের ধাপ আমরা বুঝিয়ে দেব।')}</p></div>
    <div className="cta-actions"><a className="button button-whatsapp" href={chat} target="_blank" rel="noopener noreferrer">{t('Chat on WhatsApp', 'WhatsApp-এ কথা বলুন')} <MessageCircle size={18} /></a><a className="button button-dark" href={hrefFor('/contact')}>{t('Send a message', 'মেসেজ পাঠান')} <MessageSquare size={18} /></a></div></section>;
}

function HomePage({ content, covered }: { content: Content; covered: boolean }) {
  const { t } = useLang();
  const groups = [
    { key: 'development', marketing: false, icon: Code2, title: t('Build something', 'কিছু বানাতে চান'), text: t('Website, app or software.', 'ওয়েবসাইট, অ্যাপ বা সফটওয়্যার।'), more: t('See all', 'সব দেখুন') },
    { key: 'marketing', marketing: true, icon: Megaphone, title: t('Get more customers', 'আরও কাস্টমার চান'), text: t('Facebook, ads and Google.', 'ফেসবুক, বিজ্ঞাপন ও গুগল।'), more: t('See all', 'সব দেখুন') },
  ];
  return <>
    <HeroDeck content={content} active={!covered} />
    <section className="home-services section light-surface">
      <div className="section-title-row"><h2>{t('What we do.', 'আমরা যা করি।')}</h2><a className="simple-link" href={hrefFor('/services')}>{t('All services', 'সব সার্ভিস')} <Plus size={17} /></a></div>
      <p className="section-description">{t('One team for two things: we build your tools, and we help people find you.', 'এক টিমে দুই কাজ: আপনার জিনিস বানাই, আর কাস্টমার পেতে সাহায্য করি।')}</p>
      {groups.map(group => <div className={`home-service-group${group.marketing ? ' marketing-service-group' : ''}`} key={group.key}>
        <div className="service-group-title"><group.icon size={23} /><div className="home-area-copy"><h3>{group.title}</h3><p>{group.text}</p></div><a href={hrefFor(`/services#${group.key}`)}>{group.more} <Plus size={15} /></a></div>
        <div className="service-grid">{content.services.filter(s => isMarketing(s) === group.marketing).map(s => <ServiceCard key={s.id} service={s} />)}</div>
      </div>)}
    </section>
    <section className="section kromo-workspace"><WorkspaceLead /><DeviceStage ready={!covered} /></section>
    <section className="section kromo-workflow"><ServiceShowcase /></section>
    <section className="section home-work"><div className="section-title-row"><h2>{t('Our real work.', 'আমাদের আসল কাজ।')}</h2><a className="simple-link" href={hrefFor('/software')}>{t('See all work', 'সব কাজ দেখুন')} <Plus size={17} /></a></div><p className="section-description">{t('Projects made by our team. Open one and see.', 'আমাদের টিমের বানানো প্রজেক্ট। খুলে দেখুন।')}</p><div className="software-grid">{content.software?.slice(0, 3).map(p => <ProjectCard key={p.id} product={p} />)}</div></section>
    <section className="section process-section"><div className="section-title-row"><h2>{t('Simple steps.', 'সহজ ধাপ।')}<br />{t('Clear progress.', 'পরিষ্কার অগ্রগতি।')}</h2><p>{t('You don’t need technical words. Just tell us what you want.', 'টেকনিক্যাল শব্দ জানার দরকার নেই। শুধু বলুন কী চান।')}</p></div><Journey /></section>
    <section className="section home-companies"><div className="section-title-row"><h2>{t('Businesses we work with.', 'যাদের সাথে আমাদের কাজ।')}</h2><BriefcaseBusiness className="section-heading-icon" size={34} aria-hidden="true" /></div><ClientTicker companies={content.companies} /><a className="simple-link" href={hrefFor('/clients')}>{t('About these businesses', 'এই ব্যবসাগুলো সম্পর্কে')} <ArrowUpRight size={16} /></a></section>
    <ReviewSamples />
    <CTA />
  </>;
}

function SoftwarePage({ content }: { content: Content }) {
  const { lang, t } = useLang();
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const projects = content.software || [];
  const categories = ['All', ...new Set(projects.map(p => p.category))];
  const filtered = projects.filter(p => (category === 'All' || p.category === category) && `${p.title} ${p.summary}`.toLowerCase().includes(search.trim().toLowerCase()));
  return <>
    <PageLead title={t('Work we\nhave done.', 'আমরা যা\nবানিয়েছি।')} description={t('Websites, apps and software made by our team. Open one and see.', 'আমাদের টিমের বানানো ওয়েবসাইট, অ্যাপ ও সফটওয়্যার। খুলে দেখুন।')} />
    <section className="section portfolio-section">
      <div className="portfolio-toolbar"><div className="category-filter" aria-label={t('Show by type', 'ধরন অনুযায়ী দেখুন')}>{categories.map(c => <button type="button" aria-pressed={category === c} className={category === c ? 'active' : ''} key={c} onClick={() => setCategory(c)}>{c === 'All' ? t('All', 'সব') : categoryLabel(c, lang)}</button>)}</div>
        <label className="portfolio-search"><Search size={17} /><span className="sr-only">{t('Search', 'খুঁজুন')}</span><input placeholder={t('Search by name', 'নাম দিয়ে খুঁজুন')} value={search} onChange={e => setSearch(e.target.value)} /></label></div>
      <div className="software-grid">{filtered.map(p => <ProjectCard key={p.id} product={p} />)}</div>
      {filtered.length === 0 && <div className="empty-state"><Code2 size={38} /><h2>{projects.length ? t('Nothing found.', 'কিছু পাওয়া যায়নি।') : t('New work is coming soon.', 'নতুন কাজ শীঘ্রই আসছে।')}</h2><p>{projects.length ? t('Try another name, or tap All.', 'অন্য নাম লিখুন, অথবা “সব” চাপুন।') : t('Ask us what we are building now.', 'এখন কী বানাচ্ছি তা জানতে চাইলে বলুন।')}</p>{projects.length > 0 && <button type="button" className="button button-primary" onClick={() => { setSearch(''); setCategory('All'); }}>{t('Show everything', 'সব দেখান')}</button>}</div>}
    </section>
    <CTA />
  </>;
}

function SoftwareDetail({ content, id }: { content: Content; id: string }) {
  const { lang, t } = useLang();
  const p = content.software?.find(s => s.id === decodeURIComponent(id));
  if (!p) return <NotFound />;
  const url = safeWebsite(p.url);
  return <>
    <section className="project-detail-top"><a className="simple-link" href={hrefFor('/software')}>{t('Back to our work', 'সব কাজে ফিরে যান')}</a><h1 className="page-title"><span className="title-line"><span>{p.title}</span></span></h1><p className="page-description">{p.summary}</p><div className="page-actions"><span className="project-category">{categoryLabel(p.category, lang)}</span>{url && <a className="button button-primary" href={url} target="_blank" rel="noreferrer">{t('Open it', 'খুলে দেখুন')} <ExternalLink size={17} /></a>}</div></section>
    <section className="section project-detail-content"><div className="project-large-preview"><ProductPreview product={p} /></div><p className="public-preview-caption">{t('A picture of the public page. Some parts need a login.', 'পাবলিক পেজের ছবি। কিছু অংশে লগইন লাগে।')}</p>
      <div className="project-description-block"><div><h2>{t('What it does', 'এটা কী করে')}</h2><ul className="check-list">{p.features.map(feature => <li key={feature}><Check size={17} />{feature}</li>)}</ul></div><div><h2>{t('Need something like this?', 'এরকম কিছু দরকার?')}</h2><p>{t('Tell us your need. We can make one for your business.', 'আপনার দরকার বলুন। আপনার ব্যবসার জন্য বানিয়ে দিতে পারি।')}</p><a className="button button-primary" href={hrefFor(`/contact?project=${encodeURIComponent(p.title)}`)}>{t('Talk about it', 'এটা নিয়ে কথা বলুন')} <MessageSquare size={17} /></a></div></div></section>
  </>;
}

function ClientsPage({ content }: { content: Content }) {
  const { t } = useLang();
  const kinds: Record<string, string> = { Client: t('Client', 'ক্লায়েন্ট'), Venture: t('Our own venture', 'আমাদের নিজের উদ্যোগ') };
  return <>
    <PageLead title={t('Businesses we\nwork with.', 'যাদের সাথে\nআমাদের কাজ।')} description={t('You can visit their websites below.', 'নিচে তাদের ওয়েবসাইট দেখতে পারেন।')} />
    <section className="section company-list">{content.companies?.map((company, i) => {
      const url = safeWebsite(company.url);
      return <article className="company-feature tilt-card" key={company.id}><div className={`company-monogram company-tone-${i}`} aria-hidden="true">{company.name.split(' ').map(n => n[0]).slice(0, 2).join('')}</div><div><h2>{company.name}</h2>{kinds[company.kind] && <span className="project-category">{kinds[company.kind]}</span>}<p>{company.description}</p>{url ? <a className="simple-link" href={url} target="_blank" rel="noreferrer">{t('Visit website', 'ওয়েবসাইট দেখুন')} <ExternalLink size={17} /></a> : <span className="link-coming-soon">{t('Website link coming soon', 'ওয়েবসাইট লিংক শীঘ্রই আসবে')}</span>}</div></article>;
    })}</section>
    <CTA />
  </>;
}

type Link = [typeof Globe, string, string];
const samirLinks: Link[] = [[Globe, 'website', 'https://samir-cyb.github.io/Redwan-Ahamad-Samir/'], [Linkedin, 'LinkedIn', 'https://www.linkedin.com/in/ras200/'], [Github, 'GitHub', 'https://github.com/samir-cyb'], [GraduationCap, 'Google Scholar', 'https://scholar.google.com/citations?hl=en&user=vkjEBMgAAAAJ'], [Fingerprint, 'ORCID', 'https://orcid.org/0009-0008-3446-0845']];
const shezanLinks: Link[] = [[Globe, 'website', 'https://portfolio-nu-lyart-j22uilong5.vercel.app/'], [Linkedin, 'LinkedIn', 'https://www.linkedin.com/in/bahadur-zamn-shezan-633141261/'], [Github, 'GitHub', 'https://github.com/BzShezan'], [GraduationCap, 'Google Scholar', 'https://scholar.google.com/citations?user=17FIic0AAAAJ']];

function FounderLinks({ person, links }: { person: string; links: Link[] }) {
  const { t } = useLang();
  return <nav className="founder-links" aria-label={t(`${person}'s links`, `${person}-এর লিংক`)}>{links.map(([Icon, label, url]) => {
    const name = label === 'website' ? t('Personal website', 'নিজের ওয়েবসাইট') : label;
    return <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={t(`${person}: ${name} (opens in a new tab)`, `${person}: ${name} (নতুন ট্যাবে খুলবে)`)}><Icon size={17} className="profile-icon" aria-hidden="true" />{name}<ExternalLink size={14} aria-hidden="true" /></a>;
  })}</nav>;
}

function AboutPage() {
  const { t } = useLang();
  const founders = [
    { key: 'samir', name: 'Redwan Ahamad Samir', image: samirPortrait, height: 1536, width: 1024, role: t('Co-Founder & Technical Lead', 'সহ-প্রতিষ্ঠাতা ও টেকনিক্যাল প্রধান'), text: t('He builds the websites, apps, software and AI tools. He also tests them and fixes problems.', 'ওয়েবসাইট, অ্যাপ, সফটওয়্যার আর AI টুল বানান। পরীক্ষা করেন, সমস্যা ঠিক করেন।'), focus: t('Building and automation', 'তৈরি ও অটোমেশন'), icon: Code2, links: <FounderLinks person="Samir" links={samirLinks} /> },
    { key: 'shezan', name: 'Bahadur Zaman Shezan', image: shezanPortrait, height: 1195, width: 896, role: t('Co-Founder & Business Lead', 'সহ-প্রতিষ্ঠাতা ও ব্যবসা প্রধান'), text: t('He talks with clients and understands what they need. He also looks after plans and marketing.', 'ক্লায়েন্টের সাথে কথা বলেন, দরকার বোঝেন। প্ল্যান আর মার্কেটিং দেখেন।'), focus: t('Clients and business growth', 'ক্লায়েন্ট ও ব্যবসা বৃদ্ধি'), icon: MessageSquare, links: <FounderLinks person="Shezan" links={shezanLinks} /> },
  ];
  const promises = [
    { key: 'words', icon: Check, title: t('Easy words', 'সহজ কথা'), text: t('We explain everything simply, in Bangla or English.', 'বাংলা বা ইংরেজিতে সবকিছু সহজ করে বুঝিয়ে দিই।') },
    { key: 'price', icon: FileText, title: t('Clear price', 'পরিষ্কার দাম'), text: t('Before we start, you know the work, the price and the time.', 'শুরুর আগেই জানবেন কী কাজ, কত দাম, কত সময়।') },
    { key: 'help', icon: Wrench, title: t('Help afterwards', 'পরেও সাহায্য'), text: t('We plan the handover and support before the work ends.', 'কাজ শেষের আগেই বুঝিয়ে দেওয়া আর সাপোর্ট ঠিক করি।') },
  ];
  return <>
    <PageLead title={t('We build it.\nYou grow.', 'আমরা বানাই।\nআপনি এগিয়ে যান।')} description={t('We are a small team in Bangladesh. We build your tools and help you find customers.', 'আমরা বাংলাদেশের একটি ছোট টিম। আপনার জিনিস বানাই, কাস্টমার পেতে সাহায্য করি।')} />
    <section className="section founders-section light-surface" aria-labelledby="founders-heading">
      <FounderBackdrop />
      <div className="founders-intro"><h2 id="founders-heading">{t('Two founders.', 'দুই প্রতিষ্ঠাতা।')}<br />{t('One team.', 'এক টিম।')}</h2><p>{t('Samir builds. Shezan talks with clients. Together we turn your need into a clear plan.', 'সামির বানান। শেজান ক্লায়েন্ট দেখেন। দুজনে মিলে আপনার দরকারকে পরিষ্কার প্ল্যান বানাই।')}</p></div>
      <div className="founders-grid">{founders.map(f => <article className="founder-card tilt-card" key={f.key}><div className="founder-portrait"><img src={f.image} alt={`${f.name}, ${f.role}`} width={f.width} height={f.height} loading="lazy" decoding="async" /></div><div className="founder-copy"><h3 lang="en">{f.name}</h3><p className="founder-position">{f.role}</p><p>{f.text}</p><div className="founder-focus"><f.icon size={19} aria-hidden="true" /><span>{f.focus}</span></div>{f.links}</div></article>)}</div>
    </section>
    <section className="section about-process"><h2>{t('How we work with you', 'আমরা যেভাবে কাজ করি')}</h2><Journey /></section>
    <section className="section about-promises"><h2>{t('What we promise', 'আমাদের কথা')}</h2><div>{promises.map(p => <article className="promise" key={p.key}><p.icon /><h3>{p.title}</h3><p>{p.text}</p></article>)}</div></section>
    <CTA />
  </>;
}

function NotFound() {
  const { t } = useLang();
  return <section className="section empty-state"><Blocks size={42} /><h1>{t('This page was not found.', 'পেজটি পাওয়া যায়নি।')}</h1><p>{t('Let’s go back home.', 'চলুন হোমে ফিরে যাই।')}</p><a className="button button-primary" href={homeHref}>{t('Go home', 'হোমে যান')}</a></section>;
}

export function Home({ content: source, path = '/', search = '' }: { content: Content; path?: string; search?: string }) {
  const { lang, t } = useLang();
  const content = localizeContent(source, lang);
  const root = useRef<HTMLDivElement>(null);
  const [intro, setIntro] = useState(() => { try { return path === '/' && !matchMedia('(prefers-reduced-motion: reduce)').matches && (!sessionStorage.getItem('orbit-forge:intro:v3') || new URLSearchParams(location.search).get('intro') === '1'); } catch { return false; } });
  // The page starts its entrance while the intro curtain is still lifting, so there is no seam between them.
  const [revealed, setRevealed] = useState(false);
  const covered = intro && !revealed;

  useReveal(root, path + search, !covered);

  useGSAP(() => {
    if (covered) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const find = (selector: string) => gsap.utils.toArray<HTMLElement>(selector, root.current);
      const lines = find('.page-title .title-line>span'), copy = find('.page-description,.page-actions');
      if (lines.length) gsap.from(lines, { yPercent: 110, rotationX: 12, duration: 1.05, stagger: .1, ease: 'expo.out' });
      if (copy.length) gsap.from(copy, { y: 22, opacity: 0, duration: .85, stagger: .1, ease: 'power3.out', clearProps: 'transform,opacity' });
      const loops: gsap.core.Tween[] = [];
      find('.founder-wash,.founder-float,.device-note').forEach((element, i) => {
        const tween = gsap.to(element, { y: i % 2 ? 16 : -16, x: i % 2 ? 8 : -8, rotation: i % 2 ? 3 : -3, duration: 4 + i * .35, ease: 'sine.inOut', repeat: -1, yoyo: true, paused: true });
        loops.push(tween);
        ScrollTrigger.create({ trigger: element.closest('.founders-section,.hero-device') || element, start: 'top bottom', end: 'bottom top', onToggle: self => { if (self.isActive && !document.hidden) tween.play(); else tween.pause(); } });
      });
      const visibility = () => { loops.forEach(tween => { const box = (tween.targets()[0] as HTMLElement).getBoundingClientRect(); tween.paused(document.hidden || box.bottom < 0 || box.top > innerHeight); }); };
      document.addEventListener('visibilitychange', visibility);
      return () => document.removeEventListener('visibilitychange', visibility);
    });
    mm.add('(pointer:fine) and (prefers-reduced-motion: no-preference)', () => {
      const cleanups: (() => void)[] = [];
      gsap.utils.toArray<HTMLElement>('.tilt-card', root.current).forEach(card => {
        let rect: DOMRect;
        const options = { duration: .6, ease: 'power3.out' };
        const rx = gsap.quickTo(card, 'rotationX', options), ry = gsap.quickTo(card, 'rotationY', options), lift = gsap.quickTo(card, 'y', options);
        gsap.set(card, { transformPerspective: 1000 });
        const enter = () => { rect = card.getBoundingClientRect(); lift(-4); card.dataset.tiltActive = 'true'; };
        const move = (e: PointerEvent) => { if (!rect) return; rx(-((e.clientY - rect.top) / rect.height - .5) * 5); ry(((e.clientX - rect.left) / rect.width - .5) * 7); };
        const leave = () => { rx(0); ry(0); lift(0); delete card.dataset.tiltActive; };
        card.addEventListener('pointerenter', enter); card.addEventListener('pointermove', move); card.addEventListener('pointerleave', leave);
        cleanups.push(() => { card.removeEventListener('pointerenter', enter); card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave); });
      });
      return () => cleanups.forEach(fn => fn());
    });
    void document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, { scope: root, dependencies: [covered, path, search], revertOnUpdate: true });

  // Text length changes with the language, so scroll positions must be measured again.
  useEffect(() => { const frame = requestAnimationFrame(() => ScrollTrigger.refresh()); return () => cancelAnimationFrame(frame); }, [lang]);
  useEffect(() => { if (!location.hash) return; const timer = window.setTimeout(() => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: 'instant' }), 150); return () => clearTimeout(timer); }, [path, search]);

  const chat = whatsappLink(composeMessage([], t('Hello Kromo Logic, I need help.', 'হ্যালো Kromo Logic, আমার সাহায্য দরকার।')));
  return <div ref={root} className="site">
    {intro && <Intro name={content.name} reveal={() => setRevealed(true)} done={() => setIntro(false)} />}
    <div inert={intro || undefined}>
      <a className="skip-link" href="#main">{t('Skip to content', 'মূল অংশে যান')}</a>
      <Header name={content.name} path={path} />
      <main id="main" tabIndex={-1} key={path + search}>{path === '/' ? <HomePage content={content} covered={covered} /> : path === '/services' ? <Services content={content} /> : path === '/software' ? <SoftwarePage content={content} /> : path.startsWith('/software/') ? <SoftwareDetail content={content} id={path.slice(10)} /> : path === '/clients' ? <ClientsPage content={content} /> : path === '/about' ? <AboutPage /> : path === '/contact' ? <Contact content={content} /> : <NotFound />}</main>
      <footer className="site-footer">
        <div className="footer-top">
          <div><Brand name={content.name} /><p>{t('Websites, apps and marketing.', 'ওয়েবসাইট, অ্যাপ ও মার্কেটিং।')}<br />{t('Made easy for you.', 'আপনার জন্য সহজ করে।')}</p></div>
          <div><h3>{t('Pages', 'পেজ')}</h3>{pages.filter(p => p.url !== '/').map(p => <a key={p.url} href={hrefFor(p.url)}>{p.label[lang === 'bn' ? 1 : 0]}</a>)}</div>
          <div><h3>{t('Contact us', 'যোগাযোগ')}</h3>
            <a href={chat} target="_blank" rel="noopener noreferrer"><MessageCircle size={14} />WhatsApp: <span lang="en">{WHATSAPP_DISPLAY}</span></a>
            <a href={hrefFor('/contact')}><MessageSquare size={14} />{t('Send a message', 'মেসেজ পাঠান')}</a>
            {content.email && <a href={`mailto:${content.email}`}><Mail size={14} />{content.email}</a>}
            <p>{content.location}</p><span>{t('You can talk to us in Bangla.', 'বাংলায় কথা বলতে পারেন।')}</span></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {content.name}</span><div>{path === '/' ? <button type="button" onClick={() => { window.scrollTo({ top: 0, behavior: 'instant' }); setRevealed(false); setIntro(true); }}><Play size={13} />{t('Watch intro again', 'শুরুর ভিডিও আবার দেখুন')}</button> : <a href={hrefFor('/?intro=1')}><Play size={13} />{t('Watch intro again', 'শুরুর ভিডিও আবার দেখুন')}</a>}<a href={adminHref}>Admin</a></div></div>
      </footer>
    </div>
  </div>;
}
