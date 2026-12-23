# CLAUDE.md

Portfolio and lead-generation site for Zahid Chandio, freelance full-stack developer
(www.zahidchandio.com). Its job: turn founders with AI-built prototypes into clients,
and rank for "Zahid Chandio" plus the service keywords. Judge every change by that.

## Stack

- Astro (static output, `dist/`), no client-side framework. Plain CSS, tokens in
  `src/styles/global.css`, component styles scoped in `.astro` files.
- All copy lives in `src/data/site.ts` (services, projects, testimonials, experience)
  and `src/data/articles.ts` (articles, each linked to one service).
  Pages render from it; do not hard-code content in pages.
- Images go in `src/assets/` and are rendered with `astro:assets` `<Image>` / `<Picture>`.

## Workflow (hard rules)

- Every push to `main` deploys production. Work on a branch, open a PR, never push or
  merge to `main`.
- Every PR must ask @ZahidChandio for review. A formal review request fails (he is the
  PR author), so @-mention him at the top of the PR body instead. He merges, not Claude.

## Content truth (hard rules)

- Only publish claims that can be verified on his Upwork profile, GitHub, LinkedIn or
  portfolio descriptions he wrote. No invented clients, metrics, results, logos or
  compliance claims (no HIPAA/SOC 2/GDPR claims).
- Testimonials are verbatim Upwork reviews. Trimming is allowed (mark with `…`),
  rewording is not. Attribute by project and date, never invent a client name.
- Profile stats (checked 2026-12-23): 100% Job Success, Top Rated Plus, 47 jobs,
  $80K+ earned, 38 reviews. Re-check on Upwork before changing them.
- Contact paths are email (`zahid@zahidchandio.com`) and the Upwork profile only.
  No Cal.com, Calendly or form links (Upwork off-platform risk).

## SEO (URLs are indexed)

- Never rename a slug or URL. All URLs end with a trailing slash; canonicals match.
- `sitemap.xml` is generated from `src/data/site.ts` by `src/pages/sitemap.xml.ts`.
  New pages appear in it automatically.
- One `<h1>` per page, unique `<title>` and meta description, JSON-LD matching the
  visible content (Person/ProfilePage on home, Service on services, CreativeWork on work).
- Titles 60 characters or fewer, meta descriptions 155 or fewer, so Google shows them whole.
  Article titles carry no "| Zahid Chandio" suffix; the byline and site name do that job.
- Article paragraphs and list items may link inside the site with `[text](/path/)`
  (rendered by `src/lib/inline.ts`; external links are not turned into links). Every new
  article links to its service page and to two or three related articles, and older articles
  get a link back where it fits.
- `public/<key>.txt` is the IndexNow key, used by `.github/workflows/indexnow.yml` to tell Bing
  about pages after each deploy. Never rename or delete it.

## Design system

- Light and dark both supported, following `prefers-color-scheme`. Test both.
- One accent (signal green, `--accent`), used sparingly: status, emphasis, hover.
  Primary buttons are ink-on-paper, not accent-filled.
- Type: Geist + Geist Mono (self-hosted via Fontsource). No serif display faces.
- Radius: buttons and pills fully round; cards `--r-card`; images inside cards `--r-img`.
- Visible copy uses no em dashes or en dashes. Use a period, comma, colon or hyphen.
- No small uppercase "eyebrow" label above every section heading (one or two per page, max).
- Motion is CSS only, motivated (reveal, hover, feedback) and disabled under
  `prefers-reduced-motion`. Do not add animation libraries.
- Icons: Phosphor (`@phosphor-icons/core`). Brand logos: `simple-icons`. No hand-drawn SVG.
- No fake UI mockups built from divs. Project visuals are real screenshots only.

## Quality bar

- WCAG 2.2 AA: contrast 4.5:1 for text, visible `:focus-visible`, skip link, 44px targets,
  everything usable without JavaScript.
- Ship no more JS than the menu and copy-email button need. Lighthouse 95+ on mobile.
- Before calling a change done: `npm run build`, then look at it at 390px and 1440px
  in both colour schemes.
