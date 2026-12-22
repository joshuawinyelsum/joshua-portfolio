import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { AppContent } from './App';
import { ThemeProvider } from './contexts/ThemeContext';

export { prerenderRoutes, headTags as headFor } from './data/seo';
export { llmsTxt, sitemapXml } from './data/machineReadable';

/**
 * Build-time render of one route to HTML (see the prerender plugin in
 * vite.config.ts). The browser app replaces this markup when it starts, so
 * the HTML only has to be complete and readable, not hydration-identical.
 */
export function render(url: string) {
  return renderToString(
    <React.StrictMode>
      <ThemeProvider>
        <StaticRouter location={url}>
          <AppContent />
        </StaticRouter>
      </ThemeProvider>
    </React.StrictMode>,
  );
}
