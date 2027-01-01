import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { PROFILE } from './src/data/profile';
import { PROJECTS, type ProjectItem } from './src/data/projects';
import { getSeoMetadata } from './src/utils/seoData';

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[character];
  });
}

function setMetaTag(html: string, attribute: 'name' | 'property', key: string, value: string): string {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const matcher = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}=["']${escapedKey}["'])[^>]*>`, 'i');
  const tag = `<meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(value)}" />`;
  return matcher.test(html) ? html.replace(matcher, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

function renderPageSnapshot(template: string, path: string, project: ProjectItem | null): string {
  const metadata = getSeoMetadata(path, project);
  const encodedStructuredData = JSON.stringify(metadata.structuredData).replace(/</g, '\\u003c');
  let pageContent: string;

  if (project) {
    pageContent = `<main class="seo-prerender"><nav aria-label="Breadcrumb"><a href="/">Home</a> / ${escapeHtml(project.title)}</nav><article><header><h1>${escapeHtml(project.title)}</h1><p>${escapeHtml(project.category)}</p><p>${escapeHtml(project.summary)}</p></header><img src="${escapeHtml(project.coverImage)}" alt="${escapeHtml(project.title)} showcase" width="1200" height="800"><section><h2>${escapeHtml(project.briefHeading)}</h2><h3>${escapeHtml(project.briefSubheading)}</h3><p>${escapeHtml(project.overview)}</p>${project.briefParagraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}<h2>Project highlights</h2><ul>${project.highlights.map((highlight) => `<li>${escapeHtml(highlight)}</li>`).join('')}</ul></section><p><a href="${escapeHtml(project.liveUrl)}">${escapeHtml(project.liveLabel)}</a></p></article></main>`;
  } else {
    pageContent = `<main class="seo-prerender"><nav aria-label="Breadcrumb"><a href="/">Home</a> / Contact</nav><h1>Contact Abhinav Argal</h1><p>${escapeHtml(metadata.description)}</p><address><a href="mailto:${escapeHtml(PROFILE.email)}">${escapeHtml(PROFILE.email)}</a><br>${escapeHtml(PROFILE.location)}</address><p>Contact Abhinav about technology collaborations, digital products, educational platforms, and business solutions.</p></main>`;
  }

  let html = template.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(metadata.title)}</title>`);
  const metaEntries: Array<['name' | 'property', string, string]> = [
    ['name', 'description', metadata.description],
    ['name', 'robots', 'index, follow, max-image-preview:large'],
    ['property', 'og:type', metadata.pageType],
    ['property', 'og:title', metadata.title],
    ['property', 'og:description', metadata.description],
    ['property', 'og:url', metadata.canonical],
    ['property', 'og:image', metadata.image],
    ['property', 'og:image:alt', `${metadata.title} — Abhinav Argal`],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', metadata.title],
    ['name', 'twitter:description', metadata.description],
    ['name', 'twitter:image', metadata.image],
    ['name', 'twitter:image:alt', `${metadata.title} — Abhinav Argal`],
  ];
  metaEntries.forEach(([attribute, key, value]) => {
    html = setMetaTag(html, attribute, key, value);
  });
  html = html.replace(
    /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i,
    `<link rel="canonical" href="${escapeHtml(metadata.canonical)}" />`
  );
  html = html.replace(
    /<script id="seo-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="seo-structured-data" type="application/ld+json">${encodedStructuredData}</script>`
  );
  html = html.replace(/<div id="root">\s*<\/div>/i, `<div id="root">${pageContent}</div>`);
  return html;
}

function prerenderSeoRoutes(): Plugin {
  return {
    name: 'prerender-seo-routes',
    apply: 'build',
    writeBundle(outputOptions) {
      const outputDirectory = resolve(outputOptions.dir ?? 'dist');
      const template = readFileSync(resolve(outputDirectory, 'index.html'), 'utf8');
      const routes = [
        { path: '/contact', project: null },
        ...PROJECTS.map((project) => ({ path: `/work/${project.slug}`, project })),
      ];

      routes.forEach(({ path, project }) => {
        const routeDirectory = resolve(outputDirectory, path.slice(1));
        mkdirSync(routeDirectory, { recursive: true });
        writeFileSync(resolve(routeDirectory, 'index.html'), renderPageSnapshot(template, path, project));
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), prerenderSeoRoutes()],
  build: {
    target: 'es2020',
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          motion: ['gsap', 'lenis'],
        },
      },
    },
  },
});
