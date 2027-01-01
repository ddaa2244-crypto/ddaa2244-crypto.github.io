# DocPrune

> DocPrune is a free, client-side wiki health analyzer: paste or upload a Markdown or CSV wiki export and get a 0-100 health score per document, with copy-ready fixes - in one browser tab, no server, no upload.

Status: Live public tool - SIMULATED / CLIENT-SIDE ONLY (no crawling, no fetching, no backend).

## Pages

- https://ddaa2244-crypto.github.io/docprune/ - landing page (index.html)
- https://ddaa2244-crypto.github.io/docprune/app/ - prototype dashboard (app/index.html)

## What it does

- Parses a Markdown bundle (front matter: path, title, team, owner, last_reviewed) or CSV (path,title,team,owner,last_reviewed,content) in the browser.
- Ships with a 20-document fictional sample wiki (example.internal): average health 71.2, 49 findings, 6 conflicting policy keys.
- Flags six drift signals: broken internal links, stale reviews (>90/180/365 days), deprecated terms, missing owners, duplicate titles and conflicting policy claims.
- Exports CSV / JSON, prints an A4 one-page report, saves state in localStorage under the key docprune.v1.

## Key files

- index.html, styles.css - landing page
- app/index.html - dashboard UI
- app/docprune-engine.js - pure-function scoring engine
- app/app.js - UI controller
- app/data/sample-wiki.js - embedded sample wiki
- docs/sources-verified-2026-12-30.md / .json - 29 primary sources (all HTTP 200 on 2026-12-30)
- docs/ci-and-integration-blueprint.md - $0 CI design (GitHub Actions + lychee + Vale)
- llms.txt, robots.txt, sitemap.xml

## Honest limits

- Nothing is crawled or fetched: external links are counted but never checked; internal links are checked only against the documents you loaded.
- No connectors to Notion, Confluence or GitHub Docs; no server; no accounts; no scheduled scans; no LLM.
- Policy conflicts are surfaced, not adjudicated.
- Page views are counted with Google Analytics (G-HRHTVW77CN); document content and inputs never leave the browser tab.
