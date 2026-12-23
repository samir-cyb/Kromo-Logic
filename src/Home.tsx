import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Blocks, BriefcaseBusiness, Check, Code2, ExternalLink, FileText, Fingerprint, Github, Globe, GraduationCap, LayoutDashboard, Linkedin, Mail, Megaphone, MessageCircle, MessageSquare, Monitor, Package, Play, Plus, Search, ShieldCheck, Wrench } from 'lucide-react';
import type { Content, Service, Software } from './store';
import { adminHref, safeWebsite } from './navigation';
import { projectDetails } from './projectDetails';
import Intro from './Intro';
import Brand from './Brand';
import Header, { pages } from './Header';
import Chat from './chat/Chat';
import { WorkspaceLead } from './KromoHome';
import HeroDeck from './HeroDeck';
import DeviceStage from './DeviceStage';
import Services from './Services';
import Journey from './Journey';
import { ClientTicker, FounderBackdrop, ReviewSamples, ServiceShowcase } from './Enhancements';
import Contact from './Contact';
import { isMarketing, isPaperwork } from './marketing';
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
  return <div className={`product-cover cover-${product.id}`} aria-hidden="true"><div className="cover-browser"><span /><span /><span /></div><div className="cover-content"><span className="cover-icon"><Icon size={38} /></span><strong>{product.title}</strong><span>{categoryLabel(product.category, lang)}</span></div><div className="cover-base">{t('Built by our team', 'আমরা বানিয়েছি')} <Code2 size={17} /></div></div>;
}

function ProjectCard({ product }: { product: Software }) {
  const { lang, t, hrefFor } = useLang();
  const url = safeWebsite(product.url);
  const detail = hrefFor(`/software/${product.id}`);
  return <article className="software-card tilt-card">
    <a className="product-image-link" href={detail} aria-label={t(`About ${product.title}`, `${product.title} সম্পর্কে`)}><ProductPreview product={product} /></a>
    <div className="software-card-body"><span className="project-category">{categoryLabel(product.category, lang)}</span><h3><a href={detail}>{product.title}</a></h3><p>{product.summary}</p>
      <div className="project-actions"><a href={detail}>{t('See details', 'কাজটা দেখুন')} <Plus size={16} /></a>{url && <a href={url} target="_blank" rel="noreferrer">{t('Open it', 'খুলে দেখুন')} <ExternalLink size={15} /></a>}</div></div>
  </article>;
}

function ServiceCard({ service }: { service: Service }) {
  const { t, hrefFor } = useLang();
  const Icon = iconMap[service.id] || Code2;
  return <a className="service-card tilt-card" href={hrefFor(`/services#${service.id}`)}><Icon size={27} /><h3>{service.title}</h3><p>{service.description}</p><span className="card-link">{t('See more', 'এই কাজটি সম্পর্কে জানুন')} <Plus size={16} /></span></a>;
}

