# ClearLabel Radar — Pack 01 methodology & honesty notes

- Checked: **2026-12-30 (KST)**
- Status: public static page (https://ddaa2244-crypto.github.io/clearlabel-radar/) · $0 · no paid data or API.

## 1. What Pack 01 is

A static, self-contained B2B label-compliance radar for US **food, dietary supplement, cosmetic and OTC drug** brands. It has three parts:

1. **Label scan demo** — 14 client-side rules that flag label wording seen in 2026 enforcement (disease claims, missing panels, undeclared allergens, DSHEA disclaimer, NDI ingredients, delisted colors, net quantity, Prop 65).
2. **Radar board** — 21 real 2026 enforcement records (FDA warning letters, FDA import alerts, FTC actions, California Prop 65 notices).
3. **Source verification log** — 69 official URLs fetched with `curl -sS -L` on 2026-12-30 (KST): 64 × HTTP 200, 5 blocked (OEHHA Incapsula stub, flagged).

## 2. How records were selected

Candidate pool: FDA warning letters published in 2026 (searched on the FDA warning-letter database for dietary supplement, cosmetic, misbranded, allergen, sunscreen, structure/function, unapproved new drug), FDA import alerts with a 2026 published date (from the Import Alerts list: 45-02, 99-39, 99-21, 66-41, 45-06, 99-19), FTC press releases in 2026 (keyword search: truheight, amare, dietary supplement, health claims), and California Attorney General Prop 65 60-day notices from 2026.

Adopted into the 21 records: items that turn on **label or claim wording**. Excluded from the records but kept as verified sources (S12–S19, S25–S26, S49): CGMP-only, FSVP, facility or Salmonella findings, Import Alert 45-06 (stevia) and 99-19 (Salmonella), and the FTC Golden Sunrise refund notice.

## 3. How each record was written

- **Verbatim quote** — copied from the official page text (whitespace normalised only).
- **Citation** — the FD&C Act section / CFR section / FTC Act section / Health & Safety Code section named in that document.
- **Label issue** — plain summary of what the agency said about the label or claims.
- **Fix** — the corrective step the document or the cited regulation implies.
- **Risk scale** — High: FDA/FTC finding (or allegation) that a label, claim or ingredient declaration was unlawful or misleading; Medium: import-alert label policy or a Prop 65 60-day notice (allegation); Low: a Prop 65 settlement on the AG site (no admission).

## 4. What this pack does NOT claim

- No change history or “what changed” timeline. Single-point snapshot only.
- No company ranking. A warning letter or complaint is an allegation by an agency, not a court judgment.
- A Prop 65 60-day notice is an allegation by the noticing party; a settlement is not an admission of liability.
- No legal advice. Confirm against the linked official page and current regulation.
- Every URL was requested with `curl -sS -L`. No URL is guessed or a 404. Blocked URLs are flagged.
- No paid data, API or advertising was used — $0.

## 5. Re-verification

Every source URL is listed with its `curl -sS -L` result (HTTP code, content type, bytes, final URL, timestamp) in `data/sources-http-status.json`. The same table is readable in `docs/source-verification.md` and on the page (§ 04).

- This is a single-point snapshot checked 2026-12-30 (KST). Re-open the linked official page before relying on a record; agencies update and remove pages.
- The 5 blocked OEHHA URLs (Incapsula bot-protection stub) stay flagged and are never counted as verified.
- Keep the “not legal advice / allegation, not finding” lines wherever the records are quoted.
