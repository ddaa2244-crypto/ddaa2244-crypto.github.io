# 1차 출처 검증 매트릭스 — (EU) 2026/2865 Tariff & HS-Code Watch

> **IEA 데이터 라이선스 고지 — CC BY-NC-SA 4.0 (비상업적 이용)**
> - 적용 범위: 아래 Annex II 간접배출 기본값(127개 국가·지역) — 국제에너지기구(IEA) 데이터 포함 (Commission Implementing Regulation (EU) 2026/2865, Annex II 원문 고지)
> - 출처·조건: Source IEA · European Commission · CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/) · 상업적 이용 전 IEA 별도 라이선스 필요 (전문: `NOTICE`)

- 최초 확인: 2026-12-30 14:20 KST · 재확인: 12-30 14:34:07 KST (UTC 2026-12-30T05:34:07Z)
- **HTTP 200 검증 URL: 37 / 37** (첫 확인 200 + 재확인 200 합산, 중복 없음)
- 재확인 시점 실제 200: 30개 (USITC REST + UK Trade Tariff)
- EUR-Lex 7개 URL: 최초 확인(14:20 KST) HTTP 200으로 원문 수신·저장. 이후 반복 자동 요청에서 AWS WAF `202 challenge`가 반환되어, 브라우저(Chrome) 세션으로 전체 원문 로드·내용 일치를 재확인함. 이 재확인 202는 아래 비200 기록에 남김.

## 규정 원문에서 확인한 사실 (실측)

- **법령명·번호**: Commission Implementing Regulation (EU) 2026/2865 of 21 December 2026 amending Implementing Regulation (EU) 2025/2621 as regards certain default values.
- **채택일**: 2026-12-21 (Brussels). **게재**: OJ L, 2026/2865, 29.12.2026. **ELI**: http://data.europa.eu/eli/reg_impl/2026/2865/oj
- **발효·적용**: Article 2 — OJ 게재일 발효, **2027-01-01 적용**. (원문: “It shall apply from 1 January 2027.”)
- **법적 근거**: Regulation (EU) 2023/956(CBAM) Article 7(7). Implementing Regulation (EU) 2025/2621(2025-12-16 채택, OJ L 2025/2621, 31.12.2025)을 개정.
- **Annex I 변경**: (1) Türkiye 시멘트 섹션 행 교체. 종전 공란에 6개 CN 코드의 국가별 기본값 신설(White clinker 2523 10 00 10 = 직접 1,279 + 간접 0,046 = 1,324; Other clinker 2523 10 00 90 = 0,851; White Portland 2523 21 00 = 1,359; Grey Portland 2523 29 00 = 0,885; White hydraulic 2523 90 00 10 = 1,400; Other hydraulic 2523 90 00 90 = 0,852). Calcined clay 2507 00 80 80은 값 없음(“-”), Aluminous cement 2523 30 00은 기존 1,820/0,140/1,950 유지. (2) Egypt 철강 섹션 행 교체. 193개 CN 코드에 신규 수치 기본값이 채워짐(예: 7203 DRI 0,549; 7205 1,669; 7208 0,734; 7214 20 00 0,725; 7304 19 0,951). 기존 7202 11(1,690)·7202 41(2,350)·7202 60 00(3,480)은 동일, 7202 19·7202 49는 값 없음 유지.
- **Annex II 변경**: 간접배출 기본값 표(127개 국가·지역) 전면 교체. 2025/2621 대비 **122개 수치 변경(상향 103·하향 19)**, 5개 수치 유지(Ethiopia, Israel, Nepal, Paraguay, Singapore). 예: Kosovo 0,909→1,382(+0,473), Ukraine 0,310→0,192(−0,118), Türkiye 0,420→0,451, Egypt 0,387→0,470, China 0,605→0,616.
- **중요 범위 차이 (실측)**: 2026/2865는 **CBAM 기본값**을 개정하는 규정이며, EU 공통관세율(관세 자체)이나 HS·CN 품목분류 자체는 **바꾸지 않음(개정하지 않음)**. 따라서 데모의 CBAM 변경 레인과 UK/US 관세율 참고 레인을 분리 표기함. UK Trade Tariff Third country duty(시멘트 7개 코드 0.00%)와 USITC HTS 일반/제2열 세율은 별도 공식 스냅샷이며 2026/2865의 변경값이 아님. `[실측]`
- **원문 파싱 주의**: 앱 데이터는 [샘플] 기계 추출본이며 법적 효력이 없음. 원문 부속서 표의 일부 표기는 `N/A`, `-`, `See below` 등으로 혼재하며, 구현은 수치가 있는 행만 변경 레코드로 보존함. `[추정]` 없음. `[미확인]` EUR-Lex 실시간 200 재현(AWS WAF 202 이후)은 브라우저 로드로 내용 확인.

