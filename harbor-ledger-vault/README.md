# The Harbor Ledger Vault — GitHub Pages edition

A zero-cost, static, offline-capable microsite for **The Harbor Reconciliation** / *A Harbor Bookkeeping Mystery* by **Etta Harlow** (working slots) from **Page Forty-One**.

Everything in this folder is the publishable site root: HTML, CSS, vanilla JS, local OFL fonts, one geometric favicon, `404.html`, `robots.txt`, `sitemap.xml`, `llms.txt`, `og-cover.png`, and `.nojekyll`. There is no server code and no external media; the only external request is the Google Analytics 4 tag (`G-HRHTVW77CN`) added for the live GitHub Pages build.

**Live address:** https://ddaa2244-crypto.github.io/harbor-ledger-vault/ (deployed 2026-12-25 from `work/github-io-root/harbor-ledger-vault/`).

> **Manuscript status: HOLD.** Book One is on HOLD pending final rewrite. This site uses only standalone promotional puzzles and confirmed hook language (“death,” “ledger,” “page 41,” and “Evelyn delivers a threat”). It does not reproduce manuscript text. Confirm the final manuscript and all book facts before removing the HOLD notices.

---

## 1. Files

| Path | Purpose |
|---|---|
| `index.html` | The single-page vault: hero, case index, 3 interactive dossiers, explanation modals, waitlist form, imprint/about, footer |
| `styles.css` | Full design system, paper/brass/harbor-navy palette, responsive layout, focus states, print and reduced-motion styles |
| `app.js` | Puzzle state, answer checking, magnifiers, calculator, receipt comparison, waitlist demo, reset, `localStorage` |
| `404.html` | Self-contained “missing leaf” page; GitHub Pages serves it automatically for unknown paths |
| `robots.txt` | Allows indexing and AI crawlers; points to the live sitemap |
| `sitemap.xml` | Live URL entry for the GitHub Pages address |
| `llms.txt` | Plain-text guide for AI search / LLM crawlers (sections, answer key, slots, HOLD notice) |
| `og-cover.png` | 1200×630 Open Graph / Twitter card cover, built from the site's own fonts and palette |
| `.nojekyll` | Tells GitHub Pages to serve the directory as-is without Jekyll processing |
| `assets/fonts/` | Local Marcellus, Cormorant Garamond SemiBold, Barlow Medium/SemiBold/Bold + SIL OFL license texts |
| `assets/favicon.png` | Generated geometric 41 favicon (no illustration, no AI art) |

---

## 2. Publish on GitHub Pages (free)

1. Create a repository (or use an existing one) for the site.
2. Upload **the contents of this folder** to the repository root. `index.html` must sit at the repository root, not inside an extra parent folder.
3. Keep `.nojekyll` in the root (some upload tools hide dotfiles — verify it arrived).
4. Open the repository’s **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, then branch `main` and folder `/ (root)`. Save.
6. Wait for the Pages build to finish. Open the address GitHub Pages shows.
7. Visit a nonexistent path to confirm `404.html` loads, then click **Return to the vault**.

No build step, no npm install, no environment variables, no paid services.

### Local preview before publishing

From this folder, run:

```sh
python3 -m http.server 8000
```

Open the local address printed in the terminal. Stop the server with `Ctrl+C`. No network access is needed once the page and fonts are loaded, and the puzzles also work from a plain static file server.

---

## 3. Replaceable slots

The title, series, imprint, pen name, short-story title, and launch links are intentionally working slots. Nothing on the site hard-codes a real author identity, book URL, or email provider.

### Visible working values

| Slot | Current working value | Where to edit |
|---|---|---|
| `{{IMPRINT_NAME}}` | `Page Forty-One` | `<title>`, header brand, hero eyebrow, about, footer, `404.html`, `README.md` |
| `{{TITLE}}` | `The Harbor Reconciliation` | Hero `<h1>`, `<title>`, Open Graph title, about slot list, footer notice |
| `{{SERIES_NAME}}` | `A Harbor Bookkeeping Mystery` | About slot list, footer notice, optional metadata |
| `{{PEN_NAME}}` | `Etta Harlow` | About slot list, footer notice, optional metadata |
| `{{SHORT_STORY_TITLE}}` | `Evelyn’s Hidden Ledger` | Waitlist heading, waitlist card heading, CTA copy |
| `{{IMPRINT_TAGLINE}}` | `Quiet mysteries, carefully balanced.` | Footer tagline |

After changing a visible slot, also update the “Working title · replaceable slot” and “HOLD” notices where applicable. If the manuscript is no longer on HOLD, remove the hero notice bar, the About `HOLD` row, the footer HOLD NOTICE block, and the corresponding README/guide lines together — never only one of them.

### Launch-only slots (connect before going live)

