import type { ProjectItem } from '../data/projects';
import { getSeoMetadata } from './seoData';

function setMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

function setCanonical(url: string): void {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.rel = 'canonical';
    document.head.appendChild(element);
  }
  element.href = url;
}

function setStructuredData(graph: Record<string, unknown>[]): void {
  let script = document.getElementById('seo-structured-data') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'seo-structured-data';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

export function updateSeoMetadata(pathname: string, project: ProjectItem | null): void {
  const metadata = getSeoMetadata(pathname, project);
  document.title = metadata.title;
  setMeta('name', 'description', metadata.description);
  setMeta('name', 'robots', 'index, follow, max-image-preview:large');
  setMeta('property', 'og:type', metadata.pageType);
  setMeta('property', 'og:title', metadata.title);
  setMeta('property', 'og:description', metadata.description);
  setMeta('property', 'og:url', metadata.canonical);
  setMeta('property', 'og:image', metadata.image);
  setMeta('property', 'og:image:alt', `${metadata.title} — Abhinav Argal`);
  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:title', metadata.title);
  setMeta('name', 'twitter:description', metadata.description);
  setMeta('name', 'twitter:image', metadata.image);
  setMeta('name', 'twitter:image:alt', `${metadata.title} — Abhinav Argal`);
  setCanonical(metadata.canonical);
  setStructuredData(metadata.structuredData['@graph']);
}
