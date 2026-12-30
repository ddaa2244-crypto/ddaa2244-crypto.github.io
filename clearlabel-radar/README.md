# ClearLabel Radar

A free, browser-based label-compliance radar for US food, dietary supplement, cosmetic and OTC drug brands: **21 real 2026 enforcement records** (FDA warning letters, FDA import alerts, FTC actions, California Prop 65 notices), a **14-rule client-side label scanner**, and the `curl` verification log for **69 official source URLs**.

**Live site:** https://ddaa2244-crypto.github.io/clearlabel-radar/

- Informational only — not legal advice.
- Single-point snapshot checked 2026-12-30 (KST); every record links the official FDA, FTC or California Attorney General page it was quoted from.
- 64 of 69 source URLs returned HTTP 200 with the expected document. 5 OEHHA Proposition 65 pages returned HTTP 200 but an Incapsula bot-protection stub — flagged as blocked, never counted as verified.

## Files

| Path | What it is |
|---|---|
| `index.html` | Landing page: label scanner, 21-record radar board, source table, FAQ, method |
| `data/sample-records.json` | 21 records, machine-readable |
| `data/sample-records.csv` | Same records, spreadsheet columns |
| `data/scan-rules.json` | 14 client-side scanner rules + 6 panel checks |
| `data/sources-http-status.json` | Per-URL `curl -sS -L` log (69 URLs) |
| `docs/sample-records.md` | Records as Markdown |
| `docs/source-verification.md` | Source table with status and the blocked-URL note |
| `docs/methodology.md` | Scope, selection, risk scale, honesty notes |
| `llms.txt` | Machine-reader index |
| `robots.txt` · `sitemap.xml` | Crawler policy and sitemap |
