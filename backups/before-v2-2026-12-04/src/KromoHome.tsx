import { ArrowUpRight, Code2, Layers3, Megaphone, Workflow } from 'lucide-react';
import { hrefFor } from './navigation';

const capabilities = [
  { title: 'Product & platform', detail: 'Business software, apps, and automation', url: '/services#software', icon: Layers3 },
  { title: 'Web & experience', detail: 'Websites and online stores', url: '/services#web', icon: Code2 },
  { title: 'Growth & marketing', detail: 'Content, ads, and search', url: '/services#marketing', icon: Megaphone },
];

export function Capabilities() {
  return <div className="kromo-capabilities" id="solutions" aria-label="Explore our capabilities">
    {capabilities.map(({title,detail,url,icon:Icon})=><a key={title} href={hrefFor(url)} data-kromo-reveal="card">
      <Icon size={24} aria-hidden="true"/><span><strong>{title}</strong><small>{detail}</small></span><ArrowUpRight size={16} aria-hidden="true"/>
    </a>)}
  </div>;
}

export function WorkspaceLead() {
  return <div className="workspace-lead" data-kromo-reveal="up">
    <span className="workspace-icon"><Workflow size={25} aria-hidden="true"/></span>
    <h2>Give your team a clearer day.</h2>
    <p>Bring your orders, customer enquiries, and daily tasks together. See how a connected workspace could look.</p>
    <a className="simple-link" href={hrefFor('/services#automation')}>Explore automation <ArrowUpRight size={17}/></a>
  </div>;
}