function PageLead({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return <section className="page-lead"><h1 className="page-title">{title.split('\n').map((text, i) => <span className="title-line" key={i}><span>{text}</span></span>)}</h1><p className="page-description">{description}</p>{children}</section>;
}

function CTA() {
  const { t, hrefFor } = useLang();
  const chat = whatsappLink(composeMessage([], t('Hello Kromo Logic, I need help.', 'হ্যালো Kromo Logic, আমার ব্যবসার একটা কাজ নিয়ে কথা বলতে চাই।')));
  return <section className="bottom-cta"><div><h2>{t('What do you need?', 'আপনি কী করতে চান?')}</h2><p>{t('Just tell us. We will explain the next step.', 'আপনার কথাটা লিখে পাঠান। কীভাবে শুরু করবেন, আমরা বুঝিয়ে বলব।')}</p></div>
    <div className="cta-actions"><a className="button button-whatsapp" href={chat} target="_blank" rel="noopener noreferrer">{t('Chat on WhatsApp', 'WhatsApp-এ কথা বলুন')} <MessageCircle size={18} /></a><a className="button button-dark" href={hrefFor('/contact')}>{t('Send a message', 'মেসেজ পাঠান')} <MessageSquare size={18} /></a></div></section>;
}

function HomePage({ content, covered }: { content: Content; covered: boolean }) {
  const { t, hrefFor } = useLang();
  const groups = [
    { key: 'development', marketing: false, icon: Code2, title: t('Build something', 'আপনার কি একটা ওয়েবসাইট বা অ্যাপ লাগবে?'), text: t('Website, app or software.', 'অনলাইনে পণ্য বিক্রি করতে চান? দোকানের হিসাব রাখতে চান? দুই কাজের জন্যই সফটওয়্যার বানাই।'), more: t('See all', 'সব দেখুন') },
    { key: 'marketing', marketing: true, icon: Megaphone, title: t('Get more customers', 'আরও ক্রেতা পেতে চান?'), text: t('Facebook, ads and Google.', 'আপনার ফেসবুক পেজ দেখি। ফেসবুক আর গুগলে বিজ্ঞাপন দিতেও সাহায্য করি।'), more: t('See all', 'সব দেখুন') },
  ];
  return <>
    <HeroDeck content={content} active={!covered} />
    <section className="home-services section light-surface">
      <div className="section-title-row"><h2>{t('What we do.', 'আমরা কী কী কাজ করি?')}</h2><a className="simple-link" href={hrefFor('/services')}>{t('All services', 'সব সেবা দেখুন')} <Plus size={17} /></a></div>
      <p className="section-description">{t('Kromo Logic is a software development and digital marketing team in Bangladesh. We build tools for daily work and help customers find your business online.', 'কেউ অনলাইনে দোকান খুলতে আসেন। কেউ চান আরও মানুষ তাঁর দোকানটা চিনুক। বাংলাদেশে আমাদের দল এই দুই কাজেই সাহায্য করে।')}</p>
      {groups.map(group => <div className={`home-service-group${group.marketing ? ' marketing-service-group' : ''}`} key={group.key}>
        <div className="service-group-title"><group.icon size={23} /><div className="home-area-copy"><h3>{group.title}</h3><p>{group.text}</p></div><a href={hrefFor(`/services#${group.key}`)}>{group.more} <Plus size={15} /></a></div>
        <div className="service-grid">{content.services.filter(s => !isPaperwork(s) && isMarketing(s) === group.marketing).map(s => <ServiceCard key={s.id} service={s} />)}</div>
      </div>)}
    </section>
    <section className="section kromo-workspace"><WorkspaceLead /><DeviceStage ready={!covered} /></section>
    <section className="section kromo-workflow"><ServiceShowcase /></section>
    <section className="section home-work"><div className="section-title-row"><h2>{t('Our real work.', 'আমরা কী বানিয়েছি?')}</h2><a className="simple-link" href={hrefFor('/software')}>{t('See all work', 'সব কাজ দেখুন')} <Plus size={17} /></a></div><p className="section-description">{t('Projects made by our team. Open one and see.', 'নিচে যে কাজটি দেখতে চান, তার নামে চাপুন।')}</p><div className="software-grid">{content.software?.slice(0, 3).map(p => <ProjectCard key={p.id} product={p} />)}</div></section>
    <section className="section process-section"><div className="section-title-row"><h2>{t('Simple steps.', 'কাজ দিলে')}<br />{t('Clear progress.', 'এরপর কী হবে?')}</h2><p>{t('You don’t need technical words. Just tell us what you want.', 'আপনি কী চান, আপনার মতো করে বলুন। এরপর আমরা কী করব, নিচে এক এক করে দেখুন।')}</p></div><Journey /></section>
    <section className="section home-companies"><div className="section-title-row"><h2>{t('Businesses we work with.', 'আমরা কাদের সঙ্গে কাজ করি?')}</h2><BriefcaseBusiness className="section-heading-icon" size={34} aria-hidden="true" /></div><ClientTicker companies={content.companies} /><a className="simple-link" href={hrefFor('/clients')}>{t('About these businesses', 'তাঁদের সম্পর্কে জানুন')} <ArrowUpRight size={16} /></a></section>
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
    <PageLead title={t('Work we\nhave done.', 'আমরা কী কী\nবানিয়েছি?')} description={t('Websites, apps and software made by our team. Open one and see.', 'নিচে আমাদের বানানো ওয়েবসাইট আর অ্যাপ আছে। যেটা দেখতে চান, সেটা খুলুন।')} />
    <section className="section portfolio-section">
      <div className="portfolio-toolbar"><div className="category-filter" aria-label={t('Show by type', 'কোন ধরনের কাজ দেখতে চান?')}>{categories.map(c => <button type="button" aria-pressed={category === c} className={category === c ? 'active' : ''} key={c} onClick={() => setCategory(c)}>{c === 'All' ? t('All', 'সব') : categoryLabel(c, lang)}</button>)}</div>
        <label className="portfolio-search"><Search size={17} /><span className="sr-only">{t('Search', 'খুঁজুন')}</span><input placeholder={t('Search by name', 'কাজের নাম লিখুন')} value={search} onChange={e => setSearch(e.target.value)} /></label></div>
      <div className="software-grid">{filtered.map(p => <ProjectCard key={p.id} product={p} />)}</div>
      {filtered.length === 0 && <div className="empty-state"><Code2 size={38} /><h2>{projects.length ? t('Nothing found.', 'এই নামে কোনো কাজ খুঁজে পাইনি।') : t('New work is coming soon.', 'নতুন কাজ যোগ হলে এখানে দেখতে পাবেন।')}</h2><p>{projects.length ? t('Try another name, or tap All.', 'অন্য কোনো নাম লিখে দেখুন। সব কাজ দেখতে ‘সব’ চাপুন।') : t('Ask us what we are building now.', 'এখন কী বানাচ্ছি, জানতে চাইলে আমাদের মেসেজ দিন।')}</p>{projects.length > 0 && <button type="button" className="button button-primary" onClick={() => { setSearch(''); setCategory('All'); }}>{t('Show everything', 'সব দেখান')}</button>}</div>}
    </section>
    <CTA />
  </>;
}

function SoftwareDetail({ content, id }: { content: Content; id: string }) {
  const { lang, t, hrefFor } = useLang();
  const p = content.software?.find(s => encodeURIComponent(s.id) === id);
  if (!p) return <NotFound />;
  const url = safeWebsite(p.url);
  const detail = Object.hasOwn(projectDetails, p.id) ? projectDetails[p.id] : undefined;
  const related = content.services.find(service => service.id === detail?.service);
  return <>
    <section className="project-detail-top"><a className="simple-link" href={hrefFor('/software')}>{t('Back to our work', 'সব কাজে ফিরে যান')}</a><h1 className="page-title"><span className="title-line"><span>{p.title}</span></span></h1><p className="page-description">{p.summary}</p><div className="page-actions"><span className="project-category">{categoryLabel(p.category, lang)}</span>{url && <a className="button button-primary" href={url} target="_blank" rel="noreferrer">{t('Open it', 'খুলে দেখুন')} <ExternalLink size={17} /></a>}</div></section>
    <section className="section project-detail-content"><div className="project-large-preview"><ProductPreview product={p} /></div><p className="public-preview-caption">{t('A picture of the public page. Some parts need a login.', 'এটা ওয়েবসাইটের বাইরের পাতার ছবি। ভেতরের কিছু পাতা দেখতে নিজের অ্যাকাউন্ট দিয়ে ঢুকতে হয়।')}</p>
      <div className="project-description-block"><div><h2>{t('What it does', 'এটা দিয়ে কী করা যায়?')}</h2>
        {detail && <p>{detail.description[lang === 'bn' ? 1 : 0]}</p>}
        <ul className="check-list">{p.features.map(feature => <li key={feature}><Check size={17} />{feature}</li>)}</ul>
        {related && <a className="simple-link" href={hrefFor('/services#' + related.id)}>{related.title} <ArrowUpRight size={16} /></a>}
      </div><div><h2>{t('Need something like this?', 'আপনার ব্যবসার জন্যও এমন কিছু চান?')}</h2><p>{t('Tell us your need. We can make one for your business.', 'এটা দিয়ে কোন কাজটা করতে চান, আমাদের বলুন। আপনার কাজের মতো করে বানিয়ে দিতে পারি।')}</p><a className="button button-primary" href={hrefFor(`/contact?project=${encodeURIComponent(p.title)}`)}>{t('Talk about it', 'এই কাজ নিয়ে কথা বলুন')} <MessageSquare size={17} /></a></div></div></section>
  </>;
}

function ClientsPage({ content }: { content: Content }) {
  const { t, hrefFor } = useLang();
  const kinds: Record<string, string> = { Client: t('Client', 'আমাদের ক্লায়েন্ট'), Venture: t('Our own venture', 'আমাদের নিজেদের ব্যবসা') };
  return <>
    <PageLead title={t('Businesses we\nwork with.', 'আমরা কাদের সঙ্গে\nকাজ করি?')} description={t('You can visit their websites below.', 'নিচে দেখুন, কোন কোম্পানি কী কাজ করে। ওয়েবসাইটের ঠিকানা দেওয়া থাকলে সেটাও খুলে দেখতে পারবেন।')} />
    <section className="section company-list">{content.companies?.map((company, i) => {
      const url = safeWebsite(company.url);
      return <article className="company-feature tilt-card" key={company.id}><div className={`company-monogram company-tone-${i}`} aria-hidden="true">{company.name.split(' ').map(n => n[0]).slice(0, 2).join('')}</div><div><h2>{company.name}</h2>{kinds[company.kind] && <span className="project-category">{kinds[company.kind]}</span>}<p>{company.description}</p>
        {content.software?.some(p => p.id === company.id) && <div><a className="simple-link" href={hrefFor('/software/' + company.id)}>{t('See our work for', 'আমাদের কাজ দেখুন ·')} {company.name} <ArrowUpRight size={16} /></a></div>}
        {url ? <a className="simple-link" href={url} target="_blank" rel="noreferrer">{t('Visit website', 'ওয়েবসাইট দেখুন')} <ExternalLink size={17} /></a> : <span className="link-coming-soon">{t('Website link coming soon', 'ওয়েবসাইটের ঠিকানা পেলে এখানে দেব।')}</span>}</div></article>;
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
    const name = label === 'website' ? t('Personal website', 'ব্যক্তিগত ওয়েবসাইট') : label;
    return <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={t(`${person}: ${name} (opens in a new tab)`, `${person}: ${name} (নতুন ট্যাবে খুলবে)`)}><Icon size={17} className="profile-icon" aria-hidden="true" />{name}<ExternalLink size={14} aria-hidden="true" /></a>;
  })}</nav>;
}

function AboutPage() {
  const { t } = useLang();
  const founders = [
    { key: 'samir', name: 'Redwan Ahamad Samir', image: samirPortrait, height: 1536, width: 1024, role: t('Co-Founder & Technical Lead', 'সহপ্রতিষ্ঠাতা ও সফটওয়্যার তৈরির দায়িত্বে'), text: t('He builds the websites, apps, software and AI tools. He also tests them and fixes problems.', 'সামির ওয়েবসাইট আর অ্যাপ বানান। এআই দিয়ে বারবার করা কাজ সহজ করেন। অ্যাপ ঠিকমতো চলছে কি না, সেটাও দেখেন।'), focus: t('Building and automation', 'সফটওয়্যার বানান'), icon: Code2, links: <FounderLinks person="Samir" links={samirLinks} /> },
    { key: 'shezan', name: 'Bahadur Zaman Shezan', image: shezanPortrait, height: 1195, width: 896, role: t('Co-Founder & Business Lead', 'সহপ্রতিষ্ঠাতা ও ব্যবসা উন্নয়নের দায়িত্বে'), text: t('He talks with clients and understands what they need. He also looks after plans and marketing.', 'কাজ নিয়ে প্রথমে শেজানের সঙ্গে কথা বলতে পারেন। আপনি কী চান, তিনি শুনবেন। কাজের পরিকল্পনা আর ব্যবসার প্রচারও তিনি দেখেন।'), focus: t('Clients and business growth', 'ক্লায়েন্টের সঙ্গে কথা বলেন'), icon: MessageSquare, links: <FounderLinks person="Shezan" links={shezanLinks} /> },
  ];
  const promises = [
    { key: 'words', icon: Check, title: t('Easy words', 'যে ভাষায় সহজ লাগে, সে ভাষায় বলুন।'), text: t('We explain everything simply, in Bangla or English.', 'আমাদের সঙ্গে বাংলায় বা ইংরেজিতে কথা বলতে পারেন।') },
    { key: 'price', icon: FileText, title: t('Clear price', 'কত টাকা লাগবে?'), text: t('Before we start, you know the work, the price and the time.', 'কী বানাব, কত টাকা লাগবে আর কবে পাবেন, কাজ শুরুর আগেই বলে দিই।') },
    { key: 'help', icon: Wrench, title: t('Help afterwards', 'পরে দরকার হলে কী হবে?'), text: t('We plan the handover and support before the work ends.', 'কাজ হাতে পেলে কীভাবে ব্যবহার করবেন, দেখিয়ে দেব। পরে কোন কাজে সাহায্য পাবেন, আগেই বলে রাখব।') },
  ];
  return <>
    <PageLead title={t('We build it.\nYou grow.', 'আমাদের সঙ্গে\nপরিচিত হোন।')} description={t('We are a small team in Bangladesh. We build your tools and help you find customers.', 'আমরা বাংলাদেশে কাজ করি। দোকান বা অফিসের কাজে লাগে এমন অ্যাপ বানাই। ফেসবুক আর গুগলে আপনার ব্যবসার প্রচারও করি।')} />
    <section className="section founders-section light-surface" aria-labelledby="founders-heading">
      <FounderBackdrop />
      <div className="founders-intro"><h2 id="founders-heading">{t('Two founders.', 'কে কোন')}<br />{t('One team.', 'কাজ করি?')}</h2><p>{t('Samir builds. Shezan talks with clients. Together we turn your need into a clear plan.', 'আমরা দুজনে মিলে এই ব্যবসা শুরু করেছি। সামির সফটওয়্যার বানান। শেজান আপনার সঙ্গে কথা বলেন আর প্রচারের কাজ দেখেন।')}</p></div>
      <div className="founders-grid">{founders.map(f => <article className="founder-card tilt-card" key={f.key}><div className="founder-portrait"><img src={f.image} alt={`${f.name}, ${f.role}`} width={f.width} height={f.height} loading="lazy" decoding="async" /></div><div className="founder-copy"><h3 lang="en">{f.name}</h3><p className="founder-position">{f.role}</p><p>{f.text}</p><div className="founder-focus"><f.icon size={19} aria-hidden="true" /><span>{f.focus}</span></div>{f.links}</div></article>)}</div>
    </section>
    <section className="section about-process"><h2>{t('How we work with you', 'কাজটা কীভাবে হবে?')}</h2><Journey /></section>
    <section className="section about-promises"><h2>{t('What we promise', 'আমাদের কাছ থেকে কী পাবেন?')}</h2><div>{promises.map(p => <article className="promise" key={p.key}><p.icon /><h3>{p.title}</h3><p>{p.text}</p></article>)}</div></section>
    <CTA />
  </>;
}

function NotFound() {
  const { t, hrefFor } = useLang();
  return <section className="section empty-state"><Blocks size={42} /><h1>{t('This page was not found.', 'এই পাতাটা খুঁজে পাওয়া যায়নি।')}</h1><p>{t('Let’s go back home.', 'প্রথম পাতায় গিয়ে আবার বেছে নিতে পারেন।')}</p><a className="button button-primary" href={hrefFor('/')}>{t('Go home', 'প্রথম পাতায় ফিরুন')}</a></section>;
}

export function Home({ content: source, path = '/', search = '' }: { content: Content; path?: string; search?: string }) {
  const { lang, t, hrefFor } = useLang();
  const content = localizeContent(source, lang);
  const root = useRef<HTMLDivElement>(null);
  const [intro, setIntro] = useState(() => { try { return typeof window !== 'undefined' && path === '/' && !matchMedia('(prefers-reduced-motion: reduce)').matches && (!sessionStorage.getItem('orbit-forge:intro:v3') || new URLSearchParams(location.search).get('intro') === '1'); } catch { return false; } });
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

  const chat = whatsappLink(composeMessage([], t('Hello Kromo Logic, I need help.', 'হ্যালো Kromo Logic, আমার ব্যবসার একটা কাজ নিয়ে কথা বলতে চাই।')));
  return <div ref={root} className="site">
    {intro && <Intro name={content.name} reveal={() => setRevealed(true)} done={() => setIntro(false)} />}
    <div inert={intro || undefined}>
      <a className="skip-link" href="#main">{t('Skip to content', 'মূল লেখায় যান')}</a>
      <Header name={content.name} path={path} />
      <main id="main" tabIndex={-1} key={path + search}>{path === '/' ? <HomePage content={content} covered={covered} /> : path === '/services' ? <Services content={content} /> : path === '/software' ? <SoftwarePage content={content} /> : path.startsWith('/software/') ? <SoftwareDetail content={content} id={path.slice(10)} /> : path === '/clients' ? <ClientsPage content={content} /> : path === '/about' ? <AboutPage /> : path === '/contact' ? <Contact content={content} /> : <NotFound />}</main>
      <footer className="site-footer">
        <div className="footer-top">
          <div><Brand name={content.name} /><p>{t('Websites, apps and marketing.', 'আপনার ব্যবসার জন্য ওয়েবসাইট আর অ্যাপ বানাই।')}<br />{t('Made easy for you.', 'ব্যবসার প্রচারেও সাহায্য করি।')}</p></div>
          <div><h3>{t('Pages', 'অন্য পাতায় যান')}</h3>{pages.filter(p => p.url !== '/').map(p => <a key={p.url} href={hrefFor(p.url)}>{p.label[lang === 'bn' ? 1 : 0]}</a>)}</div>
          <div><h3>{t('Contact us', 'যোগাযোগ')}</h3>
            <a href={chat} target="_blank" rel="noopener noreferrer"><MessageCircle size={14} />WhatsApp: <span lang="en">{WHATSAPP_DISPLAY}</span></a>
            <a href={hrefFor('/contact')}><MessageSquare size={14} />{t('Send a message', 'মেসেজ পাঠান')}</a>
            {content.email && <a href={`mailto:${content.email}`}><Mail size={14} />{content.email}</a>}
            <p>{content.location}</p><span>{t('You can talk to us in Bangla.', 'বাংলায় কথা বলতে পারেন।')}</span></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {content.name}</span><div>{path === '/' ? <button type="button" onClick={() => { window.scrollTo({ top: 0, behavior: 'instant' }); setRevealed(false); setIntro(true); }}><Play size={13} />{t('Watch intro again', 'শুরুর গল্পটা আবার দেখুন')}</button> : <a href={hrefFor('/?intro=1')}><Play size={13} />{t('Watch intro again', 'শুরুর গল্পটা আবার দেখুন')}</a>}<a href={adminHref}>Admin</a></div></div>
      </footer>
      {!intro && <Chat />}
    </div>
  </div>;
}
