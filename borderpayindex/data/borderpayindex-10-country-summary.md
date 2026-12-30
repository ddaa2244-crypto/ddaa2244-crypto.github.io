# BorderPayIndex - 10-country EOR cost and misclassification summary

> Not legal, tax or accounting advice. Planning estimates only; verify with the official sources and a qualified local adviser.

- Project: BorderPayIndex (FreeToolBay EOR compare and risk tools)
- Basis date: 2026-12-30
- Rate basis: 2026 employer statutory rates for US, UK, DE, JP, CA, AU, NL, SG and FR; confirmed 2027 rates for South Korea (KR)
- FX snapshot: ECB euro reference rates 29 December 2026 (local currency units per USD)
- Default comparison scenario: USD 100,000 annual salary per employee, 10 employees, 24-month contract, EOR fee USD 599 per employee per month, default local-entity setup and annual maintenance (ESTIMATE)
- Source data: data/country-matrix-10.json and data/country-matrix-10.csv (the same numbers, generated from the same engine mirror)
- Countries: 10 (US, UK, DE, JP, CA, AU, NL, SG, FR, KR)

## 1. Employer statutory burden, risk weight and 2027 change

| Code | Country | Region | Currency | Rate year | Statutory total at default salary (local) | Statutory burden % at default salary | Employer cost at USD 100k salary (USD) | Burden % at USD 100k | Max misclassification weight | 2027 change |
|---|---|---|---|---|---|---|---|---|---|---|
| US | United States | Americas | USD | 2026 | USD 7,692.00 | 7.69% | USD 107,692.00 | 7.69% | 52 | CHANGED |
| UK | United Kingdom | Europe | GBP | 2026 | GBP 11,070.90 | 15.82% | USD 115,729.72 | 15.73% | 51 | NOT PUBLISHED |
| DE | Germany | Europe | EUR | 2026 | EUR 15,528.63 | 20.43% | USD 118,595.77 | 18.60% | 54 | NOT CONFIRMED |
| JP | Japan | APAC | JPY | 2026 | JPY 1,099,000.00 | 15.70% | USD 110,746.67 | 10.75% | 53 | CHANGED |
| CA | Canada | Americas | CAD | 2026 | CAD 6,218.75 | 6.91% | USD 104,323.44 | 4.32% | 57 | CHANGED |
| AU | Australia | APAC | AUD | 2026 | AUD 15,960.00 | 13.30% | USD 113,300.00 | 13.30% | 55 | UNCHANGED |
| NL | Netherlands | Europe | EUR | 2026 | EUR 12,467.00 | 17.81% | USD 115,078.99 | 15.08% | 55 | CHANGED |
| SG | Singapore | APAC | SGD | 2026 | SGD 15,435.00 | 17.15% | USD 112,654.58 | 12.65% | 56 | NOT ANNOUNCED |
| FR | France | Europe | EUR | 2026 | EUR 28,698.45 | 41.00% | USD 140,982.12 | 40.98% | 55 | NOT PUBLISHED |
| KR | South Korea | APAC | KRW | 2027 | KRW 7,088,823.00 | 11.81% | USD 109,784.80 | 9.78% | 58 | CHANGED |

## 2. EOR vs local entity at the default comparison scenario

Fixed 24-month contract, 10 employees, USD 100,000 annual salary per employee (converted at the ECB snapshot), EOR fee USD 599 per employee per month, default setup and maintenance (ESTIMATE). All totals in USD.

