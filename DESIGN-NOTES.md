# Design refresh — zahidchandio.com (Dec 6, 2026)

**Status: reviewable local package only. Nothing was pushed, merged, or
deployed. PR #2 was NOT touched, `main` was NOT touched.**

- Base: `~/workspace/goals/zahid-chandio-online-visibility/revamp-work/`
  (the SEO multi-page package behind PR #2, branch
  `revamp/seo-multi-page-2026-12-06`, head `b5eefdb2`).
- This package: `~/workspace/goals/zahid-chandio-online-visibility/revamp-work-design/`
  — a copy of that package, restyled. Same 12 pages, same URLs, same
  sitemap, same `vercel.json`, same 404.
- Preview locally:
  ```bash
  cd ~/workspace/goals/zahid-chandio-online-visibility/revamp-work-design
  python3 -m http.server 8123
  # open http://127.0.0.1:8123/
  ```

## 1. Research — 2025–2026 developer-portfolio design (checked Dec 6, 2026)

- **Clean/minimal wins; dark is the default for dev portfolios.**
  RemoteWorks, "Portfolio Design Trends for 2026" (updated ~Jan 2026):
  the portfolios that lead to interviews are clean and minimal, with
  clear hierarchy and whitespace; dark mode is the default for developer
  portfolios (it feels native to people who live in dark IDEs), and
  low-contrast grey text on dark is the failure mode to avoid.
  https://www.remoteworks.pro/blog/portfolio-design-trends-2026
- **Monochrome + one accent; near-black, not black.**
  UIXDraft, "Web Design Trends 2026" (Jul 16, 2026, updated Jul 26, 2026):
  near-black/near-white base + one saturated accent ages better than a
  five-colour palette; dark as the primary theme with a light toggle is
  increasingly the norm for dev/SaaS portfolios; oversized variable-weight
  type is the visual anchor. CreateToday's 32-example survey (2026):
  53.1% of best developer portfolios use a near-black background.
  https://www.uixdraft.com/blog/web-design-trends-2026 ·
  https://createtoday.io/examples?category=web-developer-portfolio
- **Typography creates the hierarchy.**
  GeekChamp, "19 Portfolio Design Trends for 2026" (2026, citing
  UXfolio's 2026 survey of 100+ hiring decision-makers: 72% prefer a
  portfolio website, 78% judge role fit mainly on portfolio/case studies):
  use type to create hierarchy, choose colour deliberately, keep gradients
  in a supporting role. Gleam Studio, "21 Best Portfolio Websites 2026"
  (screenshots taken Oct 16, 2026): the best sites say who you are, what
  you make, for whom, and where the work is on the first screen; show
  3–6 projects with outcomes, not thirty thumbnails.
  https://geekchamp.com/19-portfolio-design-trends-to-use-thoughtfully-in-2026/ ·
  https://www.gleamstudio.design/blog-post/best-portfolio-websites
- **Case studies over galleries; hybrid nav.**
  AwesomeSkills portfolio skill (2026 best practice): the 30-second test
  — who you are, what you do, best work, how to contact you — and a
  hybrid structure (sections on one home page, detailed case studies on
  separate routes). CoderStar, "Portfolio Building Guide 2026": hero =
  one-line headline + 1–2 CTAs, 4–8 featured projects, Lighthouse >90 on
  mobile, WebP images, unique title/meta per page.
  https://www.awesomeskills.dev/en/skill/agent-skills-mirror-interactive-portfolio ·
  https://coderstar.in/portfolio-building/portfolio-building-tips/
- **Fonts: variable fonts, Fraunces + Inter is a current pairing.**
  MadeGoodDesigns, "Best Google Font Pairings (2026)": prefer a variable
  font where offered (one file, every weight); Fraunces + Inter is the
  "modern heritage" portfolio pairing, and Instrument Serif + Inter is the
  distinctly-2026 alternative. The Crit, "Best Font Pairings for Designer
  Portfolios in 2026": Fraunces is a variable font whose optical sizes
  give display headlines character; Inter is the safest body font.
  A 2026 typography reference (compiled Jul 15, 2026) lists
  "Fraunces (black, tight) + Inter + Space Mono labels" as a signature
  2026 section-header pattern.
  https://madegooddesigns.com/best-google-font-pairings/ ·
  https://thecrit.co/resources/best-font-pairings-portfolio
