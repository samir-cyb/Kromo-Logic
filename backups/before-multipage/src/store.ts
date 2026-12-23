export type Service = { id: string; title: string; description: string; tags: string[] };
export type Project = { id: string; title: string; category: string; description: string; style: 'commerce' | 'workspace' | 'assistant' };
export type Content = { name: string; headline: string; subheading: string; email: string; location: string; services: Service[]; projects: Project[] };
export type Enquiry = { id: string; name: string; email: string; company: string; service: string; message: string; createdAt: string; status: 'New' | 'Contacted' | 'Archived' };
export const defaults: Content = {
  name: 'Orbit Forge', headline: 'Good ideas.\nBuilt into\nbetter business.',
  subheading: 'Websites, software, and automations that bring your next chapter to life. Thoughtfully designed. Built around you.', email: '', location: 'Based in Bangladesh. Built for wherever you are.',
  services: [
    { id: 'web', title: 'Digital experiences', description: 'Your first impression, made unforgettable. Websites, online stores, and apps that feel as good as they work.', tags: ['Websites & e-commerce', 'Mobile & desktop apps', 'UI/UX design'] },
    { id: 'software', title: 'Business, connected', description: 'Bring the moving parts together. Purpose-built software that gives your team a clearer way to work.', tags: ['Custom business software', 'Inventory & invoicing', 'CRM & internal tools'] },
    { id: 'ai', title: 'Less busywork. More possibility.', description: 'Give repetitive work a better home. Practical automations and AI assistants that make space for your people.', tags: ['Workflow automation', 'AI assistants & chatbots', 'System integrations'] }
  ],
  projects: [
    { id: 'bloom', title: 'A little shop. A bigger world.', category: 'Commerce concept', description: 'A considered storefront that turns browsing into a beautifully simple checkout.', style: 'commerce' },
    { id: 'pulse', title: 'Everything, in its right place.', category: 'Workspace concept', description: 'Orders, inventory, and the next thing to do. One calm home for a busy business.', style: 'workspace' },
    { id: 'echo', title: 'Meet your extra pair of hands.', category: 'AI assistant concept', description: 'A helpful first conversation, connected to the way your business works.', style: 'assistant' }
  ]
};
const CONTENT_KEY = 'orbit-forge:content:v1';
const LEADS_KEY = 'orbit-forge:enquiries:v1';
export function validContent(value: unknown): value is Content {
  if (!value || typeof value !== 'object') return false;
  const c = value as Content;
  return ['name','headline','subheading','email','location'].every(k => typeof (c as unknown as Record<string,unknown>)[k] === 'string') && c.name.trim().length > 0 && c.headline.trim().length > 0 &&
    Array.isArray(c.services) && c.services.length > 0 && c.services.every(s => s && typeof s.id === 'string' && typeof s.title === 'string' && typeof s.description === 'string' && Array.isArray(s.tags) && s.tags.every(t => typeof t === 'string')) &&
    Array.isArray(c.projects) && c.projects.every(p => p && typeof p.id === 'string' && typeof p.title === 'string' && typeof p.category === 'string' && typeof p.description === 'string' && ['commerce','workspace','assistant'].includes(p.style));
}
export function getContent(): Content { try { const v: unknown = JSON.parse(localStorage.getItem(CONTENT_KEY) || 'null'); return validContent(v) ? v : structuredClone(defaults); } catch { return structuredClone(defaults); } }
export function saveContent(content: Content) { if (!validContent(content)) throw new Error('Check the content fields and try again.'); localStorage.setItem(CONTENT_KEY, JSON.stringify(content)); window.dispatchEvent(new Event('orbit-content')); }
export function getEnquiries(): Enquiry[] { try { const data: unknown = JSON.parse(localStorage.getItem(LEADS_KEY) || '[]'); return Array.isArray(data) ? data.filter((x): x is Enquiry => !!x && typeof x.id === 'string' && typeof x.name === 'string' && typeof x.email === 'string' && typeof x.message === 'string' && typeof x.createdAt === 'string' && ['New','Contacted','Archived'].includes(x.status)) : []; } catch { return []; } }
export function saveEnquiries(enquiries: Enquiry[]) { localStorage.setItem(LEADS_KEY, JSON.stringify(enquiries)); }
// Replace these persistence functions with authenticated API calls when a database is connected.
export function downloadJSON(value: unknown, name: string) { const url = URL.createObjectURL(new Blob([JSON.stringify(value,null,2)], {type:'application/json'})); const a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
