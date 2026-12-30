# RecallWatch Legal

A weekly recall radar for product-liability and consumer class-action teams, built from official U.S. federal recall feeds: **26 real records** (7 CPSC, 10 FDA enforcement reports, 9 NHTSA safety campaigns) retrieved 2026-12-30 KST — each with its official recall number, product, firm, reason text, grade, official URL and the exact API query URL behind it.

**Live site:** https://ddaa2244-crypto.github.io/recallwatch-legal/

- Informational only — not legal advice, not a solicitation of clients.
- Public federal data ($0). No paid API, no API key.
- CPSC and NHTSA publish no official grade: a derived band (Critical / High / Moderate) is computed from the agency's own text and marked †. FDA rows show the official Class I / II / III.

## Files

| Path | What it is |
|---|---|
| `index.html` | Landing page + filterable sample recall radar board (26 records) |
| `data/sample-recalls.json` | 26 normalized records + meta (counts, date range, retrieval range) |
| `data/sample-recalls.csv` | Same 26 records, spreadsheet form |
| `data/fetch_manifest.json` | Per-record query manifest (id, query URL, HTTP status, retrieved_at) |
| `research/sources_http_status.txt` / `.json` | 70 source URLs measured with `curl -sS -L` (60 × HTTP 200, 10 non-200) |
| `research/api-metrics.json` | 2026 count queries and their query URLs |
| `research/dataset-metadata.json` | Dataset metadata snapshot (fields, totals, last_updated) |
| `llms.txt` · `robots.txt` · `sitemap.xml` | Machine-reader index, crawler policy, sitemap |
