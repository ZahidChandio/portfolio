# zahidchandio.com

Source for [www.zahidchandio.com](https://www.zahidchandio.com), the portfolio site of Zahid Chandio, full-stack developer (Next.js, React, Supabase, Stripe).

A static site (plain HTML/CSS, no build step, no framework) hosted on Vercel. Every push to `main` deploys to production — so land changes via a branch + pull request, never by pushing to `main` directly.

## Structure

- `index.html` — home page (hub: hero, stats, services, work, stack, experience, process, contact)
- `services/` — service hub + 6 service pages (`services/<slug>/index.html`)
- `work/` — work hub + 3 case-study pages (`work/<slug>/index.html`)
- `assets/css/main.css` — the whole site's CSS (extracted from the old inline `<style>`)
- `assets/js/main.js` — year, reveal-on-scroll, mobile nav (deferred, progressive enhancement)
- `profile.jpg` / `profile.webp` — Zahid's profile photo (from his GitHub avatar), hero + `apple-touch-icon`
- `favicon.svg`, `og.png` — icon and social-share image
- `robots.txt`, `sitemap.xml` — for search engines (12 pages)
- `vercel.json` — clean URLs, no trailing slash, security + cache headers
- `404.html` — custom not-found page (`noindex`)
- `CHANGELOG.md`, `REVAMP-NOTES.md` — what changed in the Dec 2026 revamp, and why

## Preview locally

```bash
python3 -m http.server 8123
# open http://127.0.0.1:8123/
```

No build, no dependencies. After approval, submit the sitemap in Google Search Console and request indexing for the new pages.
