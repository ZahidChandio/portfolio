// /llms.txt: a plain-text (Markdown) summary of the site for AI assistants and
// agents, following the llms.txt proposal (https://llmstxt.org). Generated from
// the same data as the pages, so it never drifts from what visitors see.
// The earnings stat is left out on purpose (it is hidden from visitors in
// Pakistan, and this file is the same for everyone).
import type { APIRoute } from 'astro';
import {
  SITE, EMAIL, UPWORK, GITHUB, LINKEDIN, stats, services, caseStudies, moreProjects,
  testimonials, stackGroups, experience, certifications,
} from '../data/site';
import { articles } from '../data/articles';

export const GET: APIRoute = () => {
  const statLine = stats.filter((s) => !s.earnings).map((s) => `${s.value} ${s.label.toLowerCase()}`).join(', ');
  const lines = [
    '# Zahid Chandio',
    '',
    `> Full stack Next.js and Supabase developer (React, TypeScript, Stripe, Node.js, plus React Native and Flutter for mobile) based in Karachi, Pakistan (UTC+5), working with founders and teams worldwide. Specialises in taking AI-built prototypes (Lovable, Bolt, v0, Cursor, Claude) and SaaS MVPs to production: Supabase auth and row-level security, roles and RBAC, Stripe payments, API and CRM integrations. Top Rated Plus on Upwork: ${statLine}.`,
    '',
    `Hire or contact: email ${EMAIL} or Upwork ${UPWORK}. Typical engagement: a short brief, then a suggested approach and timeline, then milestone-based delivery with written updates and documentation.`,
    '',
    '## Services',
    ...services.map((s) => `- [${s.name}](${SITE}/services/${s.slug}/): ${s.short}`),
    '',
    '## Case studies',
    ...caseStudies.map((p) => `- [${p.name}](${SITE}/work/${p.slug}/) (${p.industry}; ${p.stack.join(', ')}): ${p.summary}`),
    '',
    '## Other projects',
    ...moreProjects.map((p) => `- ${p.name} (${p.industry}; ${p.stack.join(', ')}): ${p.summary}`),
    '',
    '## Articles',
    ...articles.map((a) => `- [${a.h1}](${SITE}/articles/${a.slug}/): ${a.dek}`),
    '',
    '## Stack',
    ...stackGroups.map((g) => `- ${g.name}: ${g.items.join(', ')}`),
    '',
    '## Experience',
    ...experience.map((e) => `- ${e.when}: ${e.role}, ${e.org}. ${e.text}`),
    '- Education: BS Software Engineering, National University of Sciences and Technology (NUST), 2020 to 2024.',
    `- Certifications: ${certifications.join('; ')}.`,
    '- Languages: English (fluent), Urdu (native).',
    '',
    '## Client reviews (verbatim from Upwork)',
    ...testimonials.map((t) => `- "${t.quote}" (${t.project}, ${t.date})`),
    '',
    '## Optional',
    `- [Home](${SITE}/)`,
    `- [GitHub](${GITHUB})`,
    `- [LinkedIn](${LINKEDIN})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
