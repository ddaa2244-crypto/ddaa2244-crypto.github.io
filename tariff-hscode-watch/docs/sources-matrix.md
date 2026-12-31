# Primary-source verification matrix — (EU) 2026/2865 Tariff & HS-Code Watch

> **IEA data licence notice — CC BY-NC-SA 4.0 (non-commercial use)**
> - Scope: the Annex II indirect emission default values below (127 countries and territories) — include data from the International Energy Agency (IEA) (notice in the source text of Commission Implementing Regulation (EU) 2026/2865, Annex II)
> - Source and licence: Source IEA · European Commission · CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/) · separate IEA licence required before commercial use (full text: `NOTICE`)

- First check: 2026-12-30 14:20 KST · Recheck: 12-30 14:34:07 KST (UTC 2026-12-30T05:34:07Z)
- **URLs verified HTTP 200: 37 / 37** (first-check 200 plus recheck 200 combined, no duplicates)
- Actual 200 at recheck time: 30 (USITC REST + UK Trade Tariff)
- 7 EUR-Lex URLs: HTTP 200 at the first check (14:20 KST) received and saved the full text. Repeated automated requests afterwards returned an AWS WAF `202 challenge`, so the full text was loaded again in a browser (Chrome) session and its contents confirmed. That recheck 202 is recorded under the non-200 log below.

## Facts confirmed in the regulation text (measured)

- **Title and number**: Commission Implementing Regulation (EU) 2026/2865 of 21 December 2026 amending Implementing Regulation (EU) 2025/2621 as regards certain default values.
- **Adopted**: 2026-12-21 (Brussels). **Published**: OJ L, 2026/2865, 29.12.2026. **ELI**: http://data.europa.eu/eli/reg_impl/2026/2865/oj
- **Entry into force / application**: Article 2 — enters into force on the day of publication in the OJ, **applies from 2027-01-01**. (Original: “It shall apply from 1 January 2027.”)
- **Legal basis**: Regulation (EU) 2023/956 (CBAM), Article 7(7). Amends Implementing Regulation (EU) 2025/2621 (adopted 2025-12-16, OJ L 2025/2621, 31.12.2025).
- **Annex I changes**: (1) Türkiye cement section rows replaced. Country-specific default values are newly added for 6 CN codes in previously blank cells (White clinker 2523 10 00 10 = direct 1,279 + indirect 0,046 = 1,324; Other clinker 2523 10 00 90 = 0,851; White Portland 2523 21 00 = 1,359; Grey Portland 2523 29 00 = 0,885; White hydraulic 2523 90 00 10 = 1,400; Other hydraulic 2523 90 00 90 = 0,852). Calcined clay 2507 00 80 80 has no value (“-”); Aluminous cement 2523 30 00 keeps the existing 1,820/0,140/1,950. (2) Egypt steel section rows replaced. 193 CN codes receive new numeric default values (e.g. 7203 DRI 0,549; 7205 1,669; 7208 0,734; 7214 20 00 0,725; 7304 19 0,951). Existing 7202 11 (1,690), 7202 41 (2,350) and 7202 60 00 (3,480) are unchanged; 7202 19 and 7202 49 remain without a value.
- **Annex II changes**: the indirect emission default value table (127 countries and territories) is replaced in full. Compared with 2025/2621, **122 numeric values changed (103 up, 19 down)** and 5 remain unchanged (Ethiopia, Israel, Nepal, Paraguay, Singapore). Examples: Kosovo 0,909→1,382 (+0,473), Ukraine 0,310→0,192 (−0,118), Türkiye 0,420→0,451, Egypt 0,387→0,470, China 0,605→0,616.
- **Important scope difference (measured)**: 2026/2865 amends **CBAM default values** and does **not change (does not amend)** the EU common customs tariff (duty rates themselves) or the HS/CN nomenclature itself. The tool therefore labels the CBAM change lane and the UK/US tariff reference lane separately. UK Trade Tariff third-country duty (0.00% for 7 cement codes) and USITC HTS General / Column 2 rates are separate official snapshots and are not values changed by 2026/2865. `[MEASURED]`
- **Parsing caution**: the app data is a [SAMPLE] machine-extracted copy and has no legal effect. Some cells in the annex tables mix `N/A`, `-`, `See below` and similar notations; the implementation keeps only rows with a numeric value as change records. No `[ESTIMATED]` values. `[UNVERIFIED]` live EUR-Lex HTTP 200 reproduction (after the AWS WAF 202) — contents confirmed via browser load.

