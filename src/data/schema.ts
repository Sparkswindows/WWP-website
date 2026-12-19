import { SITE } from './site';
import type { QA } from '../components/Faq.astro';

const strip = (s: string) => s.replace(/<[^>]+>/g, '').trim();
const provider = { '@id': `${SITE.url}/#business` };

export const faqSchema = (items: QA[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: strip(i.a) } })),
});

export const serviceSchema = (o: { name: string; type: string; path: string; description: string; areas: string[]; business?: boolean }) => ({
  '@type': 'Service',
  name: o.name,
  serviceType: o.type,
  description: o.description,
  provider,
  url: `${SITE.url}${o.path}`,
  areaServed: o.areas.map((a) => ({ '@type': a.includes('County') ? 'AdministrativeArea' : 'City', name: `${a}, MA` })),
  ...(o.business ? { audience: { '@type': 'BusinessAudience', audienceType: 'Property managers, offices, storefronts, medical and professional buildings' } } : {}),
});

export const crumbs = (list: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...list].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE.url}${path}` })),
});
