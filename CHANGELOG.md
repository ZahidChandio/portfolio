# Changelog — zahidchandio.com revamp

## 2026-12-06 — Design refresh PR created

- **Pull request:** https://github.com/ZahidChandio/portfolio/pull/3 —
  "Design refresh: theme, fonts, nav, light Work section", branch
  `design/theme-fonts-nav-2026-12-06` → `main`, head commit
  `8c00c615989147fdcac9b2230dbbf218c8956a69`. **Not merged, not deployed.**
- **Overlap with PR #2:** this PR is based on `main`, so it includes the
  whole PR #2 SEO package plus the design refresh. Zahid can either merge
  this PR instead of PR #2 (it supersedes it — close PR #2 after merging),
  or merge PR #2 first, in which case this PR will need a rebase. PR #2
  was NOT rebased or closed; that decision is his.
- **Reviewer:** formal review request to @ZahidChandio failed — GitHub says
  "Review cannot be requested from pull request author" (the PR is authored
  as ZahidChandio via the GitHub App), so the PR body @-mentions
  @ZahidChandio prominently at the top instead. Standing rule: every PR in
  this repo must ask Zahid for review; see REVAMP-NOTES.md §7.
- **Blocker before merging:** `profile.jpg` / `profile.webp` are NOT on
  `main` and could not be uploaded via the GitHub connector (UTF-8 text
  only). They are NOT on this branch either (verified). Add them to the
  branch (GitHub web UI drag-and-drop, or a local git push) before merging,
  or the hero photo — now also in the nav logo — 404s in the Vercel
  preview / production. Note: DESIGN-NOTES.md §7 incorrectly says the
  photo is already on `main` — it is not; `main` @ `2b9d269` has no
  `profile.jpg`. The PR body carries the corrected blocker note.
- **Design changes in this PR:** refined dark theme (dim grey
  `#6f685d` → `#9a9082`, WCAG AA pass), light warm-paper Work section
  (`#f4efe6`) on the homepage and `/work/*` pages, variable Fraunces +
  Inter + JetBrains Mono fonts, nav with profile-photo logo, Contact
  link, active state, rebuilt mobile nav (SVG hamburger + backdrop),
  progressive-enhancement reveal. No copy, titles, meta, schema, sitemap
  or URLs changed. See DESIGN-NOTES.md for full detail.

## 2026-12-06 — PR created

- **Pull request:** https://github.com/ZahidChandio/portfolio/pull/2 —
  "SEO revamp: multi-page services & case studies", branch
  `revamp/seo-multi-page-2026-12-06` → `main`, head commit `27b633ab`
  (plus a test-file cleanup commit; see below). **Not merged, not deployed.**
- **Reviewer:** review request to @ZahidChandio failed — GitHub says
  "Review cannot be requested from pull request author" (the PR is authored
  as ZahidChandio via the GitHub App), so the PR body @-mentions
  @ZahidChandio prominently at the top instead. Standing rule: every PR in
  this repo must ask Zahid for review; see REVAMP-NOTES.md §7.
