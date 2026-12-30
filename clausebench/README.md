# ClauseBench — Pack 01

A free, quote-backed benchmark of the contract terms that govern B2B software: **50 vendors × 5 policy URLs** (250 URLs, checked with `curl -L` on 2026-12-30 KST: 248 × HTTP 200, 2 × HTTP 403 flagged) and **3 quote-backed clause cards** with practical checkpoints — for B2B SaaS procurement, security and legal reviewers.

**Live site:** https://ddaa2244-crypto.github.io/clausebench/

- Informational only — not legal advice.
- Every URL was measured with `curl -L`; no guessed, invented or 404 URLs.
- The 2 bot-protected (HTTP 403) URLs are flagged, not hidden.
- No change history or diff timeline is fabricated — Pack 01 is a single-point snapshot dated 2026-12-30.

## Files

| Path | What it is |
|---|---|
| `index.html` | Landing hub: TOC, 3 clause cards, searchable/filterable 50-vendor table, verification summary, FAQ, method |
| `data/vendors-50.json` | 50 vendors × 5 policy surfaces, machine-readable |
| `data/vendors-50.csv` | Same vendor master list, spreadsheet columns |
| `data/vendors-50.md` | Same vendor master list as Markdown tables + notes |
| `data/clause-cards.json` | 3 clause cards with verbatim quotes, sources and checkpoints |
| `data/verification-log.json` | Per-URL `curl -L` record for all 250 URLs |
| `docs/clause-cards.md` | Clause cards as Markdown |
| `docs/methodology.md` | Selection method, 10 excluded candidates, honesty notes |
| `llms.txt` · `robots.txt` · `sitemap.xml` | Machine-reader index, crawler policy, sitemap |
