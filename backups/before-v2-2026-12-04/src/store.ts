import { marketingServices } from './marketing';
import utsobImage from './assets/projects/utsobx.jpg';
import justiceImage from './assets/projects/justicelink.jpg';
import designImage from './assets/projects/design-source.jpg';
import aeonImage from './assets/projects/aeon-home.jpg';
import tablemintImage from './assets/projects/tablemint.jpg';
export type Service = { id: string; title: string; description: string; tags: string[] };
export type Project = { id: string; title: string; category: string; description: string; style: 'commerce' | 'workspace' | 'assistant' };
export type Software = { id: string; title: string; summary: string; category: string; features: string[]; image: string; url: string; status: 'Live' | 'Demo' | 'In progress' };
export type Company = { id: string; name: string; description: string; kind: 'Client' | 'Venture' | 'To confirm'; url: string };
export type Content = { name: string; marketingIncluded?: boolean; headline: string; subheading: string; email: string; phone?: string; location: string; services: Service[]; projects: Project[]; software?: Software[]; companies?: Company[] };
export type Enquiry = { id: string; name: string; email: string; phone?: string; company: string; service: string; message: string; budget?: string; createdAt: string; status: 'New' | 'Contacted' | 'Archived' };
export const defaults: Content = {
  name: 'Kromo Logic', marketingIncluded: true, headline: 'Technology built\nto scale.',
  subheading: 'Websites, software, and digital marketing that help your business run better today and grow tomorrow.', email: '', phone: '', location: 'Based in Bangladesh. Working with businesses everywhere.',
  services: [
    {id:'web',title:'Websites & online stores',description:'Show your business online and let customers find you, see your products, and place orders.',tags:['Company websites','Online stores','Booking pages']},
    {id:'apps',title:'Mobile & desktop apps',description:'Give your customers or team an app that works on the devices they use every day.',tags:['Android & iPhone apps','Desktop apps','Customer & staff apps']},
    {id:'software',title:'Business software',description:'Manage sales, stock, invoices, customers, and your team in one place.',tags:['Stock & sales','Invoices & reports','CRM & team tools']},
    {id:'automation',title:'Work automation',description:'Reduce repeat work. Connect your tools and let routine tasks happen automatically.',tags:['Order updates','Reminders','Data & reports']},
    {id:'ai',title:'AI assistants',description:'Help customers get answers and help your team find information faster.',tags:['Website chatbots','Document search','Customer support tools']},
    {id:'support',title:'Updates & support',description:'Keep your website or software working well after launch. Add new features when you need them.',tags:['Bug fixes','Website updates','Maintenance']},
    ...marketingServices
  ], projects: [], software: [
    {id:'utsob',title:'Utsob',summary:'Plan events and find the services you need.',category:'SaaS product',features:['Event planning','Browse event services','Event requests'],image:utsobImage,url:'https://utsobx.netlify.app/',status:'Live'},
    {id:'justicelink-bd',title:'JusticeLink BD',summary:'A mobile app for reporting crime and corruption.',category:'Mobile app',features:['Crime and corruption complaints','A clear reporting process','A mobile-first experience'],image:justiceImage,url:'https://justicelinkbduser.netlify.app/#/login',status:'Live'},
    {id:'design-source',title:'Design Source',summary:'A company website that shows interior design services and completed work.',category:'Website',features:['Company and service pages','Project gallery','Contact and booking information'],image:designImage,url:'https://designsourceweb.netlify.app/',status:'Live'},
    {id:'aeon-home',title:'Aeon Home',summary:'Software for an IT company to manage projects, tasks, and daily work.',category:'ERP software',features:['Projects and site tasks','Client records','Daily work reports'],image:aeonImage,url:'https://aeonhome.netlify.app/',status:'Live'},
    {id:'tablemint',title:'Tablemint',summary:'Restaurant guests scan a QR code to see the menu and place orders.',category:'SaaS product',features:['QR menus and ordering','Kitchen order board','Restaurant team tools'],image:tablemintImage,url:'https://tablemint.netlify.app/',status:'Live'}
  ],
  companies:[{id:'design-source',name:'Design Source',description:'An interior design company. Our work includes its company website.',kind:'Client',url:'https://designsourceweb.netlify.app/'},{id:'aeon-home',name:'Aeon Home',description:'An IT company using software to manage its team and daily work.',kind:'To confirm',url:'https://aeonhome.netlify.app/'}]
};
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
  const legacyTitles=['Digital experiences','Business, connected','Less busywork. More possibility.'];
  const legacy=c.services.length===3&&c.services.every(s=>legacyTitles.includes(s.title));
  const currentServices=legacy?structuredClone(defaults.services):c.services;
  const services=c.marketingIncluded?currentServices:[...currentServices,...marketingServices.filter(s=>!currentServices.some(existing=>existing.id===s.id))];
  return {...c,name:c.name.trim().toLowerCase()==='orbit forge'?defaults.name:c.name,marketingIncluded:true,headline:['Build.\nMarket.\nGrow.','Good ideas.\nBuilt into\nbetter business.','Software that\nmakes your\nwork easier.'].includes(c.headline)?defaults.headline:c.headline,
    subheading:['We build your websites, apps, and business software. We also plan social media, run online ads, and help people find you on Google.','Websites, software, and automations that bring your next chapter to life. Thoughtfully designed. Built around you.','We build websites, apps, and business software. We also help you save time with automation and AI.'].includes(c.subheading)?defaults.subheading:c.subheading,
    services,software:(c.software??structuredClone(defaults.software))?.map(project=>({...project,image:/^\/(src\/assets|assets)\//.test(project.image)?defaults.software?.find(d=>d.id===project.id)?.image||project.image:project.image})),companies:(c.companies??structuredClone(defaults.companies))?.map(company=>({...company,url:company.url||defaults.companies?.find(d=>d.id===company.id)?.url||''})),phone:c.phone??''};
}
export function getContent():Content {try{const value:unknown=JSON.parse(localStorage.getItem(CONTENT_KEY)||'null');return validContent(value)?migrate(value):structuredClone(defaults);}catch{return structuredClone(defaults);}}
export function saveContent(content:Content){if(!validContent(content))throw new Error('Check your content and try again.');localStorage.setItem(CONTENT_KEY,JSON.stringify(content));window.dispatchEvent(new Event('orbit-content'));}
export function getEnquiries():Enquiry[]{try{const value:unknown=JSON.parse(localStorage.getItem(LEADS_KEY)||'[]');return Array.isArray(value)?value.filter((x):x is Enquiry=>x&&str(x.id)&&str(x.name)&&str(x.email)&&str(x.message)&&str(x.createdAt)&&['New','Contacted','Archived'].includes(x.status)):[];}catch{return [];}}
export function saveEnquiries(enquiries:Enquiry[]){localStorage.setItem(LEADS_KEY,JSON.stringify(enquiries));}
export function downloadJSON(value:unknown,name:string){const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));const link=document.createElement('a');link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
