import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { createServer } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import contactHandler from './api/contact';

function contactApiDevPlugin(): Plugin {
  return {
    name: 'contact-api-dev',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res, next) => {
        if (req.method === 'POST') {
          const env = loadEnv(server.config.mode, process.cwd(), '');
          Object.assign(process.env, env);

          try {
            await contactHandler(req, res);
          } catch (err: any) {
            if (!res.headersSent) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: err?.message || 'Internal server error' }));
            }
          }
        } else {
          next();
        }
      });
    },
  };
}

/**
 * Prerender every public route to static HTML after the client build, so the
 * content (identity, projects, research, technologies, links) is in the
 * initial response for crawlers, AI assistants and visitors without
 * JavaScript. Each page gets its own title, description, canonical URL,
 * social tags and JSON-LD, and /llms.txt and /sitemap.xml are written from
 * the same data (src/data/seo.ts, src/data/machineReadable.ts).
 */
function prerenderPortfolio(): Plugin {
  return {
    name: 'portfolio-prerender',
    apply: 'build',
    async closeBundle() {
      const root = process.cwd();
      const ssr = await createServer({
        configFile: false,
        root,
        plugins: [react()],
        logLevel: 'error',
        server: { middlewareMode: true, hmr: false },
        appType: 'custom',
      });

      try {
        const { render, prerenderRoutes, headFor, llmsTxt, sitemapXml } = await ssr.ssrLoadModule('/src/entry-server.tsx');
        const template = await readFile(resolve(root, 'dist/index.html'), 'utf8');
        const start = '<!--seo:start-->';
        const end = '<!--seo:end-->';
        if (!template.includes(start) || !template.includes(end) || !template.includes('<div id="root"></div>')) {
          throw new Error('prerender: index.html is missing the SEO markers or the empty root element');
        }

        for (const route of prerenderRoutes as string[]) {
          const markup = render(route);
          const head = headFor(route) as string;
          const html = template
            .replace(template.slice(template.indexOf(start), template.indexOf(end) + end.length), `${start}\n${head}\n    ${end}`)
            .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
          const output = route === '/' ? resolve(root, 'dist/index.html') : resolve(root, `dist${route}/index.html`);
          await mkdir(dirname(output), { recursive: true });
          await writeFile(output, html);
        }
        await writeFile(resolve(root, 'dist/llms.txt'), llmsTxt());
        await writeFile(resolve(root, 'dist/sitemap.xml'), sitemapXml(new Date().toISOString().slice(0, 10)));
        console.log(`prerendered ${(prerenderRoutes as string[]).length} routes`);
      } finally {
        await ssr.close();
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), contactApiDevPlugin(), prerenderPortfolio()],
});