| Slot | Needed for | How to connect |
|---|---|---|
| `{{ESP_FORM_ACTION}}` | Waitlist submission endpoint | Set `action` on `#waitlistForm` to the email service provider’s hosted form endpoint; change/remove the demo handler in `bindWaitlist()` in `app.js`; update or remove the `data-esp-slot` attribute and the demo slot note |
| `{{UNSUBSCRIBE_URL}}` | One-click unsubscribe line | Add a real link beside the privacy line and replace the generic unsubscribe wording with your ESP’s required text |
| `{{PRIVACY_URL}}` | Privacy policy link | Add a real policy page or link and point the privacy line to it |
| `{{BOOK1_URL}}` | “Read Book One” destination | Replace the post-unlock CTA and any book links once the retail page exists |
| `{{AUTHOR_WEBSITE}}` | Author site link | Add to the footer if desired |
| `{{PUBLICATION_DATE}}` | Optional launch metadata | Add only when confirmed; do not invent dates |
| `{{NEWSLETTER_NAME}}` | Optional sender/newsletter name | Use only if the ESP displays a newsletter name |
| `{{PRESS_CONTACT}}` | Optional press/media contact | Add a real contact route only if you want press enquiries |

All placeholders use double braces in this document so they are easy to search. On the page itself, only `{{ESP_FORM_ACTION}}` appears (in the honest demo message and launch note).

### Waitlist form — honest demo mode

Right now `#waitlistForm` performs **no network request**. Valid code formats show the exact message:

> Static preview — no email transmitted. Connect {{ESP_FORM_ACTION}} before launch.

The entered address is never stored by this site. To go live:

1. Add the ESP-hosted `action` URL to the form.
2. In `app.js`, route valid submissions to the ESP endpoint (or remove the `preventDefault()` demo branch and use a normal form post). Do not put an API secret in client-side JavaScript.
3. Add the ESP-required consent, privacy policy, and unsubscribe copy.
4. Test a real signup and confirm the ESP record before removing “Static preview” language.

---

## 4. Puzzle answer key / interactive behavior

| Dossier | Answer | Evidence |
|---|---|---|
| 01 — The Guestbook Pressure | **C** | A and B feather into the fibers (0.2 mm / 0.3 mm, light and uneven); C sits on top, still glossy, 0.5 mm slow/heavy/even, still wet enough to shine by morning |
| 02 — The Appraisal Gap | **C** · Ship's chronometer | Rule: `APPRAISED = AT COST + 50%`; $60 → $90 ✓, $140 → $210 ✓, $360 → $540 expected but ledger says $610; gap $70 |
| 03 — The Missing Page 41 Row | **A** · Receipt #0413 | $128 + $64 + $155 = $347; $412 − $347 = $65; torn row is WED; #0413 is WED; #0415 is FRI (decoy) |

- Progress persists in `localStorage` under the key `pf41-vault-v1`.
- The **Reset** button clears solved dossiers, clue checkboxes, selections, open magnifiers, calculator state, and the unlocked panel.
- Opening all three cases changes the header badge to `3/3 · CASE FILE UNLOCKED` and reveals the final panel.
- Dossier 03 unlocks the confirmed hook line “Evelyn delivers a threat.”
- No answer or progress leaves the browser.

---

## 5. Privacy, accessibility, performance

- **Privacy:** no accounts, no ads, no backend, no remote fonts, no remote images. Only `localStorage` for puzzle progress; waitlist demo stores nothing. Page views are counted with Google Analytics 4 (`G-HRHTVW77CN`, GitHub Pages root stream) — the only external request on the live page.
- **SEO / GEO:** canonical URL, title/description/keywords, Open Graph + Twitter card, three JSON-LD blocks (WebSite, Organization, CreativeWorkSeries), `robots.txt`, `sitemap.xml`, `llms.txt`.
- **Accessibility:** skip link, semantic landmarks/headings, keyboard-operable buttons and radio cards, native `<dialog>` modals with close buttons, visible focus rings, `aria-expanded` / `aria-pressed` / `aria-live` states, 44 px minimum touch targets, reduced-motion support.
- **Responsive:** tuned at 390 px, 768 px, and 1280 px widths; no horizontal overflow.
- **Art:** all line work is HTML/CSS/inline SVG geometry; no AI illustrations, stock photos, or external media. Only raster file is the small geometric favicon.
- **Fonts:** local files only, distributed under SIL OFL 1.1; license texts are in `assets/fonts/`.

---

## 6. Pre-launch checklist

- [ ] Replace or confirm `{{TITLE}}`, `{{SERIES_NAME}}`, `{{IMPRINT_NAME}}`, `{{PEN_NAME}}`, and `{{SHORT_STORY_TITLE}}`.
- [ ] Confirm whether Book One is still on HOLD; update all HOLD notices together only when cleared.
- [ ] Verify every plot claim against the approved manuscript; this site deliberately uses only standalone puzzles and the four confirmed hooks.
- [ ] Connect `{{ESP_FORM_ACTION}}`, `{{UNSUBSCRIBE_URL}}`, and `{{PRIVACY_URL}}`; send one live test signup.
- [ ] Add real `{{BOOK1_URL}}` / `{{AUTHOR_WEBSITE}}` links where wanted; never leave a placeholder link live.
- [ ] Upload root contents including `.nojekyll`; confirm page, assets, and `404.html`.
- [ ] Test on a phone at 390 px with keyboard/voiceover basics and tap every puzzle through to `3/3`.
- [ ] Keep “Static preview” copy on the form until a real endpoint is connected.

---

## 7. License notes

Site copy, layout, and geometric SVG line work: project original, prepared for Page Forty-One. Fonts: Marcellus (Brian J. Bonislawsky / Astigmatic), Cormorant Garamond (Christian Thalmann), Barlow (Jeremy Tribby), all under SIL Open Font License 1.1; see the `OFL-*.txt` files. Do not remove the license texts when redistributing the fonts.