## HTTP 200 검증 URL 37건

| ID | 기관 | 문서 / 확인 항목 | URL | 최초 200 | 재확인 상태 |
|---|---|---|---|---|---|
| EUR-01 | EUR-Lex | 2026/2865 EN — ELI page — 원문 제목·채택일 2026-12-21·게재 2026-12-29·Article 2 적용일 2027-01-01 확인 | <https://eur-lex.europa.eu/eli/reg_impl/2026/2865/oj/eng> | 2026-12-30 14:20 KST | 202 (AWS WAF challenge; 브라우저 원문 로드 확인) |
| EUR-02 | EUR-Lex | 2026/2865 EN — Legal content(uri=OJ) — OJ L 2026/2865 본문 접근 | <https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202602865> | 2026-12-30 14:20 KST | 202 (AWS WAF challenge; 브라우저 원문 로드 확인) |
| EUR-03 | EUR-Lex | 2026/2865 EN — HTML — 본문·Annex II 127개 항목 파싱 원본 | <https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202602865> | 2026-12-30 14:20 KST | 202 (AWS WAF challenge; 브라우저 원문 로드 확인) |
| EUR-04 | EUR-Lex | 2026/2865 EN — PDF — PDF 공식 게재본 접근 | <https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ:L_202602865> | 2026-12-30 14:20 KST | 202 (AWS WAF challenge; 브라우저 원문 로드 확인) |
| EUR-05 | EUR-Lex | 2026/2865 EN — CELEX 32026R2865 — CELEX 식별자 접근 | <https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026R2865> | 2026-12-30 14:20 KST | 202 (AWS WAF challenge; 브라우저 원문 로드 확인) |
| EUR-06 | EUR-Lex | 2025/2621 EN — prior default-values regulation — 개정 전 Annex I·II 대조 원본 | <https://eur-lex.europa.eu/eli/reg_impl/2025/2621/oj/eng> | 2026-12-30 14:20 KST | 202 (AWS WAF challenge; 브라우저 원문 로드 확인) |
| EUR-07 | EUR-Lex | 2023/956 EN — CBAM Regulation — CBAM 기본 규정 접근 | <https://eur-lex.europa.eu/eli/reg/2023/956/oj/eng> | 2026-12-30 14:20 KST | 202 (AWS WAF challenge; 브라우저 원문 로드 확인) |
| USITC-01 | USITC | HTS REST search — 2523 — 2523.10~90 일반 Free·제2열 $1.32~1.76/t 확인 | <https://hts.usitc.gov/reststop/search?keyword=2523> | 12-30 14:34:07 KST | 200 |
| USITC-02 | USITC | HTS REST search — cement — 시멘트 관련 HTS 행 검색 | <https://hts.usitc.gov/reststop/search?keyword=cement> | 12-30 14:34:07 KST | 200 |
| USITC-03 | USITC | HTS REST search — 7203 — 7203 일반 Free·제2열 $2.21/t 확인 | <https://hts.usitc.gov/reststop/search?keyword=7203> | 12-30 14:34:07 KST | 200 |
| USITC-04 | USITC | HTS REST search — 7205 — 7205 철강 분말· granules 행 검색 | <https://hts.usitc.gov/reststop/search?keyword=7205> | 12-30 14:34:07 KST | 200 |
| USITC-05 | USITC | HTS REST search — 7208 — 7208 철강 압연재 행 검색 | <https://hts.usitc.gov/reststop/search?keyword=7208> | 12-30 14:34:07 KST | 200 |
| USITC-06 | USITC | HTS REST search — 7214 — 7214.20.00.00 철근 일반 Free·제2열 20% 확인 | <https://hts.usitc.gov/reststop/search?keyword=7214> | 12-30 14:34:07 KST | 200 |
| USITC-07 | USITC | HTS REST search — 7218 — 7218 스테인리스 잉곳·반제품 행 검색 | <https://hts.usitc.gov/reststop/search?keyword=7218> | 12-30 14:34:07 KST | 200 |
| USITC-08 | USITC | HTS REST search — 7304 — 7304 강관 행 검색 | <https://hts.usitc.gov/reststop/search?keyword=7304> | 12-30 14:34:07 KST | 200 |
| USITC-09 | USITC | HTS REST search — 7318 — 7318 철강 나사·리벳 행 검색 | <https://hts.usitc.gov/reststop/search?keyword=7318> | 12-30 14:34:07 KST | 200 |
| USITC-10 | USITC | HTS REST exportList — 2523–2524 JSON — 2523 전체 하위행 JSON 확인 | <https://hts.usitc.gov/reststop/exportList?from=2523&to=2524&format=JSON&styles=false> | 12-30 14:34:07 KST | 200 |
| USITC-11 | USITC | HTS REST exportList — 7208–7209 JSON — 7208 전체 하위행 JSON 확인 | <https://hts.usitc.gov/reststop/exportList?from=7208&to=7209&format=JSON&styles=false> | 12-30 14:34:07 KST | 200 |
| USITC-12 | USITC | HTS REST exportList — 7214–7215 JSON — 7214 전체 하위행 JSON 확인 | <https://hts.usitc.gov/reststop/exportList?from=7214&to=7215&format=JSON&styles=false> | 12-30 14:34:07 KST | 200 |
| UK-01 | GOV.UK / UK Trade Tariff | UK Trade Tariff 안내 — 공식 UK 무역관세 서비스 진입 | <https://www.gov.uk/trade-tariff> | 12-30 14:34:07 KST | 200 |
| UK-02 | UK Trade Tariff | Find commodity — 품목 검색 페이지 접근 | <https://www.trade-tariff.service.gov.uk/find_commodity> | 12-30 14:34:07 KST | 200 |
| UK-03 | UK Trade Tariff | Heading 2523 — 2523 시멘트 호 분류 확인 | <https://www.trade-tariff.service.gov.uk/headings/2523> | 12-30 14:34:07 KST | 200 |
| UK-04 | UK Trade Tariff | Heading 7207 — 7207 철강 반제품 호 분류 확인 | <https://www.trade-tariff.service.gov.uk/headings/7207> | 12-30 14:34:07 KST | 200 |
| UK-05 | UK Trade Tariff | Heading 7208 — 7208 철강 호 분류 확인 | <https://www.trade-tariff.service.gov.uk/headings/7208> | 12-30 14:34:07 KST | 200 |
| UK-06 | UK Trade Tariff | Heading 7214 — 7214 철강 봉재 호 분류 확인 | <https://www.trade-tariff.service.gov.uk/headings/7214> | 12-30 14:34:07 KST | 200 |
| UK-07 | UK Trade Tariff | Heading 7304 — 7304 강관 호 분류 확인 | <https://www.trade-tariff.service.gov.uk/headings/7304> | 12-30 14:34:07 KST | 200 |
| UK-08 | UK Trade Tariff | Heading 7318 — 7318 철강 체결구 호 분류 확인 | <https://www.trade-tariff.service.gov.uk/headings/7318> | 12-30 14:34:07 KST | 200 |
| UK-09 | UK Trade Tariff | API v2 heading 2523 — 2523 구조화 JSON 접근 | <https://www.trade-tariff.service.gov.uk/api/v2/headings/2523> | 12-30 14:34:07 KST | 200 |
| UK-10 | UK Trade Tariff | Commodity 2523100010 (White clinker) — Third country duty 0.00%·S.I. 2020/1430 확인 | <https://www.trade-tariff.service.gov.uk/commodities/2523100010> | 12-30 14:34:07 KST | 200 |
| UK-11 | UK Trade Tariff | Commodity 2523100090 (Other clinker) — Third country duty 0.00%·S.I. 2020/1430 확인 | <https://www.trade-tariff.service.gov.uk/commodities/2523100090> | 12-30 14:34:07 KST | 200 |
| UK-12 | UK Trade Tariff | Commodity 2523210000 (White Portland cement) — Third country duty 0.00%·S.I. 2020/1430 확인 | <https://www.trade-tariff.service.gov.uk/commodities/2523210000> | 12-30 14:34:07 KST | 200 |
| UK-13 | UK Trade Tariff | Commodity 2523290000 (Other Portland cement) — Third country duty 0.00%·S.I. 2020/1430 확인 | <https://www.trade-tariff.service.gov.uk/commodities/2523290000> | 12-30 14:34:07 KST | 200 |
| UK-14 | UK Trade Tariff | Commodity 2523300000 (Aluminous cement) — Third country duty 0.00%·S.I. 2020/1430 확인 | <https://www.trade-tariff.service.gov.uk/commodities/2523300000> | 12-30 14:34:07 KST | 200 |
| UK-15 | UK Trade Tariff | Commodity 2523900010 (White hydraulic cement) — Third country duty 0.00%·S.I. 2020/1430 확인 | <https://www.trade-tariff.service.gov.uk/commodities/2523900010> | 12-30 14:34:07 KST | 200 |
| UK-16 | UK Trade Tariff | Commodity 2523900090 (Other hydraulic cement) — Third country duty 0.00%·S.I. 2020/1430 확인 | <https://www.trade-tariff.service.gov.uk/commodities/2523900090> | 12-30 14:34:07 KST | 200 |
| UK-17 | UK Trade Tariff | Commodity 7208510000 (redirect to subheading) — 리다이렉트 최종 subheadings/7208510000-80 확인 | <https://www.trade-tariff.service.gov.uk/commodities/7208510000> | 12-30 14:34:07 KST | 200 |
| UK-18 | UK Trade Tariff | Commodity 7214200000 (redirect to subheading) — 리다이렉트 최종 subheadings/7214200000-80 확인 | <https://www.trade-tariff.service.gov.uk/commodities/7214200000> | 12-30 14:34:07 KST | 200 |

