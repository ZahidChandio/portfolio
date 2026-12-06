# Revamp notes — zahidchandio.com (Dec 6, 2026)

PR-ready package. **Nothing was pushed to GitHub, merged, or deployed.**
Base: `ZahidChandio/portfolio`, branch `main`, commit
`2b9d269aae6db122137e43b434821c722e1635ca` (Dec 6, 2026). Static site,
plain HTML/CSS, no build step, hosted on Vercel. README warning honoured:
every push to `main` deploys to production, so this work lives only in
`revamp-work/` until Zahid approves a branch + PR.

## 1. What the audit found (Dec 6, live checks)

- Live site was already a real, professional single page (6 services,
  9 projects, NUST BS 2020–2024, Google SEO Fundamentals cert) — not the
  Nov 24 v1. This revamp is polish + SEO, not a rebuild.
- Biggest issue: not indexed (`site:zahidchandio.com` returned nothing in
  a general web-search check — an indicator, not a Search Console verdict)
  and no separate URLs for services/projects, so they could not rank as
  separate Google results. That blocked the Day 30 goal of owning 4+ top
  results for "Zahid Chandio".
- `robots.txt` and `sitemap.xml` already existed (sitemap: homepage only).
- Nav links were hidden under 900px with no menu; no skip link; no
  profile photo on the site; no 404 page; no `vercel.json`.

## 2. Profile photo — verdict: YES, usable

- Source: GitHub avatar `https://avatars.githubusercontent.com/u/100179689?v=4`
  (Zahid said he could download/attach it).
- It **is a real photo of him**: bearded man, arms crossed, red/blue plaid
  shirt, plain light wall background. 460×460 JPEG, 34 KB, sharp enough
  for web use. Not a logo, illustration or placeholder.
- Shipped as `profile.jpg` (460×460, quality 82, progressive, 35 KB) and
  `profile.webp` (quality 80, 27 KB), served via `<picture>` (WebP first,
  JPEG fallback), `width`/`height` set (no layout shift), `fetchpriority="high"`,
  alt "Zahid Chandio, full-stack developer", caption "Zahid Chandio — Karachi, PK".
- Caveat: it is a waist-up casual photo, not a studio headshot. It fits the
  site's warm, personal tone. If he prefers a tighter headshot crop, only
  `profile.jpg`/`profile.webp` need swapping — no code change.
- `og.png` (1200×630, text-only graphic) inspected and kept unchanged.
- Person JSON-LD now has `"image": "https://www.zahidchandio.com/profile.jpg"`
  (Google recommends a real profile photo in ProfilePage markup, and says
  not to use a placeholder — this is a real photo, so it qualifies).

## 3. What changed, file by file

| File | Change |
|---|---|
| `index.html` | Hero now two-column with photo; skip link; mobile nav toggle; nav links absolute; service cards → service pages; top-3 project cards → case studies; footer links; CSS/JS extracted; JSON-LD `image` + `dateModified`; added robots/OG/Twitter/apple-touch-icon meta; home description trimmed to ~161 chars. Content/stats unchanged. |
| `assets/css/main.css` | Full original stylesheet (9,392 bytes) + additions: skip link, `:focus-visible`, nav toggle + mobile panel, hero grid/photo, breadcrumb, page-hero/prose/related styles, `scroll-padding-top: 84px`, reduced-motion `scroll-behavior: auto`. |
| `assets/js/main.js` | Year + reveal observer (with no-`IntersectionObserver` fallback) + mobile nav toggle (aria-expanded, close on link click / Escape). Deferred, 1.3 KB, no library. |
| `services/index.html` | New hub listing all 6 services, ItemList JSON-LD. |
| `services/<6 slugs>/index.html` | New pages, each: unique title (42–68 chars), meta description (124–165 chars), canonical, OG/Twitter, BreadcrumbList + Service JSON-LD (provider = Person, areaServed Worldwide). Text reuses homepage copy + generic "what I check first" framing — no new client claims or numbers. |
| `work/index.html` | New hub listing all 9 projects verbatim. |
| `work/optikpi-marketing-automation/`, `work/patient-scheduling-platform/`, `work/mortgage-broker-portal/` | New case-study pages, CreativeWork JSON-LD, full homepage copy + outcomes/stack. |
| `sitemap.xml` | 1 → 12 URLs, `lastmod 2026-12-06`. No `<priority>`/`<changefreq>`. |
| `robots.txt` | Unchanged (already correct: `Allow: /` + sitemap line). |
| `vercel.json` | New: `cleanUrls`, `trailingSlash: false`, security headers, 1-day cache for assets/images. No build/output settings — static root is the output. |
| `404.html` | New: same chrome, `noindex, follow`, links home/services/work. |
| `profile.jpg`, `profile.webp` | New (see §2). |
| `README.md`, `CHANGELOG.md`, `REVAMP-NOTES.md` | Updated / new. |

