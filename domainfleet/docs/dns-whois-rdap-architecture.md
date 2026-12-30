# DomainFleet - Public DNS / WHOIS / RDAP verification architecture

**Status:** design document for the $0 prototype (Phase 0 is client-side only).
**Date:** 2026-12-30 (Asia/Seoul).
**Companion files:** `qa/sources_verified.json` (HTTP status, bytes and SHA-256 of every source fetched), `qa/live-probes-2026-12-30.json` (CORS, RDAP bootstrap and engine CPU measurements), `app/domain-engine.js` (the rule engine that stays unchanged across phases).

---

## 1. Scope and the honest starting point

DomainFleet Phase 0 (this package) is **SIMULATED / CLIENT-SIDE ONLY**. The browser app never performs a live lookup:

- It reads a CSV inventory (or pasted rows) that already describes expiry dates, SSL expiry/auto-renew, SPF record, DMARC policy/pct/rua, DKIM status and MX status.
- `app/domain-engine.js` evaluates those fields with fixed rules into a 0-100 risk score.
- Every finding says what it is based on. Nothing in the UI claims a live scan.

This document describes how the same rules and the same score would be fed by **real public data** on $0 free tiers, and exactly where the browser alone cannot go. Every standard and vendor page cited below was fetched on **2026-12-30** and returned **HTTP 200**; the full verification record (status, byte size, SHA-256) is in `qa/sources_verified.json`.

### 1.1 What the browser alone cannot do

| Limit | Why | Consequence for Phase 0 |
|---|---|---|
| WHOIS (TCP port 43) | Plain web pages cannot open raw TCP sockets; only HTTP(S) via fetch/XHR/WebSocket is available. | No WHOIS parsing in the browser, ever. RDAP over HTTPS is the only structured expiry path. |
| RDAP from a page (CORS) | RDAP is plain HTTPS JSON, but a browser only reads it if the registry sends permissive CORS headers. Coverage is uneven across TLDs and operators. | A "live-lite" browser mode is possible for some TLDs, not all. The prototype stays simulated. |
| RDAP rate limits and auth | Registries and RDAP operators apply rate limits (often HTTP 429) and some require RDAP bootstrap redirects or have no RDAP service at all. | Any live design must cache aggressively (KV, 24 h TTL) and back off on 429. |
| DNS records | Browsers cannot send UDP/TCP DNS queries. DNS-over-HTTPS (DoH) JSON APIs work from a page **only** because major resolvers send `Access-Control-Allow-Origin: *`. | In-browser DoH is technically possible via Cloudflare/Google; from a Worker it is a normal outbound fetch. |
| TLS certificate chain | Browsers expose no peer-certificate API to scripts; the page cannot see the certificate chain of another host. | TLS expiry must come from Certificate Transparency logs (RFC 6962) or a server-side TLS handshake (Worker/CI runner). |
| SPF/DMARC/DKIM semantics | DKIM selectors are not enumerable from DNS alone (you must know the selector); DMARC alignment needs real mail headers. | The inventory must carry a selector / DKIM status; DNS checks verify what is known. |

### 1.2 Live probes executed on 2026-12-30 (beyond HTTP 200 fetches)

These probes are recorded in `qa/live-probes-2026-12-30.json`:

- **IANA RDAP bootstrap** (`https://data.iana.org/rdap/dns.json`, HTTP 200): version `1.0`, publication `2026-12-02T20:00:03Z`, **594 services covering 1205 TLDs**. Membership check: `com`, `org`, `net`, `kr`, `dev`, `app` are present; `edu`, `example`, `io`, `co` are **not** in the bootstrap file.
- **Cloudflare DoH JSON** (`GET https://cloudflare-dns.com/dns-query?name=example.com&type=TXT`, `Accept: application/dns-json`, with an `Origin` header): HTTP 200, `access-control-allow-origin: *`, `content-type: application/dns-json`.
- **Google Public DNS DoH JSON** (`GET https://dns.google/resolve?name=example.com&type=TXT`, with an `Origin` header): HTTP 200, `access-control-allow-origin: *`.
- **Verisign RDAP for .com** (`GET https://rdap.verisign.com/com/v1/domain/example.com`, with an `Origin` header): HTTP 200, `content-type: application/rdap+json`, `access-control-allow-origin: *`.
- **rdap.org redirector** (`GET https://rdap.org/domain/example.com`, with an `Origin` header): HTTP 302 with `location: https://rdap.verisign.com/com/v1/domain/example.com` and `access-control-allow-origin: *` on the redirect response.