- **Accessibility: WCAG 2.2 AA, and low contrast is the #1 failure.**
  A11yFlow, "Color Contrast WCAG 2.2" (2026, citing WebAIM Million 2026):
  83.9% of the top-million home pages had low-contrast text; body text
  needs 4.5:1, large text 3:1, UI components 3:1. Flinbu, "Accessible
  Dark Mode" (2026): dark mode has no looser rule — same ratios; use
  near-black (#121212-ish), not pure black, and off-white text, to avoid
  halation. https://www.a11yflow.dev/blog/color-contrast-wcag-developer-guide ·
  https://flinbu.co/blog/accessible-dark-mode-wcag

## 2. Audit — what was weak in the current theme (revamp-work)

Measured Dec 6, 2026 (WCAG relative-luminance ratios, computed locally):

| Pair | Ratio | Verdict |
|---|---|---|
| Ink `#f3eee4` on bg `#0f0e0c` | 16.7:1 | Pass |
| Muted `#a39b8d` on bg | 7.0:1 | Pass |
| **Dim `#6f685d` on bg / on card** | **3.5:1 / 3.2:1** | **FAIL AA 4.5:1** — used for service tags, stack labels, timeline dates, footer text (all normal-size text) |
| Accent `#ff6a3d` on bg | 6.8:1 | Pass |
| Button text `#140b07` on accent | 6.8:1 | Pass |

Other weaknesses found:
1. **Fonts loaded as 8 static weights** (Fraunces 400/600/800, Inter
   400/500/600, JetBrains Mono 400/500) — three families, eight files.
2. **Nav had no active state** — on a service/work page you could not tell
   where you were. No Contact link. Mobile toggle was a bare `☰` text
   character, with no animated icon, no backdrop, and the panel was a
   plain absolute dropdown. At ≤560px the Hire button was not the issue —
   the nav was.
3. **Reveal-on-scroll could hide content**: `.reveal` started at
   `opacity:0` in CSS, so if the IntersectionObserver never fired (or a
   screenshot was taken mid-transition), whole sections rendered faded or
   invisible. The first screenshot run of this refresh showed exactly
   that — "What I do", "Selected work", "The stack" all washed out.
4. **Active-state bug (mine, caught in screenshots)**: my first JS marked
   every homepage anchor link (Stack, Experience, Contact) active at
   once. Fixed — see §4.
5. **No visual rhythm break**: every section was the same dark warm
   surface, so the 9-project Work gallery — the longest, most
   text-heavy part — blended into the services above it.
6. **Cards were flat**: services used a 1px hairline grid with no lift;
   buttons had no shadow; the hero photo had no frame; section heads had
   no marker.
7. **Two latent CSS bugs, found only by screenshotting light pages**:
   (a) the `nav{…}` rule also styled `<nav class="breadcrumb">`, drawing
   a dark sticky bar behind every breadcrumb on light pages; (b) the
   Contact and footer sections had no background of their own, so on a
   light page their light text vanished (the "Hire me on Upwork" button
   rendered as an empty pill). Both fixed — see §4.

## 3. What changed — theme, fonts, nav

### Theme (kept recognisably Zahid's — dark, warm, orange)
- Tokens refined, not replaced: bg `#0f0e0c` → `#100f0d`, card
  `#1c1a16` → `#1e1b17`, elevated surface `#26221c` added, line
  `#2c2924` → `#3a342a` (visible borders), ink `#f3eee4` → `#f5f1e8`.
- **Dim grey fixed**: `#6f685d` → `#9a9082` — now **6.1:1 on bg,
  5.5:1 on cards (AA pass)**. Muted `#a39b8d` → `#b3aa9c` — **8.3:1**.
  Accent `#ff6a3d` kept (6.7:1); a deeper accent `#b8441a` is used for
  text on light surfaces (**4.7:1**).
- Spacing rhythm: section padding 110px → 112px, wrap max-width
  1160px → 1200px, padding 28px → 32px; spacing tokens `--s1…--s6`,
  radius 20px, and a shadow scale (`--shadow-sm/md/lg`) added.
- Section heads now carry a 48px accent rule above the heading; service
  cards lift on hover with an accent top-rule and a soft shadow; buttons
  have a shadow and a −2px hover lift; the hero photo has an offset
  accent frame; social links are pills, not bare underlines.
- **The one bold move — a light Work section (the contrast break).**
  `#work` on the homepage and all four `/work/*` pages (`body.work-page`)
  now use warm paper `#f4efe6` with dark ink `#1a1712` (15.6:1),
  muted `#5c554a` (6.4:1), paper cards `#fffdf8`, and the deep accent
  for tags/links. Nav, Contact and footer stay dark, so the page reads
  dark → paper → dark, like a gallery spread. Reasoning: the Work
  gallery is the longest, text-heaviest part of the site and the part a
  founder actually reads; paper gives it the highest readability and
  makes the 9 project cards pop, while the rest of the site keeps the
  dark developer identity the 2026 research supports. A full light theme
  was rejected — it would throw away the dark identity and the
  orange-on-dark accent that is the site's signature. The break is
  reversible in one place (remove the `#work` / `.work-page` rules).
- No full light/dark toggle was added: the audience is technical
  founders (dark is the 2026 default for them), a toggle would add a
  second theme to maintain, and the paper Work section already gives
  the contrast break. Revisit if Zahid wants one.

### Fonts (same pairing, upgraded to variable fonts)
- **Kept Fraunces + Inter + JetBrains Mono.** The 2026 sources above
  list Fraunces + Inter as a current "modern heritage" portfolio
  pairing, and changing the display face would break brand continuity
  with the Upwork/LinkedIn/portfolio identity. What changed is the
  loading: all three are now **variable fonts in one Google Fonts
  request** — Fraunces `ital,opsz,wght@0,9..144,400..800;1,9..144,400..800`,
  Inter `wght@400..700`, JetBrains Mono `wght@400..700`, `display=swap`,
  preconnect kept. That replaces 8 static weight files with 3 variable
  files (one per family), each covering its full weight range.
- Type scale tightened: H1 `clamp(48px,7vw,88px)`, line-height 0.98,
  letter-spacing −0.04em, Fraunces optical size 144; H2
  `clamp(36px,4.6vw,56px)`; lede 20px/1.6, max-width 600px; body 17px/1.65.
- `theme-color` updated `#0f0e0c` → `#100f0d` (13 pages).

### Nav (the most functional change)
- 72px tall (was 64px), stronger blur, 15px/500-weight links, Contact
  link added (Services, Work, Stack, Experience, **Contact**).
- **Logo now carries his photo**: a 36px circular `profile.jpg` with a
  2px accent ring beside "zahid chandio." — the 2026 personalisation
  pattern (headshot above the fold), and it makes the nav recognisable
  on subpages. Photo is decorative (`alt=""`, aria-label stays on the
  link); it is the same file already in the package.
- **Active state, done properly**: JS (`assets/js/main.js`) marks only
  `/services*` and `/work*` links with `aria-current="page"` + an
  accent underline/pill. Homepage anchors are never auto-marked active.
- **Mobile nav rebuilt**: the `☰` character is replaced by a real inline
  SVG hamburger that animates to an × when open; the panel is a
  shadowed dropdown with 17px links; a dimmed backdrop (created by JS)
  closes the menu on tap; Escape closes it and returns focus to the
  toggle. The Hire button is hidden at ≤560px (logo + toggle + button
  would crowd 390px); the hero CTAs carry the conversion there.
- Nav CSS is now scoped to `nav[aria-label="Main navigation"]` so the
  breadcrumb `<nav>` is never styled as a sticky bar (bug §2.7a).
- Contact and footer now have an explicit dark background, so they
  read correctly on light work pages (bug §2.7b).

### Motion & accessibility
- Reveal animation is now **progressive enhancement**: `.reveal` is
  fully visible by default; only when JS runs does `main.js` add
  `html.js`, which hides reveal elements until the observer fades them
  in. A failed observer can no longer leave content invisible.
- Motion stays subtle: 14px rise, 0.6s, `cubic-bezier(.22,1,.36,1)`.
  `prefers-reduced-motion` disables it (and the status-dot pulse and
  smooth scroll), as before.
- `:focus-visible` kept (3px accent outline, 3px offset); skip link kept
  and given a shadow; all images already had alt text; one H1 per page
  unchanged.

## 4. Bugs caught by screenshotting (and fixed in this package)

1. **Faded sections in the first screenshot run** — reveal elements
   rendered at partial opacity. Root cause: CSS hid them before JS ran.
   Fix: the `html.js` progressive-enhancement pattern above.
2. **All homepage anchor links marked active** — JS matched `/#stack`
   etc. on `/`. Fix: only `/services*` and `/work*` ever get
   `aria-current`.
3. **Breadcrumb dark bar on light pages** — the `nav{…}` rule styled
   `<nav class="breadcrumb">`. Fix: nav rules scoped to
   `nav[aria-label="Main navigation"]`.
4. **Invisible Contact/footer on light pages** — no background of their
   own, so light text sat on paper. Fix: explicit dark background on
   `.contact` and `footer`.
5. **Services-hub cards went light on a dark page** — my first `.proj`
   restyle made every project card paper-white, including the services
   hub (which reuses `.proj`). Fix: `.proj` is dark by default again;
   paper cards apply only inside `#work` and on `body.work-page`.

## 5. What was deliberately NOT changed

- **No copy, stats, titles, meta, schema, sitemap or URLs changed.**
  Verified by diffing `revamp-work-design` against `revamp-work` after
  stripping only the intentional presentation edits (font URL,
  theme-color, logo photo, SVG toggle, Contact nav link, `work-page`
  class): the remaining text is identical in all 13 HTML files.
- Title/H1 stay "Zahid Chandio — Full-Stack Developer | Next.js,
  Supabase & Stripe" (v3 title still unapproved).
- "47 projects delivered" / "$80K+ earned" kept exactly as-is
  (unverified against Upwork).
- No Cal.com / Google Form links; CTAs remain email + Upwork.
- No framework, library, or build step added; JS is still one deferred
  2.5 KB file; no versioned dependency is used.
- `robots.txt`, `sitemap.xml` (12 URLs), `vercel.json`, `404.html`,
  `favicon.svg`, `og.png`, `profile.jpg/webp` unchanged.
- PR #2 and `main` untouched. This package is a separate iteration so
  Zahid can review SEO first and design second, in either order.

## 6. Validation (local, Dec 6, 2026)

- Served with `python3 -m http.server`: all 12 sitemap URLs + CSS/JS/
  sitemap/robots/favicon/profile images return **200**; a missing URL
  returns **404**. `vercel.json` valid JSON, `sitemap.xml` valid XML,
  `main.js` passes `node --check`.
- Per-page: 13 files, exactly **1× H1 each**, title/meta/canonical
  present, JSON-LD parses, every `<img>` has alt text.
- Nav check (headless Chrome, live DOM): `/services/` shows exactly one
  `aria-current="page"` link (Services) and `<html class="js">`;
  homepage shows **zero** `aria-current` links.
- Skip link present in all 13 pages; `:focus-visible` and
  `prefers-reduced-motion` rules present.
- Screenshots: headless Chromium (Playwright cache build 1255) against
  the local server, each visually read — none blank. The mobile shot is
  a 390px viewport; the desktop shots are full-page tall windows.
  - `docs/design-screenshots/01-home-desktop.png` — 1440px, hero with
    photo + offset frame, stats, dark services, **light Work section**,
    stack, experience (top of page; full page is 5600px tall).
  - `docs/design-screenshots/02-home-mobile.png` — 390px hero: photo
    logo + SVG hamburger in the nav, stacked CTAs.
  - `docs/design-screenshots/03-services-hub.png` — Services active in
    nav, dark cards, dark contact band.
  - `docs/design-screenshots/04-service-prototype-to-production.png` —
    Services active, dark prose page.
  - `docs/design-screenshots/05-work-hub.png` — Work active, paper
    page, white project cards, dark contact band.
  - `docs/design-screenshots/06-case-study-optikpi.png` — Work active,
    paper case-study page, dark contact band.
- Known screenshot artefact, not a bug: the tall-window shots show a
  paper strip below the footer on short light pages — that is the
  `body.work-page` background beyond the page content in a 2600px-tall
  window, not part of the rendered page.

## 7. Next step (for the parent agent — do NOT do this yet)

1. Present this package + screenshots to Zahid for approval, **separately
   from PR #2** (SEO). Do not fold it into PR #2's branch.
2. If he approves: from a clean checkout of `ZahidChandio/portfolio`
   @ `main`, create a **new** branch, e.g.
   `design/theme-fonts-nav-2026-12-06`, copy this package over the repo
   root, commit, push only that branch, and open a **new PR** titled
   e.g. "Design refresh: theme, fonts, nav, light Work section".
3. In that PR: @-mention **@ZahidChandio** at the top as reviewer
   (a formal review request fails — GitHub refuses a review request
   from the PR author, and the PR is authored as him via the GitHub
   App; this was established for PR #2). Assign if possible. Never
   merge for him; merging to `main` deploys to production (Vercel).
4. Binary files (`profile.jpg`/`profile.webp`, already in the repo on
   `main`) cannot be uploaded via the GitHub connector — they are
   already on `main`, so a branch created from `main` already has them;
   do not try to re-upload them, and do not change the site to hotlink
   the avatar. The design screenshots live in
   `docs/design-screenshots/` in this package only; add them to the PR
   branch the same way as PR #2's screenshots if Zahid wants them in
   the repo, or attach them in chat instead.
5. After merge: check the Vercel preview/production render at desktop
   and mobile widths, and re-check `site:zahidchandio.com` only as part
   of the existing Day 30 re-measure — this design change does not
   change any URL or SEO tag.
