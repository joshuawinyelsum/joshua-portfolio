import { useEffect } from 'react';
import { SITE_URL, pageMeta, structuredData } from '../data/seo';

const setAttr = (selector: string, attr: string, value: string) => {
  document.head.querySelector(selector)?.setAttribute(attr, value);
};

/**
 * Keeps the document head in step with client-side navigation. The first
 * load already has the right head from the prerender; this covers moving
 * between pages without a reload.
 */
export function usePageMeta(path: string) {
  useEffect(() => {
    const meta = pageMeta(path);
    const url = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;
    document.title = meta.title;
    setAttr('meta[name="description"]', 'content', meta.description);
    setAttr('link[rel="canonical"]', 'href', url);
    setAttr('meta[property="og:title"]', 'content', meta.title);
    setAttr('meta[property="og:description"]', 'content', meta.description);
    setAttr('meta[property="og:url"]', 'content', url);
    setAttr('meta[name="twitter:title"]', 'content', meta.title);
    setAttr('meta[name="twitter:description"]', 'content', meta.description);
    const ld = document.getElementById('structured-data');
    if (ld) ld.textContent = JSON.stringify(structuredData(path));
  }, [path]);
}
