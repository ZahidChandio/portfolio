import { SITE, LAST_MODIFIED, services, caseStudies } from '../data/site';
import { articles } from '../data/articles';

// Each URL gets the date its content last changed, so Google can trust <lastmod>.
// Pages built from site.ts use LAST_MODIFIED (bump it when copy changes); articles use their own date.
const newest = (dates: string[]) => dates.reduce((a, b) => (new Date(b) > new Date(a) ? b : a));
const articlesUpdated = newest(articles.map((a) => a.updated));
const entries: [string, string][] = [
  ['/', LAST_MODIFIED],
  ['/services/', LAST_MODIFIED],
  ...services.map((s): [string, string] => [`/services/${s.slug}/`, LAST_MODIFIED]),
  ['/work/', LAST_MODIFIED],
  ...caseStudies.map((p): [string, string] => [`/work/${p.slug}/`, LAST_MODIFIED]),
  ['/articles/', articlesUpdated],
  ...articles.map((a): [string, string] => [`/articles/${a.slug}/`, a.updated]),
];

export function GET() {
  const urls = entries.map(([p, lastmod]) => `  <url><loc>${SITE}${p}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
