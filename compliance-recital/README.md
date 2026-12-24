# compliance-recital — The Compliance Recital (M5 EU regulatory weekly memo)

- **Live**: https://ddaa2244-crypto.github.io/compliance-recital/
- GitHub Pages (main branch root): `index.html` · `robots.txt` · `sitemap.xml` · `llms.txt` · `og-cover.png`
- Basis date: 2026-12-24 · GA4 `G-HRHTVW77CN` (enterprise property, GitHub Pages root stream)
- Language: English (EU B2B audience: compliance, packaging, product and QA leads at exporters/importers selling into the EU)

## What is on the page

1. Masthead + top bar with **basis date 2026-12-24**.
2. Hero: "Read the recital. Find the article. Meet the date." + **free subscription request button** `mailto:ddaa2244@gmail.com?subject=Subscribe%20-%20The%20Compliance%20Recital` + "On the wall now" six-date desk.
3. Weekly coverage ledger: **F-gas · CSRD · EUDR · AI Act · PPWR** (regulation, what is law now, next date, status tag).
4. **Issue 01 free sample** (21 Dec 2026, year-end close edition): lead, "What changed" 3 items (CBAM · PPWR · AI Act), pull quote (GPSR 2026 sweep 58% / 22%), "Dates on the wall" extract table (7 rows).
5. Free subscription band: mailto button + email card (To / Subject / Body).
6. Editorial standards: status tags, AI-assisted line-checked drafting, no invented numbers, no paid placement.
7. Footer: general-information disclaimer (not legal advice, not a law firm), basis date, links to llms.txt / sitemap.xml / robots.txt.

## SEO / GEO

- `title`, `meta description`, `keywords`, `canonical`, OG (title/description/url/image 1200×630), Twitter card, `theme-color`, SVG favicon.
- JSON-LD 2 blocks: `WebSite` + `NewsMediaOrganization` (with `publishingPrinciples` → `#standards`).
- `robots.txt` (all + AI crawlers, Sitemap, llms comment) · `sitemap.xml` · `llms.txt` (structured facts for AI answer engines).
- GA4 `G-HRHTVW77CN`.

## Design

- Tier-1 financial / legal trade media look: deep slate `#0f1c2b` + burgundy `#8e2434` + ivory `#f8f4ea`, Newsreader serif headlines (Google Fonts, system serif fallback), hairline rules, no rounded cards, no gradients, no emoji, no pop-ups, zero JS besides the GA4 tag.
- Responsive at 390 / 1280. The Issue 01 dates table scrolls inside its own box on narrow screens (`.table-wrap`).

## Source / build

- Built by the M5 landing handoff on 2026-12-24. Working copies and screenshots: `work/m5-recital-landing/` (`build_og.py`, `shots/`, `pc-hero.png`, `mobile-hero.png`).