## 37 URLs verified HTTP 200

| ID | Publisher | Document / what was checked | URL | First 200 | Recheck status |
|---|---|---|---|---|---|
| EUR-01 | EUR-Lex | 2026/2865 EN — ELI page — confirms title, adoption 2026-12-21, publication 2026-12-29, Article 2 application date 2027-01-01 | <https://eur-lex.europa.eu/eli/reg_impl/2026/2865/oj/eng> | 2026-12-30 14:20 KST | 202 (AWS WAF challenge; full text loaded in browser) |
| EUR-02 | EUR-Lex | 2026/2865 EN — Legal content (uri=OJ) — OJ L 2026/2865 full text access | <https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202602865> | 2026-12-30 14:20 KST | 202 (AWS WAF challenge; full text loaded in browser) |
| EUR-03 | EUR-Lex | 2026/2865 EN — HTML — source text and Annex II 127 entries used for parsing | <https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202602865> | 2026-12-30 14:20 KST | 202 (AWS WAF challenge; full text loaded in browser) |
| EUR-04 | EUR-Lex | 2026/2865 EN — PDF — official published PDF access | <https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ:L_202602865> | 2026-12-30 14:20 KST | 202 (AWS WAF challenge; full text loaded in browser) |
| EUR-05 | EUR-Lex | 2026/2865 EN — CELEX 32026R2865 — CELEX identifier access | <https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026R2865> | 2026-12-30 14:20 KST | 202 (AWS WAF challenge; full text loaded in browser) |
| EUR-06 | EUR-Lex | 2025/2621 EN — prior default-values regulation — pre-amendment Annex I/II comparison baseline | <https://eur-lex.europa.eu/eli/reg_impl/2025/2621/oj/eng> | 2026-12-30 14:20 KST | 202 (AWS WAF challenge; full text loaded in browser) |
| EUR-07 | EUR-Lex | 2023/956 EN — CBAM Regulation — CBAM base regulation access | <https://eur-lex.europa.eu/eli/reg/2023/956/oj/eng> | 2026-12-30 14:20 KST | 202 (AWS WAF challenge; full text loaded in browser) |
| USITC-01 | USITC | HTS REST search — 2523 — 2523.10–90 General Free / Column 2 $1.32–1.76/t confirmed | <https://hts.usitc.gov/reststop/search?keyword=2523> | 12-30 14:34:07 KST | 200 |
| USITC-02 | USITC | HTS REST search — cement — cement-related HTS lines search | <https://hts.usitc.gov/reststop/search?keyword=cement> | 12-30 14:34:07 KST | 200 |
| USITC-03 | USITC | HTS REST search — 7203 — 7203 General Free / Column 2 $2.21/t confirmed | <https://hts.usitc.gov/reststop/search?keyword=7203> | 12-30 14:34:07 KST | 200 |
| USITC-04 | USITC | HTS REST search — 7205 — 7205 steel powders and granules lines search | <https://hts.usitc.gov/reststop/search?keyword=7205> | 12-30 14:34:07 KST | 200 |
| USITC-05 | USITC | HTS REST search — 7208 — 7208 flat-rolled steel lines search | <https://hts.usitc.gov/reststop/search?keyword=7208> | 12-30 14:34:07 KST | 200 |
| USITC-06 | USITC | HTS REST search — 7214 — 7214.20.00.00 rebar General Free / Column 2 20% confirmed | <https://hts.usitc.gov/reststop/search?keyword=7214> | 12-30 14:34:07 KST | 200 |
| USITC-07 | USITC | HTS REST search — 7218 — 7218 stainless steel ingots and semi-finished products lines search | <https://hts.usitc.gov/reststop/search?keyword=7218> | 12-30 14:34:07 KST | 200 |
| USITC-08 | USITC | HTS REST search — 7304 — 7304 steel pipes and tubes lines search | <https://hts.usitc.gov/reststop/search?keyword=7304> | 12-30 14:34:07 KST | 200 |
| USITC-09 | USITC | HTS REST search — 7318 — 7318 steel screws and rivets lines search | <https://hts.usitc.gov/reststop/search?keyword=7318> | 12-30 14:34:07 KST | 200 |
| USITC-10 | USITC | HTS REST exportList — 2523–2524 JSON — all 2523 subheading rows as JSON | <https://hts.usitc.gov/reststop/exportList?from=2523&to=2524&format=JSON&styles=false> | 12-30 14:34:07 KST | 200 |
| USITC-11 | USITC | HTS REST exportList — 7208–7209 JSON — all 7208 subheading rows as JSON | <https://hts.usitc.gov/reststop/exportList?from=7208&to=7209&format=JSON&styles=false> | 12-30 14:34:07 KST | 200 |
| USITC-12 | USITC | HTS REST exportList — 7214–7215 JSON — all 7214 subheading rows as JSON | <https://hts.usitc.gov/reststop/exportList?from=7214&to=7215&format=JSON&styles=false> | 12-30 14:34:07 KST | 200 |
| UK-01 | GOV.UK / UK Trade Tariff | UK Trade Tariff guidance — official UK trade tariff service entry point | <https://www.gov.uk/trade-tariff> | 12-30 14:34:07 KST | 200 |
| UK-02 | UK Trade Tariff | Find commodity — commodity search page access | <https://www.trade-tariff.service.gov.uk/find_commodity> | 12-30 14:34:07 KST | 200 |
| UK-03 | UK Trade Tariff | Heading 2523 — 2523 cement heading classification | <https://www.trade-tariff.service.gov.uk/headings/2523> | 12-30 14:34:07 KST | 200 |
| UK-04 | UK Trade Tariff | Heading 7207 — 7207 semi-finished steel heading classification | <https://www.trade-tariff.service.gov.uk/headings/7207> | 12-30 14:34:07 KST | 200 |
| UK-05 | UK Trade Tariff | Heading 7208 — 7208 flat-rolled steel heading classification | <https://www.trade-tariff.service.gov.uk/headings/7208> | 12-30 14:34:07 KST | 200 |
| UK-06 | UK Trade Tariff | Heading 7214 — 7214 steel bars heading classification | <https://www.trade-tariff.service.gov.uk/headings/7214> | 12-30 14:34:07 KST | 200 |
| UK-07 | UK Trade Tariff | Heading 7304 — 7304 steel pipes and tubes heading classification | <https://www.trade-tariff.service.gov.uk/headings/7304> | 12-30 14:34:07 KST | 200 |
| UK-08 | UK Trade Tariff | Heading 7318 — 7318 steel fasteners heading classification | <https://www.trade-tariff.service.gov.uk/headings/7318> | 12-30 14:34:07 KST | 200 |
| UK-09 | UK Trade Tariff | API v2 heading 2523 — structured JSON for 2523 | <https://www.trade-tariff.service.gov.uk/api/v2/headings/2523> | 12-30 14:34:07 KST | 200 |
| UK-10 | UK Trade Tariff | Commodity 2523100010 (White clinker) — Third country duty 0.00%, S.I. 2020/1430 confirmed | <https://www.trade-tariff.service.gov.uk/commodities/2523100010> | 12-30 14:34:07 KST | 200 |
| UK-11 | UK Trade Tariff | Commodity 2523100090 (Other clinker) — Third country duty 0.00%, S.I. 2020/1430 confirmed | <https://www.trade-tariff.service.gov.uk/commodities/2523100090> | 12-30 14:34:07 KST | 200 |
| UK-12 | UK Trade Tariff | Commodity 2523210000 (White Portland cement) — Third country duty 0.00%, S.I. 2020/1430 confirmed | <https://www.trade-tariff.service.gov.uk/commodities/2523210000> | 12-30 14:34:07 KST | 200 |
| UK-13 | UK Trade Tariff | Commodity 2523290000 (Other Portland cement) — Third country duty 0.00%, S.I. 2020/1430 confirmed | <https://www.trade-tariff.service.gov.uk/commodities/2523290000> | 12-30 14:34:07 KST | 200 |
| UK-14 | UK Trade Tariff | Commodity 2523300000 (Aluminous cement) — Third country duty 0.00%, S.I. 2020/1430 confirmed | <https://www.trade-tariff.service.gov.uk/commodities/2523300000> | 12-30 14:34:07 KST | 200 |
| UK-15 | UK Trade Tariff | Commodity 2523900010 (White hydraulic cement) — Third country duty 0.00%, S.I. 2020/1430 confirmed | <https://www.trade-tariff.service.gov.uk/commodities/2523900010> | 12-30 14:34:07 KST | 200 |
| UK-16 | UK Trade Tariff | Commodity 2523900090 (Other hydraulic cement) — Third country duty 0.00%, S.I. 2020/1430 confirmed | <https://www.trade-tariff.service.gov.uk/commodities/2523900090> | 12-30 14:34:07 KST | 200 |
| UK-17 | UK Trade Tariff | Commodity 7208510000 (redirect to subheading) — final redirect subheadings/7208510000-80 confirmed | <https://www.trade-tariff.service.gov.uk/commodities/7208510000> | 12-30 14:34:07 KST | 200 |
| UK-18 | UK Trade Tariff | Commodity 7214200000 (redirect to subheading) — final redirect subheadings/7214200000-80 confirmed | <https://www.trade-tariff.service.gov.uk/commodities/7214200000> | 12-30 14:34:07 KST | 200 |