- **Blocker before merging:** `profile.jpg` / `profile.webp` (and the 6
  screenshot PNGs) could not be uploaded via the GitHub connector, which
  only accepts UTF-8 text — `push-files` rejects binary ("snapshot file
  `profile.jpg` is not UTF-8") and `create_or_update_file` stores base64
  text instead of the image (verified with a test file, since deleted).
  Add `profile.jpg` + `profile.webp` to the branch (GitHub web UI
  drag-and-drop, or a local git push) before merging, or the hero photo
  404s in the Vercel preview. Screenshots are in
  `docs/pr-screenshots/` locally and attached in chat.

## 2026-12-06 — SEO + multi-page revamp (PR-ready, NOT deployed)

Base: `ZahidChandio/portfolio` @ `main` commit `2b9d269` (Dec 6, 2026).
No push to `main`, no merge, no deploy was made. This package is a local
copy for review; see `REVAMP-NOTES.md` for the approval / PR steps.

### Added
- 6 service pages: `/services/prototype-to-production/`,
  `/services/auth-security-roles/`, `/services/payments-billing-stripe/`,
  `/services/saas-multi-tenant-apps/`, `/services/api-crm-integrations/`,
  `/services/portals-internal-tools/` — each with its own title, meta
  description, OG/Twitter tags, canonical, BreadcrumbList + Service JSON-LD.
- 3 case-study pages: `/work/optikpi-marketing-automation/`,
  `/work/patient-scheduling-platform/`, `/work/mortgage-broker-portal/` —
  each with its own title/meta/canonical and CreativeWork JSON-LD.
- Hub pages `/services/` and `/work/` listing all 6 services / all 9 projects.
- `profile.jpg` (460×460, 35 KB) + `profile.webp` (27 KB) in the hero,
  with `<picture>`, `fetchpriority="high"`, width/height, and alt text
  "Zahid Chandio, full-stack developer". Source: GitHub avatar
  `https://avatars.githubusercontent.com/u/100179689?v=4` (a real photo —
  see REVAMP-NOTES.md).
- `vercel.json`: `cleanUrls: true`, `trailingSlash: false`, security
  headers (nosniff, DENY framing, referrer + permissions policies),
  1-day cache for `/assets/*` and images.
- `404.html`: custom not-found page, `noindex`, same nav/footer.
- Skip link, working mobile nav (toggle button, `aria-expanded`, closes
  on link click / Escape), `:focus-visible` styles, `scroll-padding-top`
  so focused/anchored content is not hidden under the sticky nav.

### Changed
- `index.html`: CSS/JS extracted to `assets/css/main.css` and
  `assets/js/main.js` (no build step, no framework added); hero is now a
  two-column layout with the photo; service cards link to their service
  pages; the top 3 project cards link to their case studies; nav links
  are absolute (`/services/`, `/work/`, `/#stack` …) so they work from
  subpages; footer gains Services/Work links; Person JSON-LD gains
  `image` (profile.jpg) and ProfilePage gains `dateModified: 2026-12-06`;
  added `robots` meta, `og:site_name`/`og:locale`/`og:image:alt`,
  `twitter:title`/`twitter:description`/`twitter:image:alt`,
  `apple-touch-icon`.
- `sitemap.xml`: 1 URL → 12 URLs (home + services hub + 6 services +
  work hub + 3 case studies), all `lastmod 2026-12-06`. No `<priority>` /
  `<changefreq>` (Google ignores them).
- Home + OptiKPI meta descriptions trimmed to ~160 characters.

### Deliberately NOT changed
- Page title / H1: kept "Zahid Chandio — Full-Stack Developer |
  Next.js, Supabase & Stripe". The v3 title ("Next.js Developer |
  SaaS MVPs & AI Apps to Production | Supabase", 64 chars) is still
  unapproved, with four capability yes/no's outstanding — it is an
  approval option in REVAMP-NOTES.md, not applied.
- Stats "47 projects delivered" / "$80K+ earned": kept exactly as-is.
  They are unverified against Upwork (verified record: 35 ratings,
  4.99/5, $32/hr, Top Rated Plus) — flagged for Zahid to confirm.
- All project/service copy, stack lists, experience, certifications:
  unchanged in wording; subpage text reuses homepage copy only.
- No Cal.com / Google Form links added anywhere, and none on Upwork.
- Visual identity unchanged: dark `#0f0e0c`, Fraunces/Inter/JetBrains
  Mono, orange `#ff6a3d`.
- No library, framework or build step introduced.

### Fixed during validation
- First CSS extraction grabbed the tiny `<noscript>` style block instead
  of the main stylesheet, and the homepage `<noscript>` tag was left
  malformed (`<noscript></head>`). Both fixed and re-validated: the full
  original stylesheet (9,392 bytes + additions) is now in
  `assets/css/main.css`, and the homepage noscript fallback is restored.

## 2026-12-06 — Codex review fixes (round 1, PR #3)

Codex review 6210803626 (commit `c4527cd`, 13:11 UTC), 3 findings, all P2.
Zahid asked for the loop to continue until Codex is happy.

- **Fixed — trailing-slash routing (vercel.json):** `trailingSlash: false`
  → `true`. All canonicals, sitemap entries and internal links already use
  trailing slashes, so this one-line change makes Vercel serve those URLs
  directly instead of 308-redirecting them to slashless paths (Vercel docs,
  checked 6 Dec 2026). No HTML changes needed.
- **Fixed — mobile nav without JavaScript (assets/css/main.css):** the
  mobile links were hidden unconditionally and only shown by JS. Now the
  links show as a stacked list by default and the toggle only appears once
  JS runs (main.js adds `html.js`); with JS the panel behaves exactly as
  before. Verified with a no-JS render (script removed) at 390px.
- **Not a new finding on this PR — breadcrumb (already fixed):** the design
  package already scopes the sticky nav to
  `nav[aria-label="Main navigation"]`; the breadcrumb
  (`nav.breadcrumb`) is not sticky. Codex flagged this only on PR #2.
- **Open, not fixable via the GitHub connector — profile images:**
  `profile.jpg` / `profile.webp` are still not on the branch (connector
  accepts UTF-8 text only). Zahid must add them via web UI / local git
  push before merging; the hero photo and nav logo will 404 until then.
  Do NOT hotlink the avatar instead.
