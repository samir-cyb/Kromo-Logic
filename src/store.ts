import { marketingServices } from './marketing';
import { companyInfo, defaultCopy, projectInfo, serviceInfo } from './catalog';
import { earlierCompanies, earlierProjects, earlierServices } from './legacyCopy';
import utsobImage from './assets/projects/utsobx.jpg';
import justiceImage from './assets/projects/justicelink.jpg';
import designImage from './assets/projects/design-source.jpg';
import aeonImage from './assets/projects/aeon-home.jpg';
import dinevelaImage from './assets/projects/dinevela.jpg';
export type Service = { id: string; title: string; description: string; tags: string[] };
export type Project = { id: string; title: string; category: string; description: string; style: 'commerce' | 'workspace' | 'assistant' };
export type Software = { id: string; title: string; summary: string; category: string; features: string[]; image: string; url: string; status: 'Live' | 'Demo' | 'In progress' };
export type Company = { id: string; name: string; description: string; kind: 'Client' | 'Venture' | 'To confirm'; url: string };
export type Content = { name: string; marketingIncluded?: boolean; offeredServices?: string[]; headline: string; subheading: string; email: string; phone?: string; location: string; services: Service[]; projects: Project[]; software?: Software[]; companies?: Company[] };
export type Enquiry = { id: string; name: string; email: string; phone?: string; company: string; service: string; message: string; budget?: string; createdAt: string; status: 'New' | 'Contacted' | 'Archived' };
/** Services added after the first release. A saved copy gets them once, and a deleted one stays deleted. */
const newerServices = ['sqa', 'licenses'];
const built = (id: string): Service => ({ id, title: serviceInfo[id].title[0], description: serviceInfo[id].description[0], tags: [...serviceInfo[id].tags[0]] });
const project = (id: string, title: string, category: string, image: string, url: string): Software => ({ id, title, summary: projectInfo[id].summary[0], category, features: [...projectInfo[id].features[0]], image, url, status: 'Live' });
export const defaults: Content = {
  name: 'Kromo Logic', marketingIncluded: true, offeredServices: [...newerServices], headline: defaultCopy.headline,
  subheading: defaultCopy.subheading, email: '', phone: '', location: defaultCopy.location,
  services: ['web', 'apps', 'software', 'sqa', 'automation', 'ai', 'support', 'social', 'ads', 'seo', 'licenses'].map(built),
  projects: [], software: [
    project('utsob', 'Utsob', 'SaaS product', utsobImage, 'https://utsobx.netlify.app/'),
    project('justicelink-bd', 'JusticeLink BD', 'Mobile app', justiceImage, 'https://justicelinkbduser.netlify.app/#/login'),
    project('design-source', 'Design Source', 'Website', designImage, 'https://designsourceweb.netlify.app/'),
    project('aeon-home', 'Aeon Home', 'ERP software', aeonImage, 'https://aeonhome.netlify.app/'),
    project('dinevela', 'Dinevela', 'SaaS product', dinevelaImage, 'https://dinevela.com/')
  ],
  companies: [{ id: 'design-source', name: 'Design Source', description: companyInfo['design-source'][0], kind: 'Client', url: 'https://designsourceweb.netlify.app/' }, { id: 'aeon-home', name: 'Aeon Home', description: companyInfo['aeon-home'][0], kind: 'To confirm', url: 'https://aeonhome.netlify.app/' }]
};
/** Replaces earlier built-in wording; anything you edited yourself is left alone. */
function plainer(c: Content): Content {
  const swap = <T,>(value: T, before: T | undefined, after: T | undefined) => before !== undefined && after !== undefined && JSON.stringify(value) === JSON.stringify(before) ? after : value;
  return {
    ...c,
    location: swap(c.location, 'Based in Bangladesh. Working with businesses everywhere.', defaults.location),
    services: c.services.map(s => { const old = earlierServices[s.id], now = defaults.services.find(d => d.id === s.id); return { ...s, title: swap(s.title, old?.title, now?.title), description: swap(s.description, old?.description, now?.description), tags: swap(s.tags, old?.tags, now?.tags) }; }),
    software: c.software?.map(p => { const old = earlierProjects[p.id], now = defaults.software?.find(d => d.id === p.id); return { ...p, summary: swap(p.summary, old?.summary, now?.summary), features: swap(p.features, old?.features, now?.features) }; }),
    companies: c.companies?.map(x => ({ ...x, description: swap(x.description, earlierCompanies[x.id], defaults.companies?.find(d => d.id === x.id)?.description) })),
  };
}
const CONTENT_KEY='orbit-forge:content:v1';
const LEADS_KEY='orbit-forge:enquiries:v1';
const str=(x:unknown):x is string=>typeof x==='string';
export function validContent(value:unknown):value is Content {
  if(!value||typeof value!=='object')return false;
  const c=value as Content;
  return ['name','headline','subheading','email','location'].every(k=>str((c as unknown as Record<string,unknown>)[k]))&&c.name.trim().length>0&&c.headline.trim().length>0&&
    (c.marketingIncluded===undefined||typeof c.marketingIncluded==='boolean')&&(c.phone===undefined||str(c.phone))&&Array.isArray(c.services)&&c.services.length>0&&c.services.every(s=>s&&str(s.id)&&str(s.title)&&str(s.description)&&Array.isArray(s.tags)&&s.tags.every(str))&&Array.isArray(c.projects)&&
    (c.software===undefined||(Array.isArray(c.software)&&c.software.every(s=>s&&[s.id,s.title,s.summary,s.category,s.image,s.url].every(str)&&Array.isArray(s.features)&&s.features.every(str)&&['Live','Demo','In progress'].includes(s.status))))&&
    (c.companies===undefined||(Array.isArray(c.companies)&&c.companies.every(s=>s&&[s.id,s.name,s.description,s.url].every(str)&&['Client','Venture','To confirm'].includes(s.kind))));
}
function migrate(c:Content):Content {
  // Preserve the owner's edits when moving existing saved portfolios to the new project ID.
  if (c.software?.some(p => p.id === 'tablemint')) {
    const hasNew = c.software.some(p => p.id === 'dinevela');
    c = { ...c, software: c.software.filter(p => !hasNew || p.id !== 'tablemint').map(p =>
      p.id !== 'tablemint' ? p : { ...p, id: 'dinevela', title: 'Dinevela', url: 'https://dinevela.com/', image: dinevelaImage }) };
  }
  const legacyTitles=['Digital experiences','Business, connected','Less busywork. More possibility.'];
  const legacy=c.services.length===3&&c.services.every(s=>legacyTitles.includes(s.title));
  const currentServices=legacy?structuredClone(defaults.services):c.services;
  const services=c.marketingIncluded?currentServices:[...currentServices,...marketingServices.filter(s=>!currentServices.some(existing=>existing.id===s.id))];
  const offered=c.offeredServices??[];
  const withNewer=newerServices.filter(id=>!offered.includes(id)&&!services.some(s=>s.id===id)).reduce((list,id)=>{
    const after=id==='sqa'?list.findIndex(s=>s.id==='software')+1:0;
    return after>0?[...list.slice(0,after),built(id),...list.slice(after)]:[...list,built(id)];
  },services);
  return plainer({...c,offeredServices:[...new Set([...offered,...newerServices])],name:c.name.trim().toLowerCase()==='orbit forge'?defaults.name:c.name,marketingIncluded:true,headline:['Build.\nMarket.\nGrow.','Good ideas.\nBuilt into\nbetter business.','Software that\nmakes your\nwork easier.','Technology built\nto scale.'].includes(c.headline)?defaults.headline:c.headline,
    subheading:['We build your websites, apps, and business software. We also plan social media, run online ads, and help people find you on Google.','Websites, software, and automations that bring your next chapter to life. Thoughtfully designed. Built around you.','We build websites, apps, and business software. We also help you save time with automation and AI.','Websites, software, and digital marketing that help your business run better today and grow tomorrow.'].includes(c.subheading)?defaults.subheading:c.subheading,
    services:withNewer,software:(c.software??structuredClone(defaults.software))?.map(project=>({...project,image:/^\/(src\/assets|assets)\//.test(project.image)?defaults.software?.find(d=>d.id===project.id)?.image||project.image:project.image})),companies:(c.companies??structuredClone(defaults.companies))?.map(company=>({...company,url:company.url||defaults.companies?.find(d=>d.id===company.id)?.url||''})),phone:c.phone??''});
}
export function getContent():Content {try{const value:unknown=JSON.parse(localStorage.getItem(CONTENT_KEY)||'null');return validContent(value)?migrate(value):structuredClone(defaults);}catch{return structuredClone(defaults);}}
export function saveContent(content:Content){if(!validContent(content))throw new Error('Check your content and try again.');localStorage.setItem(CONTENT_KEY,JSON.stringify(content));window.dispatchEvent(new Event('orbit-content'));}
export function getEnquiries():Enquiry[]{try{const value:unknown=JSON.parse(localStorage.getItem(LEADS_KEY)||'[]');return Array.isArray(value)?value.filter((x):x is Enquiry=>x&&str(x.id)&&str(x.name)&&str(x.email)&&str(x.message)&&str(x.createdAt)&&['New','Contacted','Archived'].includes(x.status)):[];}catch{return [];}}
export function saveEnquiries(enquiries:Enquiry[]){localStorage.setItem(LEADS_KEY,JSON.stringify(enquiries));}
export function downloadJSON(value:unknown,name:string){const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));const link=document.createElement('a');link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
