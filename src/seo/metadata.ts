import { CONTACT_INFO, SOCIAL_LINKS } from '@/data/constants';
import { SERVICES_DETAIL } from '@/data/servicesData';
import { mockProjects } from '@/data/mockProjects';
import { getPosts, getPostBySlug } from '@/lib/blog';

export const SITE_URL = 'https://sparxtechwebsite.vercel.app';
export const SITE_NAME = 'SPARX Studioz & Technologies';
export const DEFAULT_IMAGE = '/logo.jpg';
const ORG_ID = SITE_URL + '/#organization';
const CORE = {
  '/': ['Software Development & Digital Marketing | SPARX', 'Custom software, websites, UI/UX design and digital marketing from SPARX Studioz & Technologies in Abbottabad, Pakistan. Explore our work.'],
  '/about': ['About SPARX | Software & Creative Agency', 'Meet SPARX Studioz & Technologies, an independent digital agency in Abbottabad, Pakistan, combining software engineering, design and marketing.'],
  '/portfolio': ['Software, Design & Marketing Case Studies | SPARX', 'Explore our portfolio of web applications, e-commerce projects, brand identities and marketing campaigns, including real work and interactive demos.'],
  '/team': ['Meet the SPARX Team | Designers & Developers', 'Meet the people behind SPARX Studioz & Technologies and discover our expertise in software engineering, design and digital marketing.'],
  '/services': ['Software, Web & Digital Marketing Services | SPARX', 'Explore 20 digital services from SPARX, including custom apps, web development, UI/UX design, search optimization and digital marketing.'],
  '/blog': ['Technology News & Digital Business Insights | SPARX', 'Read technology news, development guides, cybersecurity updates and practical insights on design, marketing and digital business from SPARX.'],
  '/terms': ['Terms & Conditions | SPARX', 'Read the terms and conditions for working with SPARX Studioz & Technologies.'],
  '/privacy-policy': ['Privacy Policy | SPARX', 'Learn how SPARX Studioz & Technologies handles information and protects your privacy.'],
} as const;

export const publicRoutes = () => [
  ...Object.keys(CORE),
  ...Object.keys(SERVICES_DETAIL).map(slug => '/services/' + slug),
  ...mockProjects.map(p => '/project/' + p.slug.current),
  ...getPosts().map(p => '/blog/' + p.slug),
];
const absolute = (url: string) => new URL(url || DEFAULT_IMAGE, SITE_URL).href;
const truncate = (s: string, max: number) => {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return (space > max * 0.65 ? cut.slice(0, space) : cut).replace(/[,:;–—]+$/, '') + '…';
};
const brandTitle = (title: string) => {
  const base = title.replace(/\s*\|\s*SPARX.*$/i, '');
  return truncate(base, 52) + ' | SPARX';
};
const org = {
  '@type': 'ProfessionalService',
  '@id': ORG_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: absolute('/logo.jpg'),
  image: absolute(DEFAULT_IMAGE),
  telephone: CONTACT_INFO.phone,
  email: CONTACT_INFO.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: CONTACT_INFO.address.split(', Abbottabad')[0],
    addressLocality: 'Abbottabad',
    addressRegion: 'Khyber Pakhtunkhwa',
    addressCountry: 'PK',
  },
  areaServed: { '@type': 'Country', name: 'Pakistan' },
  sameAs: [SOCIAL_LINKS.facebook, SOCIAL_LINKS.instagram, SOCIAL_LINKS.linkedin],
};
const breadcrumbs = (segments: Array<[string, string]>) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...segments].map(([name, url], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: absolute(url),
  })),
});
const textFromBlocks = (blocks: Array<{children?: Array<{text?: string}>}> | undefined) =>
  blocks?.map(b => b.children?.map(c => c.text || '').join('') || '').join(' ') || '';

export interface PageMetadata {
  title: string;
  description: string;
  canonical?: string;
  image: string;
  imageAlt?: string;
  type: 'website' | 'article';
  robots: string;
  datePublished?: string;
  dateModified?: string;
  schema?: unknown;
}

