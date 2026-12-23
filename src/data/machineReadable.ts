import type { Project } from '../types';
import { allProjects, projectPath, featuredProjects } from './projects';
import { researchAreas } from './research';
import { socialLinks } from './social';
import { IDENTITY, SITE_URL, prerenderRoutes } from './seo';

/**
 * Files for crawlers and AI assistants, written at build time from the same
 * data the pages render: /llms.txt (a Markdown summary, following the
 * llmstxt.org layout) and /sitemap.xml.
 */

const url = (path: string) => `${SITE_URL}${path === '/' ? '/' : path}`;
const link = (p: Project) => {
  const page = projectPath(p);
  return page ? url(page) : p.liveUrl ?? `${SITE_URL}/#all-projects`;
};

function featuredBlock(p: Project): string {
  const lines = [
    `### ${p.title}`,
    '',
    `${p.subtitle}. Status: ${p.statusLabel ?? p.status}.${p.role ? ` Role: ${p.role}.` : ''}`,
    '',
  ];
  if (p.context) lines.push(`Context: ${p.context}.`, '');
  if (p.problem) lines.push(`Problem: ${p.problem}`, '');
  lines.push(p.description, '');
  if (p.detail) {
    lines.push('What it does:', ...p.detail.does.map((d) => `- ${d}`), '');
    lines.push('Limitations:', ...p.detail.limitations.map((d) => `- ${d}`), '');
  }
  lines.push(`Technologies: ${p.technologies.join(', ')}.`, '');
  lines.push(`- [Project page](${link(p)})`);
  if (p.liveUrl && projectPath(p)) lines.push(`- [${p.status === 'IN PROGRESS' ? 'Test deployment' : 'Live'}](${p.liveUrl})`);
  return lines.join('\n');
}

export function llmsTxt(): string {
  const github = socialLinks.find((s) => s.platform === 'GitHub')!;
  const linkedin = socialLinks.find((s) => s.platform === 'LinkedIn')!;
  const others = allProjects.filter((p) => !featuredProjects.includes(p));

  return [
    '# Joshua Winyelsum',
    '',
    `> ${IDENTITY}, based in Ghana. He builds backend and offline-first software systems and investigates robust visual perception: computer vision that keeps working with ordinary phone cameras, poor light, limited data and unreliable connections.`,
    '',
    'He studies for a BSc in Computer Science at the University for Development Studies (UDS), Tamale. His engineering work covers backend APIs, offline-first web applications, data modelling and geospatial tools; his research work covers image classification under real capture conditions, document image processing, dataset auditing, calibration and abstention. There are no publications yet; research topics below are labelled by stage.',
    '',
    '## Engineering',
    '',
    '- Backend: Python, FastAPI, SQLAlchemy and Alembic, PostgreSQL, Redis, Celery',
    '- Frontend and offline-first: TypeScript, React, Next.js, progressive web apps, IndexedDB (Dexie), service workers',
    '- Computer vision and ML: PyTorch, torchvision (EfficientNet-B0 transfer learning), OpenCV, NumPy, Tesseract OCR, calibration and abstention',
    '- Geospatial and edge: Leaflet, MapLibre, Turf, FAO-56 water modelling, ESP32 (simulated in Wokwi)',
    '- Testing: pytest, Playwright, Vitest',
    '',
    '## Research direction',
    '',
    'Robust Visual Perception and Computer Vision for Real-World Environments.',
    '',
    ...researchAreas.map((r) => `- ${r.title} (${r.stage}): ${r.description}${r.evidence ? ` Evidence: ${r.evidence}.` : ''}`),
    '',
    `- [Research section](${SITE_URL}/#research)`,
    '',
    '## Featured projects',
    '',
    featuredProjects.map(featuredBlock).join('\n\n'),
    '',
    '## Other projects',
    '',
    ...others.map(
      (p) => `- [${p.title}](${link(p)}): ${p.summary} Status: ${p.statusLabel ?? p.status}.${p.role ? ` Role: ${p.role}.` : ''}`,
    ),
    '',
    '## Pages',
    '',
    `- [Home](${SITE_URL}/): profile, selected work, research, stack, experience, education`,
    `- [Curriculum vitae](${SITE_URL}/cv)`,
    `- [All projects](${SITE_URL}/#all-projects)`,
    '',
    '## Contact',
    '',
    `- [Contact form and details](${SITE_URL}/#contact)`,
    `- [GitHub](${github.url})`,
    `- [LinkedIn](${linkedin.url})`,
    '',
  ].join('\n');
}

export function sitemapXml(lastmod: string): string {
  const entries = prerenderRoutes.map((route) => {
    const priority = route === '/' ? '1.0' : '0.8';
    const changefreq = route === '/' ? 'weekly' : 'monthly';
    return `  <url>\n    <loc>${url(route)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;
}