## Non-200 / blocked attempts (recorded honestly)

| URL | Result | Response / notes |
|---|---|---|
| <https://eur-lex.europa.eu/eli/reg_impl/2026/2865/oj/eng (plus 6 other EUR-Lex URLs)> | 202 AWS WAF challenge (recheck 14:27 KST) | HTTP 200 and the full text were received and saved at the first check (14:20 KST). Repeated automated requests then hit a WAF challenge 202. The full text loaded in a browser (Chrome). The 200 count is based on the first check. [UNVERIFIED] live 200 reproduction |
| <https://www.usitc.gov/tariff_affairs/tariff_databases.htm> | 403 Forbidden (urllib, browser UA) | USITC HTS web pages block bots → verified instead through the REST API (USITC-01–12) returning 200 |
| <https://hts.usitc.gov/> | 403 Forbidden (urllib, browser UA) | HTS home page 403 → reststop API confirmed 200 |
| <https://hts.usitc.gov/reststop/currentRelease> | 403 Forbidden | currentRelease 403 → search/exportList confirmed 200 |
| <https://hts.usitc.gov/reststop/releaseList> | 403 Forbidden | releaseList 403 |
| <https://hts.usitc.gov/reststop/file?filename=Chapter+25&release=currentRelease> | 403 Forbidden | File download 403 → search/exportList confirmed 200 |
| <https://www.gov.uk/guidance/uk-trade-tariff> | 404 Not Found | Guidance path 404 → https://www.gov.uk/trade-tariff confirmed 200 |
| <https://www.trade-tariff.service.gov.uk/commodities/7208510090> | 404 Not Found | No such 10-digit code → 7208510000 redirect confirmed 200 |

## Verification method notes

- Requests used Python `urllib.request` with a normal browser User-Agent, sent sequentially at 0.55 s intervals. Response status, final URL, Content-Type, byte size, SHA-256 and time are kept in `docs/sources-verification.json`.
- For USITC, the web pages (`hts.usitc.gov/`, `www.usitc.gov/...`) returned 403, so 200 was confirmed through the official REST (`https://hts.usitc.gov/reststop/...`) `search` and `exportList` endpoints.
- On the UK Trade Tariff commodity pages, `Third country duty 0.00%` and the legal basis `S.I. 2020/1430` were confirmed directly on 7 pages. 7208510000 and 7214200000 return 200 after redirecting to subheadings.
- The `[MEASURED]`, `[ESTIMATED]` and `[UNVERIFIED]` labels in this document are internal verification labels and are not used on the public landing page or in the app screen.
