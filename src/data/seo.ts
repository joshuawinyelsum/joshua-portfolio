import type { Project } from '../types';
import { allProjects, projectPath, featuredProjects } from './projects';
import { socialLinks } from './social';

/**
 * Metadata and structured data for every public route. Used at build time
 * (the prerender writes it into each page's <head>) and in the browser (the
 * title and description follow client-side navigation). Everything here is
 * derived from the same data the pages render, so they cannot disagree.
 */

export const SITE_URL = 'https://joshua-winyelsum.vercel.app';
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const OG_IMAGE = { url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: 'Joshua Winyelsum, Software Engineer and Independent Computer Vision Researcher' };

export const IDENTITY = 'Software Engineer & Independent Computer Vision Researcher';

const PERSON_DESCRIPTION =
  'Joshua Winyelsum is a software engineer and independent computer vision researcher in Ghana. He builds backend and offline-first systems and investigates robust visual perception for real-world conditions: phone cameras, poor light, limited data and unreliable connections.';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  type: 'website' | 'profile' | 'article';
}

const pageProjects = allProjects.filter((p) => projectPath(p));

const projectByPath = (path: string) => pageProjects.find((p) => projectPath(p) === path);

export function pageMeta(path: string): PageMeta {
  if (path === '/cv') {
    return {
      path,
      title: 'Joshua Winyelsum | Curriculum Vitae | Software Engineer & Computer Vision Researcher',
      description:
        'Curriculum vitae of Joshua Winyelsum, software engineer and independent computer vision researcher: projects, experience, education and credentials.',
      type: 'profile',
    };
  }

  const project = projectByPath(path);
  if (project) {
    return {
      path,
      title: `${project.title}: ${project.subtitle} | Joshua Winyelsum`,
      description: `${project.summary} ${project.statusLabel ? `Status: ${project.statusLabel}.` : ''}`.trim(),
      type: 'article',
    };
  }

  return {
    path: '/',
    title: 'Joshua Winyelsum | Software Engineer & Computer Vision Researcher',
    description: PERSON_DESCRIPTION,
    type: 'profile',
  };
}

/** Every route written to static HTML at build time. */
export const prerenderRoutes: string[] = ['/', '/cv', ...pageProjects.map((p) => projectPath(p)!)];

const abs = (path: string) => `${SITE_URL}${path === '/' ? '/' : path}`;

const projectId = (p: Project) => {
  const page = projectPath(p);
  return page ? `${abs(page)}#project` : `${SITE_URL}/#project-${p.id}`;
};

function projectNode(p: Project) {
  const page = projectPath(p);
  return {
    '@type': 'CreativeWork',
    ...(p.categories.includes('Software') ? { additionalType: 'https://schema.org/SoftwareApplication' } : {}),
    '@id': projectId(p),
    name: p.title,
    alternateName: p.subtitle,
    description: p.description,
    url: page ? abs(page) : p.liveUrl,
    ...(p.liveUrl ? { sameAs: p.liveUrl } : {}),
    // Team projects credit me as a contributor, not the creator.
    ...(p.teamProject ? { contributor: { '@id': PERSON_ID } } : { creator: { '@id': PERSON_ID } }),
    creativeWorkStatus: p.statusLabel ?? p.status,
    genre: p.categories,
    keywords: p.technologies.join(', '),
    ...(p.detail?.purpose ? { abstract: p.detail.purpose } : {}),
  };
}

function personNode() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Joshua Winyelsum',
    alternateName: 'Joshua Winyelsum Akum',
    jobTitle: IDENTITY,
    description: PERSON_DESCRIPTION,
    url: `${SITE_URL}/`,
    address: { '@type': 'PostalAddress', addressCountry: 'GH' },
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'University for Development Studies',
      address: { '@type': 'PostalAddress', addressLocality: 'Tamale', addressCountry: 'GH' },
    },
    knowsAbout: [
      'Computer Vision',
      'Robust Visual Perception',
      'Machine Learning',
      'Transfer Learning',
      'Model Evaluation and Calibration',
      'Document Image Processing',
      'Backend Engineering',
      'Offline-First Systems',
      'Geospatial Data',
      'Edge AI',
      'Python',
      'PyTorch',
      'OpenCV',
      'FastAPI',
      'PostgreSQL',
      'TypeScript',
      'React',
      'Next.js',
    ],
    sameAs: socialLinks.filter((s) => s.platform === 'GitHub' || s.platform === 'LinkedIn').map((s) => s.url),
  };
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: 'Joshua Winyelsum',
    description: PERSON_DESCRIPTION,
    inLanguage: 'en',
    publisher: { '@id': PERSON_ID },
  };
}

export function structuredData(path: string) {
  const meta = pageMeta(path);
  const url = abs(meta.path);
  const graph: Record<string, unknown>[] = [personNode(), websiteNode()];

  const project = projectByPath(path);
  if (project) {
    graph.push(projectNode(project), {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': projectId(project) },
      author: { '@id': PERSON_ID },
      inLanguage: 'en',
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: project.title, item: url },
        ],
      },
    });
  } else if (meta.path === '/cv') {
    graph.push({
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': PERSON_ID },
      inLanguage: 'en',
    });
  } else {
    graph.push(
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profile`,
        url: `${SITE_URL}/`,
        name: meta.title,
        description: meta.description,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
        inLanguage: 'en',
        hasPart: { '@id': `${SITE_URL}/#featured-projects` },
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#featured-projects`,
        name: 'Featured Projects',
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        itemListElement: featuredProjects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@id': projectId(p) } })),
      },
      ...allProjects.map(projectNode),
    );
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

const esc = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The SEO block of <head> for one route, as HTML. */
export function headTags(path: string): string {
  const meta = pageMeta(path);
  const url = abs(meta.path);
  const json = JSON.stringify(structuredData(path)).replace(/</g, '\\u003c');

  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="author" content="Joshua Winyelsum" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:type" content="${meta.type === 'article' ? 'article' : meta.type === 'profile' ? 'profile' : 'website'}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:site_name" content="Joshua Winyelsum" />`,
    `<meta property="og:image" content="${OG_IMAGE.url}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${esc(OG_IMAGE.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE.url}" />`,
    `<meta name="twitter:image:alt" content="${esc(OG_IMAGE.alt)}" />`,
    `<link rel="alternate" type="text/markdown" href="${SITE_URL}/llms.txt" title="Site summary for language models" />`,
    `<script type="application/ld+json" id="structured-data">${json}</script>`,
  ]
    .map((line) => `    ${line}`)
    .join('\n');
}