export function getMetadata(pathname: string): PageMetadata {
  const path = pathname.replace(/\/+$/, '') || '/';
  const canonical = SITE_URL + (path === '/' ? '' : path);
  const core = CORE[path as keyof typeof CORE];
  const common: PageMetadata = { title: '', description: '', canonical, image: absolute(DEFAULT_IMAGE), type: 'website', robots: 'index, follow' };
  const graph = (...nodes: unknown[]) => ({ '@context': 'https://schema.org', '@graph': [org, ...nodes] });
  if (core) {
    const [title, description] = core;
    return { ...common, title, description, schema: graph(
      { '@type': 'WebSite', '@id': SITE_URL + '/#website', url: SITE_URL, name: SITE_NAME, publisher: { '@id': ORG_ID } },
      { '@type': path === '/about' ? 'AboutPage' : (path === '/blog' || path === '/portfolio' || path === '/services') ? 'CollectionPage' : 'WebPage', '@id': canonical + '#page', url: canonical, name: title, description, isPartOf: { '@id': SITE_URL + '/#website' } },
      ...(path === '/' ? [] : [breadcrumbs([[path === '/privacy-policy' ? 'Privacy Policy' : path.slice(1).replace(/^./, c => c.toUpperCase()), path]])])
    ) };
  }
  if (path.startsWith('/services/')) {
    const service = SERVICES_DETAIL[path.slice('/services/'.length)];
    if (service) return { ...common, title: brandTitle(service.metaTitle), description: truncate(service.metaDescription, 160), schema: graph(
      { '@type': 'Service', '@id': canonical + '#service', name: service.title, url: canonical, description: service.metaDescription, serviceType: service.title, provider: { '@id': ORG_ID }, areaServed: 'Pakistan and international clients' },
      breadcrumbs([['Services', '/services'], [service.title, path]])
    ) };
  }
  if (path.startsWith('/project/')) {
    const p = mockProjects.find(p => p.slug.current === path.slice('/project/'.length));
    if (p) {
      const description = truncate(textFromBlocks(p.challenge) || textFromBlocks(p.solution) || p.title, 160);
      const image = absolute(p.image || p.image3D || DEFAULT_IMAGE);
      return { ...common, title: brandTitle(p.title + ' Case Study'), description, image, imageAlt: p.title, schema: graph(
        { '@type': 'CreativeWork', '@id': canonical + '#work', name: p.title, description, url: canonical, image, creator: { '@id': ORG_ID }, genre: p.category },
        breadcrumbs([['Portfolio', '/portfolio'], [p.title, path]])
      ) };
    }
  }
  if (path.startsWith('/blog/')) {
    const p = getPostBySlug(path.slice('/blog/'.length));
    if (p) {
      const person = /^(Faheem|Zain) Jadoon$/i.test(p.author.trim());
      const author = person ? { '@type': 'Person', name: p.author, url: SITE_URL + '/team' } : { '@type': 'Organization', name: p.author || SITE_NAME, ...(p.author === SITE_NAME ? { '@id': ORG_ID, url: SITE_URL + '/about' } : {}) };
      const image = absolute(p.image);
      return { ...common, title: p.seoTitle || brandTitle(p.title), description: truncate(p.excerpt, 160), image, imageAlt: p.imageAlt || p.title, type: 'article', datePublished: p.date, dateModified: p.modified || p.date, schema: graph(
        { '@type': p.articleType || 'BlogPosting', '@id': canonical + '#article', headline: p.title, description: p.excerpt, image, datePublished: p.date, dateModified: p.modified || p.date, author, publisher: { '@id': ORG_ID }, mainEntityOfPage: canonical, articleSection: p.category, keywords: p.tags },
        breadcrumbs([['Editorial Journal', '/blog'], [p.title, path]])
      ) };
    }
  }
  return { title: 'Page Not Found | SPARX', description: 'The requested page could not be found.', image: absolute(DEFAULT_IMAGE), type: 'website', robots: 'noindex, follow' };
}

export type HeadTag = { tag: 'meta' | 'link' | 'script'; attrs: Record<string, string>; text?: string };
export function headTags(m: PageMetadata): HeadTag[] {
  const tags: HeadTag[] = [];
  const meta = (name: string, content: string, property = false) => tags.push({ tag: 'meta', attrs: { [property ? 'property' : 'name']: name, content } });
  meta('description', m.description);
  meta('robots', m.robots);
  if (m.canonical) tags.push({ tag: 'link', attrs: { rel: 'canonical', href: m.canonical } });
  meta('og:title', m.title, true);
  meta('og:description', m.description, true);
  meta('og:type', m.type, true);
  if (m.canonical) meta('og:url', m.canonical, true);
  meta('og:image', m.image, true);
  meta('og:site_name', SITE_NAME, true);
  if (m.imageAlt) meta('og:image:alt', m.imageAlt, true);
  if (m.datePublished) meta('article:published_time', m.datePublished, true);
  if (m.dateModified) meta('article:modified_time', m.dateModified, true);
  meta('twitter:card', 'summary_large_image');
  meta('twitter:title', m.title);
  meta('twitter:description', m.description);
  meta('twitter:image', m.image);
  if (m.imageAlt) meta('twitter:image:alt', m.imageAlt);
  if (m.schema) tags.push({ tag: 'script', attrs: { type: 'application/ld+json' }, text: JSON.stringify(m.schema).replace(/</g, '\\u003c') });
  return tags;
}
