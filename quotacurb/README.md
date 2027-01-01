# QuotaCurb

> QuotaCurb is a free, read-only index of AI API, cloud and SaaS pricing, quota and rate-limit changes, read from vendor documentation on 2026-12-30, with a browser-based token cost calculator.

Status: Live public site - static snapshot, data basis 2026-12-30 (v1.0.0).

## Pages

- https://ddaa2244-crypto.github.io/quotacurb/ - hub: change timeline, pricing snapshot, price bars, quota register, categories, method, sources, FAQ (index.html)
- https://ddaa2244-crypto.github.io/quotacurb/calculator/ - token cost calculator: 24 model price lists, cost breakdown, rate-limit screen, CSV/JSON export, A4 print summary (calculator/index.html)

## What is in the snapshot

- 29 sources checked on 2026-12-30: 28 HTTP 200, 1 HTTP 404 (openrouter.ai/docs/pricing/overview, listed but not counted).
- 24 model price lists (Standard, short-context, USD per 1M tokens), 215 quota and rate-limit records, 21 dated change entries, 16 vendors (13 publish quota or rate-limit records).
- Every record links back to the vendor page it was read from; HTTP status, bytes and SHA-256 prefix are stored per source.

## Key files

- index.html, styles.css, hub.js - hub page (filters, sort, paging)
- calculator/index.html, calculator/calculator.js, calculator/quota-engine.js - calculator and pure cost engine
- data/quotacurb-data.json - full dataset (meta, providers, models, quotas, timeline, sources)
- data/quotacurb-models.js - the model list as a browser global (window.QUOTACURB_MODELS)
- research/sources-verified-2026-12-30.md / .json / .csv - source register with hashes and key figures
- llms.txt, robots.txt, sitemap.xml

## Notes

- The calculator stores its scenario only in this browser (localStorage key quotacurb.calc.v1).
- Page views are counted with Google Analytics (G-HRHTVW77CN); what you type into the calculator is never sent.
- Not affiliated with, endorsed by or sponsored by any vendor named here. Prices are a dated snapshot - verify the linked vendor page before relying on a figure.
