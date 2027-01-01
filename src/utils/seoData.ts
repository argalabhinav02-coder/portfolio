import type { ProjectItem } from '../data/projects';
import { PROFILE } from '../data/profile';
import { SERVICES } from '../data/services';

export const SITE_ORIGIN = 'https://abhinavargal.in';

const HOME_TITLE = 'Abhinav Argal | CEO at Viva Technologies, Gwalior';
const HOME_DESCRIPTION =
  'Abhinav Argal is CEO of Viva Technologies in Gwalior, India, leading digital products across technology, education, and business.';
const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;
const PERSON_ID = `${SITE_ORIGIN}/#person`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

function absoluteUrl(path: string): string {
  return `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
}

export interface SeoMetadata {
  title: string;
  description: string;
  image: string;
  pageType: string;
  canonical: string;
  structuredData: { '@context': string; '@graph': Record<string, unknown>[] };
}

function personEntity() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: PROFILE.name,
    jobTitle: 'Chief Executive Officer',
    description: PROFILE.aboutHeadline,
    image: absoluteUrl(PROFILE.portrait),
    email: PROFILE.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Gwalior',
      addressRegion: 'Madhya Pradesh',
      addressCountry: 'IN',
    },
    worksFor: { '@id': ORGANIZATION_ID },
    knowsAbout: SERVICES.map((service) => service.title),
    mainEntityOfPage: { '@id': `${SITE_ORIGIN}/#profile` },
  };
}

function organizationEntity() {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: 'Viva Technologies',
    url: PROFILE.website,
    email: 'vivatechgwl@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Gwalior',
      addressRegion: 'Madhya Pradesh',
      addressCountry: 'IN',
    },
    sameAs: PROFILE.socials.map((social) => social.url),
  };
}

function websiteEntity() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'Abhinav Argal',
    url: `${SITE_ORIGIN}/`,
    inLanguage: 'en-IN',
    publisher: { '@id': ORGANIZATION_ID },
  };
}

function breadcrumbEntity(currentName: string, currentUrl: string) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_ORIGIN },
      { '@type': 'ListItem', position: 2, name: currentName, item: currentUrl },
    ],
  };
}

export function getSeoMetadata(pathname: string, project: ProjectItem | null): SeoMetadata {
  const normalizedPath = pathname.replace(/\/$/, '') || '/';
  const canonical = normalizedPath === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${normalizedPath}`;
  let title = HOME_TITLE;
  let description = HOME_DESCRIPTION;
  let image = absoluteUrl('/og-image.svg');
  let pageType = 'website';
  const graph: Record<string, unknown>[] = [organizationEntity(), personEntity(), websiteEntity()];

  if (project) {
    title = `${project.title} | Selected Work by Abhinav Argal`;
    description = `${project.summary} A project by Abhinav Argal and Viva Technologies in Gwalior, India.`;
    image = absoluteUrl(project.coverImage);
    pageType = 'article';
    graph.push({
      '@type': 'CreativeWork',
      '@id': `${canonical}#project`,
      name: project.title,
      headline: project.title,
      description: project.summary,
      url: canonical,
      image,
      genre: project.category,
      keywords: [project.category, project.scope, ...project.highlights].join(', '),
      creator: { '@id': PERSON_ID },
      publisher: { '@id': ORGANIZATION_ID },
      isPartOf: { '@id': WEBSITE_ID },
    });
    graph.push(breadcrumbEntity(project.title, canonical));
  } else if (normalizedPath === '/contact') {
    title = 'Contact Abhinav Argal | Viva Technologies';
    description =
      'Contact Abhinav Argal in Gwalior, India, about technology collaborations, digital products, educational platforms, and business solutions.';
    graph.push({
      '@type': 'ContactPage',
      '@id': `${canonical}#contact`,
      name: title,
      description,
      url: canonical,
      mainEntity: { '@id': PERSON_ID },
      isPartOf: { '@id': WEBSITE_ID },
    });
    graph.push(breadcrumbEntity('Contact', canonical));
  } else {
    graph.push({
      '@type': 'ProfilePage',
      '@id': `${SITE_ORIGIN}/#profile`,
      name: title,
      description,
      url: canonical,
      mainEntity: { '@id': PERSON_ID },
      isPartOf: { '@id': WEBSITE_ID },
    });
  }

  return {
    title,
    description,
    image,
    pageType,
    canonical,
    structuredData: { '@context': 'https://schema.org', '@graph': graph },
  };
}
