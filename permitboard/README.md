# PermitBoard — Pack 01

A weekly commercial building-permit and change-of-use feed for U.S. cities, built from official municipal Open Data. **Sample board: 15 real records from 7 cities** (New York, Chicago, Austin, San Francisco, Seattle, Los Angeles, Dallas), retrieved 2026-12-30 KST — each with its permit number, address, issued date, verbatim description, declared value where published, and the exact API query URL that returned it.

**Live site:** https://ddaa2244-crypto.github.io/permitboard/

- $0 to collect: public Socrata API endpoints, no API key.
- Every address, permit number, date, description and dollar value is the API response verbatim.
- No personal contact fields (owner names, applicant names, phone numbers) are included.
- Not legal, zoning, engineering or investment advice.

## Files

| Path | What it is |
|---|---|
| `index.html` | Landing page + filterable sample tracking board (15 records, 7 cities) |
| `data/sample-permits.json` | 15 normalized records with per-record API query URL and source |
| `data/sample-permits.csv` | Same 15 records, spreadsheet form |
| `research/sources_http_status.txt` / `.json` | 50 source URLs measured with `curl -L` (47 × HTTP 200, 3 blocked) |
| `research/api-metrics.json` | 2026 record-count queries and their query URLs |
| `research/dataset-metadata.json` | Dataset metadata snapshot (rowsUpdatedAt, columns, license) |
| `llms.txt` · `robots.txt` · `sitemap.xml` | Machine-reader index, crawler policy, sitemap |