These are single-point observations, not a guarantee for every registry or every day.

---

## 2. Primary sources verified on 2026-12-30 (all HTTP 200)

| id | Source | URL | HTTP | Fetched | What it gives the design |
|---|---|---|---:|---|---|
| `rfc7482` | [RFC 7482 - Registration Data Access Protocol (RDAP) Query Format](https://www.rfc-editor.org/rfc/rfc7482) | 200 | 2026-12-30 | RDAP query format; domain queries use the `/domain/{domain}` path. |
| `rfc7483` | [RFC 7483 - JSON Responses for the Registration Data Access Protocol (RDAP)](https://www.rfc-editor.org/rfc/rfc7483) | 200 | 2026-12-30 | Original RDAP JSON responses specification (made obsolete by RFC 9083). |
| `rfc9083` | [RFC 9083 - JSON Responses for the Registration Data Access Protocol (RDAP)](https://www.rfc-editor.org/rfc/rfc9083) | 200 | 2026-12-30 | RDAP JSON objects: `events` (`eventAction` such as `expiration`), `secureDNS`, `nameservers`, `entities`. |
| `rfc9224` | [RFC 9224 - Finding the Authoritative Registration Data (RDAP) Service](https://www.rfc-editor.org/rfc/rfc9224) | 200 | 2026-12-30 | Finding the authoritative RDAP service (bootstrap). |
| `rfc7208` | [RFC 7208 - Sender Policy Framework (SPF) for Authorizing Use of Domains in Email](https://www.rfc-editor.org/rfc/rfc7208) | 200 | 2026-12-30 | SPF: section 4.6.4 caps DNS-querying mechanisms at 10; void lookups SHOULD be limited to 2; recommends ending in `-all`. |
| `rfc7489` | [RFC 7489 - Domain-based Message Authentication, Reporting, and Conformance (DMARC)](https://www.rfc-editor.org/rfc/rfc7489) | 200 | 2026-12-30 | DMARC: TXT record at `_dmarc.<domain>`; policies none / quarantine / reject; `pct` defaults to 100; `rua` for aggregate reports. |
| `rfc6376` | [RFC 6376 - DomainKeys Identified Mail (DKIM) Signatures](https://www.rfc-editor.org/rfc/rfc6376) | 200 | 2026-12-30 | DKIM: selector-based key namespace published under `_domainkey`. |
| `rfc6962` | [RFC 6962 - Certificate Transparency](https://www.rfc-editor.org/rfc/rfc6962) | 200 | 2026-12-30 | Certificate Transparency logs (TLS certificate discovery). |
| `rfc8484` | [RFC 8484 - DNS Queries over HTTPS (DoH)](https://www.rfc-editor.org/rfc/rfc8484) | 200 | 2026-12-30 | DNS Queries over HTTPS (DoH). |
| `rfc8601` | [RFC 8601 - Message Header Field for Indicating Message Authentication Status](https://www.rfc-editor.org/rfc/rfc8601) | 200 | 2026-12-30 | Authentication-Results header (context for parsing DMARC/DKIM results later). |
| `google_doh_json` | [Google Public DNS - DNS-over-HTTPS JSON API](https://developers.google.com/speed/public-dns/docs/doh/json) | 200 | 2026-12-30 | Google Public DNS DoH JSON API: GET with parameters such as name, type, cd, ct, do. |
| `google_doh` | [Google Public DNS - DNS-over-HTTPS overview](https://developers.google.com/speed/public-dns/docs/doh) | 200 | 2026-12-30 | Google Public DNS DNS-over-HTTPS overview. |
| `cf_doh` | [Cloudflare 1.1.1.1 - DNS over HTTPS](https://developers.cloudflare.com/1.1.1.1/encryption/dns-over-https/) | 200 | 2026-12-30 | Cloudflare 1.1.1.1 DNS-over-HTTPS overview. |
| `cf_doh_json` | [Cloudflare 1.1.1.1 - DNS over HTTPS JSON format](https://developers.cloudflare.com/1.1.1.1/dns-over-https/json-format/) | 200 | 2026-12-30 | Cloudflare DoH JSON: GET `https://cloudflare-dns.com/dns-query?name=example.com&type=AAAA` with `accept: application/dns-json`. |
| `cf_workers_limits` | [Cloudflare Workers - Limits](https://developers.cloudflare.com/workers/platform/limits/) | 200 | 2026-12-30 | Workers Free: 100,000 requests/day; 10 ms CPU per HTTP request and per Cron Trigger; 128 MB memory; 50 subrequests/invocation; 6 simultaneous outgoing connections; 5 Cron Triggers per account. Paid: 5 min CPU, 10,000 subrequests, 1,000 Cron Triggers. |
| `cf_workers_pricing` | [Cloudflare Workers - Pricing](https://developers.cloudflare.com/workers/platform/pricing/) | 200 | 2026-12-30 | Workers Paid minimum charge $5 USD/month per account; Standard includes 10M requests/month then +$0.30 per extra million; 30M CPU ms/month then +$0.02 per extra million CPU ms; no charge for duration. |
| `cf_cron` | [Cloudflare Workers - Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/) | 200 | 2026-12-30 | Cron Triggers execute on UTC; configured via `triggers.crons` and a `scheduled` handler; trigger changes can take up to 15 minutes to propagate. |
| `cf_kv_limits` | [Cloudflare Workers KV - Limits](https://developers.cloudflare.com/kv/platform/limits/) | 200 | 2026-12-30 | Workers KV Free: 100,000 reads/day; 1,000 writes to different keys/day; 1 write/sec to the same key; 1 GB storage/account; 1,000 namespaces/account; 25 MiB value size. |
| `cf_d1_limits` | [Cloudflare D1 - Limits](https://developers.cloudflare.com/d1/platform/limits/) | 200 | 2026-12-30 | D1 Free: maximum database size 500 MB; 5 GB storage per account; 10 databases per account; 30 s SQL statement limit. |
| `gha_limits` | [GitHub Docs - Actions limits](https://docs.github.com/en/actions/reference/limits) | 200 | 2026-12-30 | GitHub-hosted job execution limit 6 hours; workflow run limit 35 days; job matrix 256 jobs; GitHub Free: 20 concurrent standard jobs; Free artifact storage 500 MB, cache 10 GB. |
| `gha_billing` | [GitHub Docs - About billing for GitHub Actions](https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions) | 200 | 2026-12-30 | Included compute usage is expressed as a monetary amount: GitHub Free $12 USD/month (approx. 2,000 Linux minutes at the published $0.006/min rate); standard GitHub-hosted runners in public repositories are free; usage is blocked after the included amount if no payment method is on file. |
| `iana_rdap_bootstrap` | [IANA - RDAP DNS bootstrap file (dns.json)](https://data.iana.org/rdap/dns.json) | 200 | 2026-12-30 | IANA RDAP DNS bootstrap file: version 1.0, publication 2026-12-02T20:00:03Z, 594 services covering 1,205 TLDs (membership checked: com/org/net/kr/dev/app present; edu/example/io/co absent). |
| `crtsh` | [crt.sh - Certificate Transparency search](https://crt.sh/) | 200 | 2026-12-30 | crt.sh Certificate Transparency search (HTTP 200; the page does not publish a rate limit). |
| `cf_d1_pricing` | [Cloudflare D1 - Pricing](https://developers.cloudflare.com/d1/platform/pricing/) | 200 | 2026-12-30 | D1 Workers Free: 5 million rows read/day; 100,000 rows written/day; 5 GB total storage; 10 databases. |

Verification method: each URL was requested once with an HTTP GET (Python requests, desktop Chrome User-Agent), redirects followed; status code, response byte count and SHA-256 were written to `qa/sources_verified.json`. Where a page redirected to a canonical URL, the table lists the requested URL and the JSON records `final_url`. The four CORS/RDAP probes above were run separately with curl and recorded in `qa/live-probes-2026-12-30.json`.

---

## 3. Check-by-check data design

### 3.1 Domain expiry - RDAP first, WHOIS only server-side

1. Look the TLD up in the IANA bootstrap file (`https://data.iana.org/rdap/dns.json`, RFC 9224). On 2026-12-30 the file listed 594 services for 1205 TLDs; `edu`, `example`, `io` and `co` were not listed.
2. Query the service URL shown in the bootstrap: `GET {baseUrl}domain/{domain}` (RFC 7482 path syntax). Example: `https://rdap.verisign.com/com/v1/domain/example.com`.
3. Parse the RDAP JSON response (RFC 9083):
   - `events[]` -> `eventAction == "expiration"` -> `eventDate` is the registrar-reported expiry date.
   - `secureDNS.delegationSigned` and `status[]` give extra signals (DNSSEC, `client hold`, `pending delete`) that can become findings later.
   - `entities[]` (roles `registrar`) carries the registrar name for display.
4. **No RDAP service / 404 / 429 / missing event:** keep the CSV `expires_on` value if present, mark the source as `inventory` instead of `rdap`, and never invent a date. Retry with backoff; cache successful responses for 24 hours.
5. WHOIS port 43 is not reachable from browsers and is not needed once RDAP answers. If a TLD has no RDAP entry (for example `.edu` in the 2026-12-30 bootstrap), the $0 design falls back to the CSV date and shows a "manual date" badge - it does not add a WHOIS server.
6. Rate-limit discipline: one request per domain per day, cache in KV, honor `Retry-After`, and stop on the first 429 for that registry.

### 3.2 DNS records - DNS-over-HTTPS (TXT and MX)

Browsers can read DoH JSON from CORS-enabled resolvers; a Worker can call the same endpoints. Both endpoints below returned `access-control-allow-origin: *` on 2026-12-30:

- Cloudflare: `GET https://cloudflare-dns.com/dns-query?name=<fqdn>&type=TXT` with header `accept: application/dns-json` (documented at the Cloudflare DoH JSON page).
- Google: `GET https://dns.google/resolve?name=<fqdn>&type=<type>` (documented at the Google DoH JSON page; parameters include name, type, cd, ct, do).

Query map:

| Signal | DNS name | Type | Notes |
|---|---|---|---|
| SPF | `<domain>` | TXT | An SPF record is a TXT record starting with `v=spf1`. **Multiple SPF records at the apex is itself an error** (permerror) and should be flagged; `domain-engine.js` classifies a record containing two `v=spf1` tokens as invalid. |
| DMARC | `_dmarc.<domain>` | TXT | RFC 7489 stores DMARC preferences in TXT at `_dmarc.<domain>`; parse `p=`, `pct=`, `rua=`. |
| DKIM | `<selector>._domainkey.<domain>` | TXT | RFC 6376 key namespace; selector comes from the inventory (or a short candidate list per provider) because DNS cannot enumerate selectors. |
| MX | `<domain>` | MX | `mx=yes/no` feeds the no-MX cap in the scoring engine. |

### 3.3 Rule evaluation - identical to the prototype

The evaluation rules stay exactly as implemented in `app/domain-engine.js` (and mirrored in `tests/domain_engine_mirror.py` for cross-validation):

- D-day grades: CRITICAL <= 14 days, WARNING <= 30, WATCH <= 60, OK > 60.
- Weights: domain expiry 35, TLS 25, SPF 15, DMARC 15, DKIM 5, MX 5 (sum 100).
- SPF lookup counting follows RFC 7208 section 4.6.4 (`include`, `a`, `mx`, `ptr`, `exists`, `redirect` each count once; above 10 is a permerror risk; 8-10 adds a near-limit warning).
- DMARC: `p=none` 11, `p=quarantine` 5, `p=reject` 0; +3 when `pct < 100`; +2 when `rua` is missing (RFC 7489 defaults `pct` to 100 when omitted).
- No-MX cap: when `mx=no`, SPF and DMARC are capped at 4 points and DKIM at 2.
- Auto-renew ON multiplies the TLS component by 0.4.

Only the **source** of the fields changes (CSV vs RDAP/DoH); the scoring code does not.

### 3.4 TLS certificate expiry - what is realistic at $0

A browser page cannot read another host's certificate chain. Two $0 routes:

1. **Certificate Transparency logs (RFC 6962)** - query a CT search service such as `crt.sh` for certificates whose SAN covers the domain; the newest `NotAfter` is a lower bound on expiry. Caveats: CT logs record issuance, not revocation or replacement; `crt.sh` returned HTTP 200 but publishes no rate limit on the page, so the design must cache results and throttle.
2. **Scheduled TLS probe from CI** - a GitHub Actions job on a standard GitHub-hosted runner (job limit 6 hours, Free plan 20 concurrent jobs; public repositories run free, and private repositories draw on the included monthly compute, $12 USD on GitHub Free per the billing docs) running a script (`openssl s_client -servername <host> -connect <host>:443 </dev/null`) and writing the `notAfter` date into the snapshot JSON. **To validate in Phase 1:** that the runner image ships an `openssl` client and the egress port 443 path to every host; not verified on 2026-12-30 because no workflow was run.
3. Cloudflare Workers `fetch()` does **not** expose the outbound TLS peer certificate chain to the Worker script, so a Worker alone cannot read certificate expiry; use CT logs or option 2.

Until one of these is wired, the CSV field `ssl_expires_on` stays the source of truth and the UI keeps the SIMULATED badge.

---

## 4. $0 backend transition design

### 4.1 Recommended: Cloudflare Worker + Cron Trigger + Workers KV

```
                 ┌────────────────────────────┐
   user browser ─┤  Worker: GET /api/snapshot  ├─► KV: latest snapshot JSON (read, 1 KV op)
                 └────────────────────────────┘
                 ┌────────────────────────────┐
 Cron Trigger ──►│  Worker: scheduled()        │
 (UTC, daily)    │  1. load portfolio (KV)     │
                 │  2. per-domain checks:      │
                 │     - RDAP (IANA bootstrap) │──► https://data.iana.org/rdap/dns.json
                 │     - DoH TXT/MX (1-4 calls)│──► https://cloudflare-dns.com/dns-query
                 │     - CT log lookup (1 call)│──► https://crt.sh/?q=...&output=json
                 │  3. domain-engine.js scoring│  (same pure functions as Phase 0)
                 │  4. write snapshot to KV    │──► KV put (one key per day + index)
                 └────────────────────────────┘
```

**Free-tier envelope (read from the official docs on 2026-12-30):**

| Resource | Workers Free | Workers Paid (first paid step) | Impact on this design |
|---|---|---|---|
| Requests | 100,000/day, resets 00:00 UTC; Error 1027 over limit | Standard: 10M requests/month included, then +$0.30 per extra million | A dashboard for a small portfolio fits easily; a public scrape-heavy UI would not. |
| CPU time | 10 ms per HTTP request and per Cron Trigger | 5 min per invocation (default 30 s; 15 min for cron intervals >= 1 h) | Rule scoring is tiny: the same engine scored 100 domains in ~2.7 ms on local Node 22.11 (15 domains ~0.15 ms) - a local measurement, not a Workers guarantee. Network wait does not count toward CPU time. |
| Subrequests | 50 per invocation | 10,000 per invocation | 50 caps a single cron run at roughly 10-15 domains with 3-4 lookups each: split the portfolio into batches or use several triggers. |
| Simultaneous outgoing connections | 6 | 6 | Fetch sequentially or with low concurrency. |
| Cron Triggers | 5 per account | 1,000 per account | Enough for a daily sweep plus a retry batch. Cron runs on UTC; config changes can take up to 15 minutes to propagate. |
| Workers KV | 100,000 reads/day; 1,000 writes/day (different keys); 1 write/sec same key; 1 GB storage | Unlimited reads/writes | One write per domain per day fits 100-200 domains inside 1,000 writes/day if snapshots are batched into daily JSON keys. |
| D1 (optional) | 5M rows read/day; 100,000 rows written/day; 5 GB storage; 10 databases; 500 MB max DB size | 25B rows read/month included; 50M rows written/month included | Only needed if per-domain history queries outgrow KV. |

**Why these are the first limits to hit (and when to pay):**

- **KV writes (1,000/day free):** daily snapshots for more than ~1,000 domain-key writes/day (or more frequent polling) exceed the free tier. Batch snapshots per account into one KV value per day to stay inside.
- **Subrequests (50/invocation free):** a cron run checking more than ~12-15 domains in one invocation must be batched across multiple invocations/triggers.
- **CPU (10 ms/invocation free):** the pure scoring engine is far below this; the risk is accidental heavy JSON processing, not the score itself.
- **Requests (100,000/day free):** only matters if the dashboard is heavily used or shared publicly.
- **First paid step:** Workers Paid has a **minimum charge of $5 USD/month per account** (pricing page, 2026-12-30). That is the honest "when it stops being $0" line.

### 4.2 Alternative: GitHub Actions scheduled workflow

- A scheduled workflow (`on: schedule`) runs the same Node engine (`domain-engine.js`), calls RDAP/DoH/CT endpoints and commits a snapshot JSON (or publishes a static dashboard to GitHub Pages).
- Limits from the GitHub docs (2026-12-30): GitHub-hosted job execution limit 6 hours; workflow run limit 35 days; matrix 256 jobs; GitHub Free 20 concurrent standard jobs; artifact storage 500 MB and cache 10 GB on Free.
- Billing: standard GitHub-hosted runners in **public repositories are free**; private repositories draw from included monthly compute, expressed as **$12 USD on GitHub Free** (the email estimate equals about 2,000 Linux minutes at the published $0.006/minute rate). Without a payment method on file, usage is blocked once the included amount is consumed.
- Trade-offs versus Workers: no request limit per se, but no interactive API (snapshots are static), scheduling is not guaranteed to the minute, and secrets/runners are less suited to multi-tenant use. Good as a Phase 2 alternative runner or for the TLS probe job.

### 4.3 Optional Phase 2: "live-lite" in the browser (clearly labelled)

Because Cloudflare DoH, Google DoH and Verisign RDAP returned `Access-Control-Allow-Origin: *` on 2026-12-30, a future browser mode could enrich a CSV with live DNS answers and, for TLDs whose RDAP operator allows CORS, with live expiry dates. It must:

- be labelled **LIVE (partial)** instead of SIMULATED, and say which fields came from live answers;
- silently fall back to the inventory value when CORS, 404 or 429 blocks a lookup - never show a fake date;
- respect per-operator rate limits and cache answers in IndexedDB with a TTL.

The prototype shipped in this package does **not** enable this mode.

---

## 5. Security, privacy and abuse notes

- **No secrets in the client.** The Worker holds no API keys for RDAP/DoH (both are open); optional alerting tokens stay in Worker secrets.
- **Abuse prevention.** Only look up domains supplied by the signed-in portfolio; cache per domain per day; a hard cap per account (for example 200 domains) keeps the service from becoming a generic scanner.
- **Privacy.** The Phase 0 prototype stores nothing outside localStorage. In the backend phase, the portfolio list is the only user data; DoH/RDAP queries reveal domains to those providers/resolvers, which should be stated in a privacy note.
- **Output is advisory.** Suggested DNS records are templates (DMARC rua defaults to `mailto:dmarc-reports@<domain>`); the UI tells users to verify before publishing.

---

## 6. Scaling thresholds and billing - summary

| Threshold | Free value | Source (2026-12-30) | First paid step |
|---|---|---|---|
| Worker requests | 100,000/day (Error 1027 above) | Cloudflare Workers limits & pricing | Workers Paid $5 USD/month minimum |
| Worker CPU | 10 ms per request / Cron Trigger | Cloudflare Workers limits | Workers Paid: 5 min CPU; 30M CPU ms/month included |
| Worker subrequests | 50/invocation | Cloudflare Workers limits | Workers Paid: 10,000/invocation |
| Cron Triggers | 5/account | Cloudflare Workers limits | Workers Paid: 1,000/account |
| KV writes / reads | 1,000 writes/day; 100,000 reads/day; 1 GB | Workers KV limits | Workers Paid (unlimited KV ops) |
| D1 | 5M rows read/day; 100k rows written/day; 5 GB | D1 pricing & limits | Workers Paid: 25B rows read/month included |
| GitHub Actions (private repos) | $12 USD included compute/month on GitHub Free | GitHub Actions limits & billing | Pay-as-you-go after included amount |
| GitHub Actions (public repos) | Standard runners free | GitHub Actions billing docs | - (larger runners are billed) |

No billing or payment exists in the Phase 0 package. All figures above were taken from the linked pages on 2026-12-30 and will need re-verification before any hosted launch (see section 7).

---

## 7. Re-verification checklist

1. Re-fetch every URL in `qa/sources_verified.json` (expect HTTP 200) and compare key numbers with the table in section 2 and 6.
2. Re-download `https://data.iana.org/rdap/dns.json` and confirm service/TLD counts and whether target TLDs (especially `.edu`, `.io`, `.co`) have been added.
3. Re-run the CORS probes (section 1.2) because provider headers can change without notice.
4. Re-run `tests/cross_validate.py` after any change to `app/domain-engine.js`.
5. Validate in Phase 1: GitHub-hosted runner has an `openssl` client and can open port 443; measure a real Worker CPU time for the scoring step under `wrangler dev`.

---

## 8. Open items (honest unknowns)

- Per-registry RDAP rate limits and terms are not published uniformly; the design assumes 1 request/domain/day and backoff on 429.
- `.edu` was not in the IANA RDAP bootstrap file on 2026-12-30, and neither were `.io` or `.co`; expiry for those TLDs stays manual (CSV) until an RDAP service is listed.
- Whether Cloudflare Workers `fetch()` will ever expose peer certificate details is unknown; the plan uses CT logs or a CI TLS probe instead.
- crt.sh publishes no rate limit on its page; caching and throttling are mandatory.
- The GitHub Actions `openssl` availability was not tested (no workflow was run; external actions were out of scope for this $0 package).