No library, framework or build step was introduced — deliberately. The
repo is plain HTML/CSS on Vercel by design; a framework would add JS
weight (INP risk), a build step, and a migration Zahid did not ask for.
No versioned dependency is used at all, so there is nothing to pin.

## 4. What was deliberately NOT changed, and why

- **Title/H1 kept live.** "Zahid Chandio — Full-Stack Developer |
  Next.js, Supabase & Stripe" (65 chars). The v3 title "Next.js Developer |
  SaaS MVPs & AI Apps to Production | Supabase" (64 chars) is still
  unapproved, with four capability yes/no's outstanding (Stripe
  subscriptions & webhooks; Supabase RLS/migrations; multi-tenant/
  multi-role SaaS; taking over existing codebases). **Approval option:**
  if Zahid approves the v3 title + all four capabilities, the title,
  H1-adjacent meta and the prototype-to-production page title can be
  switched in one small commit — the service pages already use
  role-first wording ("Next.js Developer") in two of their titles.
- **"47 projects delivered" / "$80K+ earned" kept exactly as-is.**
  Unverified against Upwork. Verified record is 35 ratings, 4.99/5,
  $32/hr, Top Rated Plus. 47 vs 35 is plausible (not every project is
  rated) and is not a contradiction, but $80K+ has not been verified —
  Zahid should confirm both before the revamp leans on them harder.
- **No Cal.com / Google Form links** added anywhere, and none on Upwork
  (off-platform contact risk). CTAs remain email
  `mailto:zahid@zahidchandio.com` and the Upwork profile link.
- **No new facts invented.** Subpage body text is homepage copy plus
  generic process framing. No testimonials, client names, results or
  compliance claims (no HIPAA/FHIR/HL7/telemedicine) were added.
- **Visual identity unchanged**: dark `#0f0e0c`, Fraunces/Inter/JetBrains
  Mono, orange `#ff6a3d`, same stats/services/work/stack/experience.

## 5. Research — latest 2026 info (checked Dec 6, 2026)

- **Core Web Vitals thresholds did not change in 2026.** LCP ≤ 2.5s,
  INP ≤ 200ms, CLS ≤ 0.1, at the 75th percentile of real users, mobile
  and desktop separately. INP replaced FID in March 2024 — still the
  last structural change. INP is the most-failed metric (~43% of sites
  miss 200ms), which is why this revamp adds no JS weight and keeps the
  single tiny deferred script. Sources: web.dev via
  extralargemarketing.com/blog/core-web-vitals-2026-what-still-matters
  (updated Dec 2026); nocubical.com/blog/core-web-vitals-2026;
  seoryon.com/academy/core-web-vitals-inp.
- **Technical SEO 2026:** sitemap `<lastmod>` is used only when
  trustworthy; `<priority>`/`<changefreq>` are ignored by Google;
  sitemaps do not force indexing; main content must be in the HTML
  (AI crawlers often do not run JS — this site's content is all
  server-rendered HTML, good); FAQ rich results stopped for general
  sites on May 7, 2026 and HowTo in Sep 2023, so no FAQ/HowTo markup
  was added; Google ignores `llms.txt`. Source:
  involvedigital.com/insights/technical-seo-foundations-2026
  (updated Sep 30, 2026, docs checked Sep 2026);
  activeskill.dev/blog/sitemaps-robots-structured-data-2026.
- **Structured data:** JSON-LD is the recommended format; markup must
  match visible page content; ProfilePage requires `mainEntity` Person
  with `name`, and Google recommends `description`, `image` (real photo,
  no placeholder) and `sameAs`; Service/CreativeWork are valid
  schema.org vocabulary but earn no Google rich result — they are used
  here for disambiguation, not for a promised feature. Sources:
  brandbuddee.com/guides/structured-data/ (checked against Google docs
  Nov 16, 2026); beingeo.com/articles/profilepage-structured-data-author-pages/
  (Dec 1, 2026); andme.agency/guides/structured-data-2026/ (Nov 2026).
