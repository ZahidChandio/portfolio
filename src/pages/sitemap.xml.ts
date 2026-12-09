import { SITE, LAST_MODIFIED, services, caseStudies } from '../data/site';

const lastmod = LAST_MODIFIED;
const paths = ['/', '/services/', ...services.map((s) => `/services/${s.slug}/`), '/work/', ...caseStudies.map((p) => `/work/${p.slug}/`)];

export function GET() {
  const urls = paths.map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
