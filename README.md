# zahidchandio.com

Portfolio and lead-generation site for Zahid Chandio, full-stack developer
(Next.js, React, Supabase, Stripe). Live at [www.zahidchandio.com](https://www.zahidchandio.com).

Built with [Astro](https://astro.build) as a fully static site: no client-side framework,
about 1 KB of inline JS (mobile menu close, copy-email button). Hosted on Vercel; every
push to `main` deploys production, so changes go through a branch and a pull request.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## Where things live

- `src/data/site.ts`: all copy (services, case studies, testimonials, experience, stats)
- `src/pages/`: home, `services/`, `work/`, `404`, and `sitemap.xml` (generated from the data)
- `src/layouts/Base.astro`: head/SEO tags, nav, footer
- `src/styles/global.css`: design tokens (light and dark), type, buttons
- `src/assets/`: images, optimised to WebP at build time
- `public/`: favicon, `og.png` share image, `robots.txt`, `profile.jpg`

See `CLAUDE.md` for the rules on content, SEO and design.
