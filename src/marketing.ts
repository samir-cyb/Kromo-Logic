import type { Service } from './store';
import { serviceInfo } from './catalog';

export const marketingServices: Service[] = ['social', 'ads', 'seo'].map(id => ({ id, title: serviceInfo[id].title[0], description: serviceInfo[id].description[0], tags: [...serviceInfo[id].tags[0]] }));

export function isMarketing(service: { id: string }) {
  return ['social', 'ads', 'seo'].includes(service.id);
}

/** Business papers (licenses and registrations) are shown on the Services page only. */
export function isPaperwork(service: { id: string }) {
  return service.id === 'licenses';
}