- **Accessibility / UX:** WCAG 2.2 AA baseline — one H1 per page,
  skip link as first focusable element, visible `:focus-visible`,
  4.5:1 text contrast, ≥44×44px targets, focus not obscured by sticky
  headers (`scroll-padding-top`), `prefers-reduced-motion` honoured.
  Sources: kindatechnical.com/building-a-tech-career/building-a-portfolio-site.html;
  skills.lc accessibility-compliance (verified against WCAG 2.2 AA, Apr 2026).
- **Vercel static config:** `cleanUrls: true` + `trailingSlash: false`
  gives one canonical URL form per page (no `.html` / duplicate-slash
  variants); headers and cache in `vercel.json` so settings are
  versioned with the code. Sources: royportas.com/posts/deploying-tanstack-start-static-to-vercel
  (early 2026); ssg-production.com …/configuring-vercel-for-hugo-and-eleventy/.

## 6. Validation performed (local, Dec 6, 2026)

- Served with `python3 -m http.server`: all 12 sitemap URLs + CSS/JS/
  images/sitemap/robots/favicon return **200**; a missing URL returns **404**.
- Every page: exactly **1× H1**, unique title (30–71 chars), unique meta
  description (113–189 chars; two are ~178 chars and will truncate in
  search snippets — cosmetic, not an error), canonical present, OG +
  Twitter tags present and matching the title, JSON-LD parses as valid
  JSON, all internal links resolve to a real file, all `<img>` have alt.
- `sitemap.xml` parses as valid XML; `vercel.json` parses as valid JSON;
  `assets/js/main.js` passes `node --check`.
- No duplicate `id`s per page; skip link + `main#main` present on all pages.
- Two bugs caught and fixed during validation (see CHANGELOG.md): the CSS
  extraction initially grabbed the 33-byte `<noscript>` style block instead
  of the 9,392-byte main stylesheet, and the homepage `<noscript>` tag was
  left malformed. Both fixed and re-validated.

## 7. What still needs doing after approval (not done here)

**Standing rule (Dec 6, 2026, set by Zahid): every PR in this repo must ask Zahid
(@ZahidChandio) for review.** When a PR is created, request a review from
`ZahidChandio` via the PR's `reviewers` field; if the API/MCP cannot request a
review from the repo owner (e.g. he is the PR author in GitHub's view), @-mention
@ZahidChandio prominently at the top of the PR body asking for his review, and
assign the PR to him if possible. He reviews and merges if it looks good.
Never merge a PR for him, never push to `main`.

1. **Zahid confirms:** (a) the 47 / $80K+ figures, (b) the v3 title +
   four capability yes/no's (see §4), (c) that he is happy with the
   profile photo in the hero.
2. **Create the branch + PR (no deploy yet):** from a clean checkout of
   `ZahidChandio/portfolio` @ `main`:
   ```bash
   git checkout -b revamp/seo-multi-page-2026-12-06
   # copy the contents of revamp-work/ over the repo root, then:
   git add -A && git commit -m "SEO revamp: multi-page services & case studies, profile photo, mobile nav, sitemap, vercel.json" && git push -u origin revamp/seo-multi-page-2026-12-06
   gh pr create --title "SEO revamp: multi-page services & case studies" --body "See REVAMP-NOTES.md. No deploy until approved."
   ```
   Vercel will build a **preview** deployment for the PR — review that,
   not production. Merge only when Zahid says so; merging to `main`
   deploys to production.
3. **After merge:** submit `https://www.zahidchandio.com/sitemap.xml` in
   Google Search Console (verify the property first if not already done),
   request indexing for the 11 new URLs, then re-check
   `site:zahidchandio.com` and the "Zahid Chandio" name search after a
   few days — that is the Day 30 scoreboard re-measure. Expect indexing
   to take days, not minutes; a sitemap does not guarantee indexing.
4. Optional follow-ups (not in this PR): a tighter headshot crop if he
   wants one; Search Console / analytics wiring (could not be verified
   from the repo); the remaining 6 project pages if the top-3 split
   proves its worth.
