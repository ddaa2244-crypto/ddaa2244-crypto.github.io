# ClauseBench — Method, exclusions & honesty notes

**Checked:** 2026-12-30 (KST) · **Pack:** MVP Pack 01 · **Cost:** $0 · **External posting/email/payment:** none

## 1. Verification method

- Every URL in `data/vendors-50.json` (50 vendors × 5 surfaces = 250 URLs) was requested with:

  ```
  curl -sS -L --max-time 30 -o /dev/null \
    -w '%{http_code}\t%{url_effective}\t%{content_type}\t%{size_download}' \
    -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36" \
    -H "Accept: text/html,application/xhtml+xml,application/xml;q=0.9,application/pdf;q=0.8,*/*;q=0.7" \
    -H "Accept-Language: en-US,en;q=0.9" <URL>
  ```

- Result: **248 / 250 HTTP 200**, **2 / 250 HTTP 403** (bot protection). The two 403 URLs are kept, flagged and explained — never swapped for a guessed address.
- Redirects are followed; both the requested URL and the final URL are stored in `data/verification-log.json`.
- A URL was rejected if it returned 404, a soft-404 page, or an empty body. No link in the pack is guessed or invented.
- Some official URLs are PDFs (DPAs, subprocessor lists, AI policies) — recorded with `content_type` and byte size.
- Notes per link (e.g. "Heroku has no separate DPA — the Salesforce common DPA covers Heroku") come from the vendor's own document or help page and are stored beside the URL in `vendors-50.json`.

## 2. How the 50 vendors were chosen

60 widely used B2B SaaS, AI and cloud vendors were tested in the same week. 50 made Pack 01 because all five policy surfaces returned an openable document on 2026-12-30. The 10 that were left out:

| Candidate | What blocked it (measured) | Decision |
|---|---|---|
| Oracle Cloud (oracle.com/cloud) | Homepage HTTP 403 to curl (bot protection) | Excluded |
| Snowflake (snowflake.com) | Homepage HTTP 403 to curl | Excluded |
| Perplexity (perplexity.ai) | Homepage HTTP 403 to curl | Excluded |
| Akamai (akamai.com) | Homepage HTTP 403 to curl | Excluded |
| ServiceNow (servicenow.com) | Homepage HTTP 403 to curl | Excluded |
| Canva (canva.com) | Homepage HTTP 403 to curl | Excluded |
| Box (box.com) | Homepage 200, but ToS/DPA/subprocessors/AI pages all HTTP 403 to curl | Excluded |
| Postman (postman.com) | No publicly posted DPA — ToS §8.1 refers to an executed DPA; Trust Portal is request-only | Excluded |
| Scale AI (scale.com) | No publicly posted DPA — privacy policy says a copy is available on request (privacy@scale.com) | Excluded |
| SAP (sap.com) | Legal/trust pages returned intermittent HTTP 403 (Access Denied) during the verification window | Excluded |

Excluded vendors are recorded here rather than filled in with unverified links.

## 3. Honest notes on the data

- **AI policy kinds.** `ai.kind` tells you what the AI link really is:
  - `dedicated` — a page dedicated to AI terms / AI data use (e.g. Airtable AI Terms, OpenAI Enterprise Privacy, ElevenLabs help article).
  - `in_terms` — the AI-training rule sits inside the main terms or supplemental terms (Anthropic Commercial Terms §B, Google Cloud Service Specific Terms, Datadog Supplemental Terms, Microsoft/Azure product terms).
  - `fallback_aup` / `fallback_trust` / `governance_docs` — no standalone AI-training policy page was found on 2026-12-30; the closest public document is linked and labelled, with a note saying so.
- **AI policy count by kind:** `dedicated` 27, `fallback_trust` 11, `fallback_aup` 8, `in_terms` 3, `governance_docs` 1
- **403 links.** Vercel (`security.vercel.com/subprocessors`) and Zendesk (`support.zendesk.com/.../4408883061530-Sub-processor-Policy`) block curl. Both are the official locations named in the vendor's own DPA/Trust Center (Vercel DPA §7.2 points to security.vercel.com; Zendesk Trust Center links the support article). They are flagged in the table and the log rather than replaced.
- **No fabricated change history.** Pack 01 is one baseline snapshot dated 2026-12-30. The three cards compare what vendors' public documents say on that date; no previous version, "what changed" claim or timeline is made.
- **Not legal advice.** Informational only. Read the current official document before relying on a clause.

## 4. The three clause cards

| Card | Theme | Vendors compared | Quote source |
|---|---|---|---|
| 01 | AI training on customer data | Anthropic · OpenAI · GitHub | Commercial Terms §B · Enterprise Privacy FAQ · ToS §J.3 + Generative AI Services Terms §3 |
| 02 | Subprocessor change control (notice → objection → exit) | Salesforce · Datadog · Figma | DPA §5.3 · DPA §4.1–4.2 · DPA §3.4–3.5 |
| 03 | AI addendum training posture | Airtable · Figma · Miro | AI Terms §5–6 · AI Terms §3–4 · AI Features Addendum §3 |

Every quote was checked verbatim against the retrieved page text (whitespace/typographic normalisation only) before being written into `clause-cards.json` and `index.html`.