| Code | Country | Employer statutory at USD 100k salary (local, per employee) | EOR total, 10 staff, 24 months (USD) | Local entity total, 10 staff, 24 months (USD) | Cheaper route | Difference (USD) | Breakeven headcount | EOR cost per employee-month (USD) |
|---|---|---|---|---|---|---|---|---|
| US | United States | USD 7,692.00 | USD 2,297,600.00 | USD 2,169,340.00 | entity | USD 128,260.00 | 2 | USD 9,573.33 |
| UK | United Kingdom | GBP 12,306.30 | USD 2,458,354.30 | USD 2,297,722.28 | entity | USD 160,632.02 | 1 | USD 10,243.14 |
| DE | Germany | EUR 17,441.16 | USD 2,515,675.43 | USD 2,387,375.33 | entity | USD 128,300.09 | 2 | USD 10,481.98 |
| JP | Japan | JPY 1,749,450.10 | USD 2,358,693.36 | USD 2,229,061.99 | entity | USD 129,631.37 | 1 | USD 9,827.89 |
| CA | Canada | CAD 6,218.75 | USD 2,230,228.81 | USD 2,094,811.52 | entity | USD 135,417.28 | 1 | USD 9,292.62 |
| AU | Australia | AUD 20,439.04 | USD 2,433,646.40 | USD 2,296,068.20 | entity | USD 137,578.21 | 1 | USD 10,140.19 |
| NL | Netherlands | EUR 14,142.74 | USD 2,445,339.90 | USD 2,315,440.50 | entity | USD 129,899.39 | 1 | USD 10,188.92 |
| SG | Singapore | SGD 16,455.00 | USD 2,396,851.55 | USD 2,259,397.69 | entity | USD 137,453.86 | 1 | USD 9,986.88 |
| FR | France | EUR 38,437.54 | USD 2,963,402.40 | USD 2,835,102.30 | entity | USD 128,300.09 | 2 | USD 12,347.51 |
| KR | South Korea | KRW 13,026,212.33 | USD 2,339,456.02 | USD 2,209,968.11 | entity | USD 129,487.91 | 1 | USD 9,747.73 |

## 3. 2027 change status, official URLs and ESTIMATE items

| Code | 2027 change | 2027 change note | Primary official URL | ESTIMATE / PENDING items |
|---|---|---|---|---|
| US | CHANGED | OASDI cap USD 192,300 (rate 6.2% each) | https://www.ssa.gov/news/en/cola/factsheets/2026.html | Entity setup/maintenance defaults are ESTIMATE; State unemployment insurance excluded |
| UK | NOT PUBLISHED | 2027/28 figures not published yet | https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027 | Entity setup/maintenance defaults are ESTIMATE |
| DE | NOT CONFIRMED | 2027 rates not confirmed in an official source on the check date | https://www.bmas.de/DE/Service/Gesetze-und-Gesetzesvorhaben/sozialversicherungs-rechengroessenverordnung-2026.html | Entity setup/maintenance defaults are ESTIMATE; U1/U2 and accident insurance excluded |
| JP | CHANGED | Pension cap JPY 680,000 from Sept 2027 (then 750,000 by 2029) | https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r08/index.html | Entity setup/maintenance defaults are ESTIMATE; Annual ceiling approximation instead of pay-grade tables |
| CA | CHANGED | YMPE CAD 76,700; CPP 5.75%; CPP2 to CAD 87,400; EI 1.64% to CAD 70,800 | https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html | Entity setup/maintenance defaults are ESTIMATE; Provincial payroll taxes excluded |
| AU | UNCHANGED | Super guarantee 12.00% continues from 1 July 2027 | https://www.ato.gov.au/tax-rates-and-codes/key-superannuation-rates-and-thresholds/super-guarantee/ | Workers comp 1.30% NSW average ESTIMATE; Payroll tax NSW 5.45% / AUD 1.2m ESTIMATE; Entity setup/maintenance defaults are ESTIMATE |
| NL | CHANGED | Werkgeversheffing Zvw 6.27% (was 6.10%); maximum contribution wage EUR 82,543 (2027); other rates not yet checked | https://www.belastingdienst.nl/wps/wcm/connect/bldcontenten/belastingdienst/business/payroll_taxes/you_are_not_established_in_the_netherlands_are_you_required_to_withhold_payroll_taxes/when_you_are_going_to_withhold_payroll_taxes/calculating_payroll_taxes/rates/rates-2026/table-9-employed-persons-insurance-scheme-contributrions-2026 | Whk 1.52% sector average ESTIMATE; Entity setup/maintenance defaults are ESTIMATE |
| SG | NOT ANNOUNCED | CPF rates from 1 January 2026 apply; 2027 rates not announced yet | https://www.cpf.gov.sg/employer/employer-obligations/how-much-cpf-contributions-to-pay | Entity setup/maintenance defaults are ESTIMATE; CPF applies to citizens and PRs only |
| FR | NOT PUBLISHED | 2027 figures not published in an official source on the check date | https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/taux-cotisations-secteur-prive.html | Entity setup/maintenance defaults are ESTIMATE; RGDU reduction, Carsat accident rate, versement mobilite and APEC excluded |
| KR | CHANGED | Used by this calculator: pension 10.0% (5.0% each), health 7.19% frozen, long-term care 13.90% of the health premium, unemployment 2.0% (1.0% each), stability levy unchanged; industrial accident 1.47% draft | https://www.npsonair.kr/advantages/4062 | Industrial accident 1.47% is a 2027 draft rate ESTIMATE/PENDING; July 2027 standard income ceiling not published; Entity setup/maintenance defaults are ESTIMATE |

