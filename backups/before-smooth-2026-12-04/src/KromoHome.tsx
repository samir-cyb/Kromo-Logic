import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Layers3, Megaphone, Workflow } from 'lucide-react';
import type { Content } from './store';
import { hrefFor } from './navigation';
import brandMark from './assets/kromo-mark.svg';

const capabilities = [
  { title: 'Product & platform', detail: 'Business software, apps, and automation', url: '/services#software', icon: Layers3 },
  { title: 'Web & experience', detail: 'Websites and online stores', url: '/services#web', icon: Code2 },
  { title: 'Growth & marketing', detail: 'Content, ads, and search', url: '/services#marketing', icon: Megaphone },
];

export function KromoHero({ content }: { content: Content }) {
  return <>
    <section className="kromo-hero" aria-labelledby="kromo-title">
      <div className="kromo-hero-inner">
        <div className="kromo-hero-copy">
          <h1 className="page-title" id="kromo-title">{content.headline.split('\n').map((line, index) =>
            <span className="title-line" key={index}><span>{line}</span></span>
          )}</h1>
          <p className="page-description">{content.subheading}</p>
          <div className="page-actions">
            <a className="button button-primary" href={hrefFor('/contact')}>Start a project <ArrowUpRight size={18}/></a>
            <a className="button kromo-outline" href={hrefFor('/services')}>Explore solutions <ArrowRight size={17}/></a>
          </div>
        </div>
        <div className="kromo-hero-art" aria-hidden="true">
          <div className="kromo-orbit orbit-outer"/>
          <div className="kromo-orbit orbit-inner"/>
          <img src={brandMark} alt="" width="520" height="470" />
          <div className="orbit-point orbit-point-one"/><div className="orbit-point orbit-point-two"/>
        </div>
      </div>
      <a className="kromo-scroll" href="#solutions"><ArrowDown size={16}/> Explore what we do</a>
    </section>
    <div className="kromo-capabilities" id="solutions" aria-label="Explore our capabilities">
      {capabilities.map(({title,detail,url,icon:Icon})=><a key={title} href={hrefFor(url)} data-kromo-reveal="card">
        <Icon size={24} aria-hidden="true"/><span><strong>{title}</strong><small>{detail}</small></span><ArrowUpRight size={16} aria-hidden="true"/>
      </a>)}
    </div>
  </>;
}

export function WorkspaceLead() {
  return <div className="workspace-lead" data-kromo-reveal="up">
    <span className="workspace-icon"><Workflow size={25} aria-hidden="true"/></span>
    <h2>Give your team a clearer day.</h2>
    <p>Bring your orders, customer enquiries, and daily tasks together. See how a connected workspace could look.</p>
    <a className="simple-link" href={hrefFor('/services#automation')}>Explore automation <ArrowUpRight size={17}/></a>
  </div>;
}
