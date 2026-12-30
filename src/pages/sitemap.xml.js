import { ROUTES, NOINDEX, X_DEFAULT } from '../i18n/index.js';
export function GET({ site }) {
  const abs = (p) => new URL(p, site).href;
  const urls = Object.entries(ROUTES).filter(([k]) => !NOINDEX.includes(k)).flatMap(([, r]) => {
    const alt = [...Object.entries(r), ['x-default', r[X_DEFAULT]]].map(([l, p]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${abs(p)}"/>`).join('');
    return Object.values(r).map((p) => `<url><loc>${abs(p)}</loc>${alt}</url>`);
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
}