## 4. Official source URLs by country (checked 2026-12-30)

### US - United States

- [SSA - Contribution and Benefit Base (2026: USD 184,500; 2027: USD 192,300; OASDI 6.2% each)](https://www.ssa.gov/oact/cola/cbb.html) - direct HTTP 403 - verified via web_fetch, 2026-12-30
- [SSA - 2026 Social Security changes fact sheet (OASDI 6.2%, Medicare 1.45%, max taxable earnings USD 184,500)](https://www.ssa.gov/news/en/cola/factsheets/2026.html) - direct HTTP 403 - verified via web_fetch, 2026-12-30
- [IRS - Topic no. 759, Form 940 and FUTA (6.0% on first USD 7,000; 5.4% credit; 0.6% net)](https://www.irs.gov/taxtopics/tc759) - HTTP 200 direct check 2026-12-30
- [IRS - Instructions for Form 940 (2026)](https://www.irs.gov/instructions/i940) - HTTP 200 direct check 2026-12-30
- [IRS - Publication 15-A (2027), Employer's Supplemental Tax Guide (common-law rules)](https://www.irs.gov/publications/p15a) - HTTP 200 direct check 2026-12-30
- [IRS - Independent contractor (self-employed) or employee?](https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee) - HTTP 200 direct check 2026-12-30
- [IRS - Behavioral control](https://www.irs.gov/businesses/small-businesses-self-employed/behavioral-control) - HTTP 200 direct check 2026-12-30
- [IRS - Financial control](https://www.irs.gov/businesses/small-businesses-self-employed/financial-control) - HTTP 200 direct check 2026-12-30
- [IRS - Type of relationship](https://www.irs.gov/businesses/small-businesses-self-employed/type-of-relationship) - HTTP 200 direct check 2026-12-30

### UK - United Kingdom

- [HMRC - Rates and thresholds for employers 2026 to 2027 (secondary threshold GBP 5,000; employer NIC 15%; Employment Allowance GBP 10,500)](https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027) - HTTP 200 direct check 2026-12-30
- [GOV.UK - Employment Allowance: what you'll get (up to GBP 10,500)](https://www.gov.uk/claim-employment-allowance) - HTTP 200 direct check 2026-12-30
- [GOV.UK - Pay Apprenticeship Levy (0.5% above GBP 3 million pay bill; GBP 15,000 allowance)](https://www.gov.uk/guidance/pay-apprenticeship-levy) - HTTP 200 direct check 2026-12-30
- [The Pensions Regulator - Making contributions to your pension scheme (employer minimum 3%; qualifying earnings GBP 6,240 to GBP 50,270 for 2026/27)](https://www.thepensionsregulator.gov.uk/en/employers/new-employers/im-an-employer-who-has-to-provide-a-pension/choose-a-pension-scheme/understanding-your-costs/making-contributions-to-your-pension-scheme) - HTTP 200 direct check 2026-12-30
- [GOV.UK - Review of the Automatic Enrolment Earnings Trigger and Qualifying Earnings Band for 2026/27](https://www.gov.uk/government/publications/review-of-the-automatic-enrolment-earnings-trigger-and-qualifying-earnings-band-for-202627/review-of-the-automatic-enrolment-earnings-trigger-and-qualifying-earnings-band-for-202627) - HTTP 200 direct check 2026-12-30
- [HMRC - Check employment status for tax (CEST)](https://www.gov.uk/guidance/check-employment-status-for-tax) - HTTP 200 direct check 2026-12-30
- [HMRC - Understanding off-payroll working (IR35)](https://www.gov.uk/guidance/understanding-off-payroll-working-ir35) - HTTP 200 direct check 2026-12-30

### DE - Germany

- [BMAS - Sozialversicherungsrechengroessen-Verordnung 2026 (BBG 8,450 / 101,400 and 5,812.50 / 69,750 EUR)](https://www.bmas.de/DE/Service/Gesetze-und-Gesetzesvorhaben/sozialversicherungs-rechengroessenverordnung-2026.html) - HTTP 200 direct check 2026-12-30
- [BMG - Beitraege der gesetzlichen Krankenversicherung (14.6%, average additional contribution 2.9%, BBG EUR 5,812.50)](https://www.bundesgesundheitsministerium.de/beitraege/seite) - HTTP 200 direct check 2026-12-30
- [BMG - Finanzierung der sozialen Pflegeversicherung (3.6% total; employer share 1.8%)](https://www.bundesgesundheitsministerium.de/themen/pflege/online-ratgeber-pflege/die-pflegeversicherung/finanzierung) - HTTP 200 direct check 2026-12-30
- [Deutsche Rentenversicherung - Sozialversicherungsrechengroessen 2026 (pension 18.6%, 9.3% each; unemployment 2.6%, 1.3% each)](https://www.deutsche-rentenversicherung.de/KnappschaftBahnSee/DE/Aktuelles/Meldungen/2026/2026_01_02_Sozialversicherungsrechengroessen2026) - HTTP 200 direct check 2026-12-30
- [SGB III section 341 - unemployment insurance contribution rate 2.6%](https://www.gesetze-im-internet.de/sgb_3/__341.html) - direct HTTP 0 - verified via web_fetch, 2026-12-30
- [SGB III section 360 - insolvency levy rate 0.15%](https://www.gesetze-im-internet.de/sgb_3/__360.html) - direct HTTP 0 - verified via web_fetch, 2026-12-30
- [Deutsche Rentenversicherung - Selbststaendig oder abhaengig beschaeftigt: Scheinselbststaendigkeit erkennen](https://www.deutsche-rentenversicherung.de/DRV/DE/Rente/Arbeitnehmer-und-Selbststaendige/03_Selbststaendige/scheinselbststaendigkeit) - HTTP 200 direct check 2026-12-30
- [SGB IV section 7 - employment (Beschaeftigung) definition](https://www.gesetze-im-internet.de/sgb_4/__7.html) - direct HTTP 0 - verified via web_fetch, 2026-12-30
- [SGB IV section 7a - status determination procedure (Feststellung des Erwerbsstatus)](https://www.gesetze-im-internet.de/sgb_4/__7a.html) - direct HTTP 0 - verified via web_fetch, 2026-12-30

### JP - Japan

- [Kyokai Kenpo - FY2026 prefecture health insurance rates (Tokyo 9.85%; care insurance 1.62%)](https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r08/index.html) - HTTP 200 direct check 2026-12-30
- [Kyokai Kenpo - child-rearing support levy rate (0.23% from April 2026)](https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/003/index.html) - HTTP 200 direct check 2026-12-30
- [Japan Pension Service - Employees' pension insurance contribution (18.3%; 9.15% each; standard monthly pay grades 88,000 to 650,000 JPY)](https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html) - HTTP 200 direct check 2026-12-30
- [Japan Pension Service - FY2026 contribution table (childcare contribution 0.36%, employer pays all)](https://www.nenkin.go.jp/service/kounen/hokenryo/ryogaku/ryogakuhyo/20200825.html) - HTTP 200 direct check 2026-12-30
- [MHLW - FY2026 employment insurance rates (general business 13.5/1,000 total; employer 8.5/1,000)](https://www.mhlw.go.jp/content/001692566.pdf) - HTTP 200 direct check 2026-12-30
- [MHLW - FY2026 workers' compensation rates (unchanged from FY2025)](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/rousai/rousaihoken06/rousai_hokenritsu_kaitei.html) - HTTP 200 direct check 2026-12-30
- [MHLW - FY2026 workers' compensation rate table (other businesses 3/1,000)](https://www.mhlw.go.jp/content/roumuhiritu_r05.pdf) - HTTP 200 direct check 2026-12-30
- [MHLW - phased increase of the standard monthly remuneration cap (JPY 650,000 to 750,000; JPY 680,000 from September 2027)](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00024.html) - HTTP 200 direct check 2026-12-30
- [MHLW - Who is a worker? (Labour Standards Act worker test)](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/keiyaku/index02.html) - HTTP 200 direct check 2026-12-30
- [MHLW - Reference materials on the worker test under the Labour Standards Act](https://www.mhlw.go.jp/content/001319389.pdf) - HTTP 200 direct check 2026-12-30

### CA - Canada

- [CRA - CPP contribution rates, maximums and exemptions (2026: YMPE CAD 74,600; exemption 3,500; 5.95% each; max CAD 4,230.45)](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/canada-pension-plan-cpp/cpp-contribution-rates-maximums-exemptions.html) - direct HTTP 0 - verified via web_fetch, 2026-12-30
- [CRA - EI premium rates and maximums (2026: CAD 68,900; 1.63%; employer 1.4 times; max employer CAD 1,572.30)](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/payroll-deductions-contributions/employment-insurance-ei/ei-premium-rates-maximums.html) - direct HTTP 0 - verified via web_fetch, 2026-12-30
- [CRA - Second additional CPP (CPP2) rates and maximums (2026: CAD 85,000; 4%; max CAD 416)](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/calculating-deductions/making-deductions/second-additional-cpp-contribution-rates-maximums.html) - direct HTTP 0 - verified via web_fetch, 2026-12-30
- [CRA - Employee or Self-employed (RC4110 Rev.23)](https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4110/employee-self-employed.html) - direct HTTP 0 - verified via web_fetch, 2026-12-30
- [CRA - Determine the employment status](https://www.canada.ca/en/revenue-agency/services/tax/canada-pension-plan-cpp-employment-insurance-ei-rulings/employee-self-employed/determine-employment-status.html) - direct HTTP 0 - verified via web_fetch, 2026-12-30

### AU - Australia

- [ATO - Super guarantee (12.00% from 1 July 2025; maximum contribution base AUD 270,830 for 2026-27)](https://www.ato.gov.au/tax-rates-and-codes/key-superannuation-rates-and-thresholds/super-guarantee/) - direct HTTP 403 - verified via web_fetch, 2026-12-30
- [Fair Work Ombudsman - Independent contractors (whole of relationship test from 26 August 2024)](https://www.fairwork.gov.au/find-help-for/independent-contractors) - direct HTTP 0 - verified via web_fetch, 2026-12-30
- [Fair Work Ombudsman - Sham contracting (Fair Work Act 2009; penalties)](https://www.fairwork.gov.au/find-help-for/independent-contractors/sham-contracting) - direct HTTP 0 - verified via web_fetch, 2026-12-30
- [Revenue NSW - Payroll tax thresholds and rates (5.45% above AUD 1,200,000 for 2026-27)](https://www.revenue.nsw.gov.au/taxes-duties-levies-royalties/payroll-tax/lodge-and-pay-returns/thresholds-and-rates) - HTTP 200 direct check 2026-12-30
- [Safe Work Australia - Table 8.8 selected industry premium rates (NSW average 1.30% of payroll; other states up to 2.27%)](https://www.safeworkaustralia.gov.au/book/comparison-workers-compensation-arrangements-australia-and-new-zealand-2025-30th-edition/chapter-8-scheme-administrative-and-funding-arrangements/table-88-selected-industry-premium-rates-31-december-2025-payroll) - direct HTTP 0 - verified via web_fetch, 2026-12-30

### NL - Netherlands

- [Belastingdienst - Table 9 employed persons' insurance contributions 2026 (Aof 6.27%/7.63%, Awf 2.74%/7.74%, Wko 0.50%, Ufo 0.68%)](https://www.belastingdienst.nl/wps/wcm/connect/bldcontenten/belastingdienst/business/payroll_taxes/you_are_not_established_in_the_netherlands_are_you_required_to_withhold_payroll_taxes/when_you_are_going_to_withhold_payroll_taxes/calculating_payroll_taxes/rates/rates-2026/table-9-employed-persons-insurance-scheme-contributrions-2026) - HTTP 200 direct check 2026-12-30
- [Belastingdienst - Table 12 other amounts 2026 (employer's levy Zvw 6.10%)](https://www.belastingdienst.nl/wps/wcm/connect/bldcontenten/belastingdienst/business/payroll_taxes/you_are_not_established_in_the_netherlands_are_you_required_to_withhold_payroll_taxes/when_you_are_going_to_withhold_payroll_taxes/calculating_payroll_taxes/rates/rates-2026/table-12-other-amounts-2026) - HTTP 200 direct check 2026-12-30
- [Belastingdienst - low and high Awf premium (2.74% / 7.74% in 2026)](https://www.belastingdienst.nl/wps/wcm/connect/nl/personeel-en-loon/content/premiedifferentiatie-ww-lage-en-hoge-ww-premie) - HTTP 200 direct check 2026-12-30
- [Belastingdienst - Werkgeversheffing Zvw table (6.10% in 2026; 6.27% in 2027)](https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/werk_en_inkomen/zorgverzekeringswet/bijdrage_zorgverzekeringswet/tabel_werkgeversheffing_zvw_of_bijdrage_zvw/tabel_werkgeversheffing_zvw_of_bijdrage_zvw) - HTTP 200 direct check 2026-12-30
- [Government of the Netherlands - maximum premium wage and contribution wage 2026 (EUR 79,409; Whk average 1.52%)](https://open.overheid.nl/documenten/916b30f3-eafd-4acf-bd5a-f58319dae544/file) - HTTP 200 direct check 2026-12-30
- [Belastingdienst - Zvw percentages from 2027 (employer levy 6.27%, was 6.10% in 2026; employee contribution 5.02%)](https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/werk_en_inkomen/zorgverzekeringswet/veranderingen-bijdrage-zvw/percentages-zvw) - HTTP 200 direct check 2026-12-30
- [Belastingdienst - Arbeidsrelaties en handhaving (enforcement since 1 January 2025; penalties possible from 2026)](https://www.belastingdienst.nl/wps/wcm/connect/nl/arbeidsrelaties/content/handhaving) - HTTP 200 direct check 2026-12-30

### SG - Singapore

- [CPF Board - How much CPF contributions to pay (from 1 January 2026: employer 17% at 55 and below, 16%, 12.5%, 9%, 7.5%)](https://www.cpf.gov.sg/employer/employer-obligations/how-much-cpf-contributions-to-pay) - HTTP 200 direct check 2026-12-30
- [CPF Board - CPF-related changes taking place in 2026 (Ordinary Wage ceiling SGD 8,000; annual ceiling SGD 102,000)](https://www.cpf.gov.sg/member/infohub/news/news-releases/cpf-related-changes-taking-place-in-2026-what-you-need-to-know) - HTTP 200 direct check 2026-12-30
- [CPF Board - Skills Development Levy (0.25% of first SGD 4,500 a month; min SGD 2; max SGD 11.25)](https://www.cpf.gov.sg/employer/employer-obligations/skills-development-levy) - HTTP 200 direct check 2026-12-30
- [MOM - How do I know if I am engaged under a contract of service or contract for service?](https://www.mom.gov.sg/faq/contract-of-service/how-do-i-know-if-i-am-engaged-under-a-contract-of-service-or-contract-for-service) - HTTP 200 direct check 2026-12-30
- [MOM - factors used to distinguish employees from self-employed persons (level of control; range of factors)](https://www.mom.gov.sg/newsroom/press-replies/2019/0116-not-easy-to-have-single-test-on-what-constitutes-contract-of-service) - HTTP 200 direct check 2026-12-30
- [MOM - Employment Act: who it covers (contract of service)](https://www.mom.gov.sg/employment-practices/employment-act/who-is-covered) - HTTP 200 direct check 2026-12-30

### FR - France

- [URSSAF - Taux de cotisations, secteur prive (2026: maladie 13%, vieillesse 8.55%/2.11%, AF 5.25%, chomage 4.00%, AGS 0.25%, Fnal 0.10%)](https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/taux-cotisations-secteur-prive.html) - direct HTTP 0 - verified via web_fetch, 2026-12-30
- [URSSAF - Plafonds de la Securite sociale 2026 (PASS EUR 48,060; monthly EUR 4,005)](https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/plafonds-securite-sociale.html) - direct HTTP 0 - verified via web_fetch, 2026-12-30
- [URSSAF - Montant du Smic (EUR 12.51/hour, EUR 1,897.35/month from 1 December 2026)](https://www.urssaf.fr/accueil/outils-documentation/taux-baremes/montant-smic.html) - direct HTTP 0 - verified via web_fetch, 2026-12-30
- [AGIRC-ARRCO - cotisations au regime Agirc-Arrco en 2026 (T1 4.72% + CEG 1.29%; T2 12.95% + CEG 1.62%; CET 0.21%)](https://reglementation.agirc-arrco.fr/home/baremes/listes-area/baremes/cotisations-au-regime-agirc-arrco-en-2026.html) - HTTP 200 direct check 2026-12-30
- [Ministere du Travail - Le contrat de travail: les principales caracteristiques (lien de subordination)](https://travail-emploi.gouv.fr/le-contrat-de-travail-les-principales-caracteristiques) - direct HTTP 200 - verified via web_fetch, 2026-12-30
- [Code du travail L8221-6 (presumption of non-employment; permanent legal subordination)](https://code.travail.gouv.fr/code-du-travail/l8221-6) - HTTP 200 direct check 2026-12-30

### KR - South Korea

- [National Pension Service - 2027 changes (pension rate 9.5% to 10%)](https://www.npsonair.kr/advantages/4062) - direct HTTP 403 - verified via web_fetch, 2026-12-30
- [National Pension Service - four major insurance contributions (2026.01: pension 9.5%, health incl. care 8.1348%, employment 1.8%)](https://www.nps.or.kr/pnsinfo/ntpsklg/getOHAF0097M0.do?menuId=24001131) - HTTP 200 direct check 2026-12-30
- [MOHW notice 2026-31 - standard monthly income limits (KRW 410,000 to 6,590,000, 2026-07 to 2027-06)](https://www.law.go.kr/admRulLsInfoR.do?admRulSeq=2100000274228) - HTTP 200 direct check 2026-12-30
- [MOEL - employment insurance decree 2027 (unemployment benefit 1.8% to 2.0%; stability levy 0.25% to 0.85%)](https://www.moel.go.kr/news/enews/report/enewsView.do?news_seq=20490) - HTTP 200 direct check 2026-12-30
- [Korea Policy Briefing - 15th Health Insurance Policy Review Committee (2027 rate 7.19% frozen)](https://www.korea.kr/briefing/policyBriefingView.do?newsId=156780681) - HTTP 200 direct check 2026-12-30
- [NHIS - 2026 contribution rate notice (health 7.19%, long-term care 0.9448%)](https://www.nhis.or.kr/nhis/etc/20251204_banner_pop01.do) - HTTP 200 direct check 2026-12-30
- [MOHW - 2027 long-term care rate (0.9994%; 13.90% of the health premium)](https://www.mohw.go.kr/gallery.es?act=view&bid=0003&list_no=380579&mid=a10607030000) - HTTP 200 direct check 2026-12-30
- [MOEL - 2027 industrial accident insurance rate draft notice (administrative pre-announcement, 2026-12-18)](https://moel.go.kr/info/lawinfo/lawmaking/view.do?bbs_seq=20261200937) - HTTP 200 direct check 2026-12-30
- [MOEL - 2027 industrial accident rate draft attachment (industry average 1.41% + commuting 0.06% = 1.47%)](https://www.moel.go.kr/common/downloadFile.do?file_seq=20261202218&bbs_seq=20261200937&bbs_id=18&file_ext=hwpx) - HTTP 200 direct check 2026-12-30
- [MOEL - worker status: use-and-subordination criteria (Supreme Court criteria restated)](https://www.moel.go.kr/minwon/fastcounsel/fastcounselView.do?inetDcssMngId=202404091639188141000) - HTTP 200 direct check 2026-12-30
- [Law.go.kr - Labour Standards Act article 2 (definition of worker)](https://www.law.go.kr/LSW/lsLinkProc.do?efYd=20270101&joNo=000200&lsNm=%EA%B7%BC%EB%A1%9C%EA%B8%B0%EC%A4%80%EB%B2%95&mode=11) - HTTP 200 direct check 2026-12-30

## 5. Method notes and disclaimer

- Employer statutory contributions are the same under both routes because an EOR employs the worker through its own local entity; the routes differ by the EOR service fee versus local-entity setup and maintenance.
- Breakeven headcount is the smallest headcount from 1 to 1,000 at which the local entity route costs the same or less over the same 24-month contract.
- Australia adds the company-level NSW payroll tax estimate (5.45% above AUD 1.2 million, ESTIMATE) to both routes. The UK entity route applies the Employment Allowance (GBP 10,500 a year) and the Apprenticeship Levy.
- [ESTIMATE] tags mark planning assumptions (entity setup and maintenance defaults), state or sector average rates (AU workers compensation 1.30%, NSW payroll tax 5.45%, NL Whk 1.52%) and draft rates (KR industrial accident 1.47%, ESTIMATE/PENDING).
- Excluded: US state unemployment insurance, Canadian provincial payroll taxes, German U1/U2 and accident insurance, Australian payroll tax outside NSW, French Carsat accident rate, versement mobilite, APEC and RGDU reduction, Dutch sector pension and 8% holiday allowance, Singapore foreign worker levies, Korean severance, employee income tax, benefits beyond the statutory minimum, recruitment, visa and office costs.
- Misclassification max weight is the sum of the 14 question weights (2 to 5 each) in the contractor misclassification risk checklist; it is a structured reading of official guidance, not an official score.
- Not legal, tax or accounting advice.