## 비200 / 차단 시도 기록 (정직 표기)

| URL | 결과 | 대응 / 비고 |
|---|---|---|
| <https://eur-lex.europa.eu/eli/reg_impl/2026/2865/oj/eng (외 EUR-Lex 6개 URL)> | 202 AWS WAF challenge (14:27 KST 재확인) | 14:20 KST 첫 확인 때 HTTP 200 수신·원문 저장. 반복 자동 요청 후 WAF challenge 202. 브라우저(Chrome)로는 전체 원문 로드 성공. 200 건수는 첫 확인 기준. [미확인] 실시간 200 재현 |
| <https://www.usitc.gov/tariff_affairs/tariff_databases.htm> | 403 Forbidden (urllib, browser UA) | USITC HTS 웹 페이지는 봇 차단 → REST API(USITC-01~12) 200으로 대체 검증 |
| <https://hts.usitc.gov/> | 403 Forbidden (urllib, browser UA) | HTS 홈페이지 403 → reststop API 200 확인 |
| <https://hts.usitc.gov/reststop/currentRelease> | 403 Forbidden | currentRelease 403 → 검색/exportList 200 확인 |
| <https://hts.usitc.gov/reststop/releaseList> | 403 Forbidden | releaseList 403 |
| <https://hts.usitc.gov/reststop/file?filename=Chapter+25&release=currentRelease> | 403 Forbidden | 파일 다운로드 403 → 검색/exportList 200 확인 |
| <https://www.gov.uk/guidance/uk-trade-tariff> | 404 Not Found | 안내 경로 404 → https://www.gov.uk/trade-tariff 200 확인 |
| <https://www.trade-tariff.service.gov.uk/commodities/7208510090> | 404 Not Found | 해당 10자리 코드 없음 → 7208510000 리다이렉트 200 확인 |

## 검증 방법 메모

- 요청은 Python `urllib.request` + 일반 브라우저 User-Agent, 순차 0.55초 간격으로 보냄. 응답 상태·최종 URL·Content-Type·바이트 수·SHA-256·시각을 `docs/sources-verification.json`에 보관.
- USITC는 웹 페이지(`hts.usitc.gov/`, `www.usitc.gov/...`)가 403으로 막혀 공식 REST(`https://hts.usitc.gov/reststop/...`)의 `search`·`exportList` 엔드포인트로 200을 확인함.
- UK Trade Tariff 품목 페이지 7개에서 `Third country duty 0.00%`, 법적 근거 `S.I. 2020/1430`을 직접 확인. 7208510000·7214200000은 하위 호(subheading)로 200 리다이렉트됨.
- 이 문서의 `[실측]`, `[추정]`, `[미확인]`은 내부 검증 라벨이며 공개 랜딩/앱 화면에는 사용하지 않음.
