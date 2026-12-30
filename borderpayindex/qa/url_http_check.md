# Source verification - EOR country matrix (10 countries)

Checked 2026-12-30. Direct GET first; blocked hosts read with the web_fetch reader tool.

| id | group | direct HTTP | bytes | quotes | method |
|---|---|---:|---:|---:|---|
| US_SSA_CBB | US | 403 | 395 | 3/3 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 403) |
| US_SSA_COLA | US | 403 | 418 | 3/3 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 403) |
| US_IRS_759 | US | 200 | 109397 | 4/4 | direct_http_200 |
| US_IRS_I940 | US | 200 | 268438 | 3/3 | direct_http_200 |
| US_IRS_P15A | US | 200 | 348899 | 2/2 | direct_http_200 |
| US_IRS_IC | US | 200 | 122433 | 3/3 | direct_http_200 |
| US_IRS_BEH | US | 200 | 106766 | 1/1 | direct_http_200 |
| US_IRS_FIN | US | 200 | 106798 | 1/1 | direct_http_200 |
| US_IRS_REL | US | 200 | 105853 | 1/1 | direct_http_200 |
| UK_RATES_2026 | UK | 200 | 163106 | 4/4 | direct_http_200 |
| UK_EA | UK | 200 | 89296 | 1/1 | direct_http_200 |
| UK_LEVY | UK | 200 | 109656 | 3/3 | direct_http_200 |
| UK_TPR_PENSION | UK | 200 | 45355 | 4/4 | direct_http_200 |
| UK_AE_REVIEW | UK | 200 | 79526 | 3/3 | direct_http_200 |
| UK_CEST | UK | 200 | 87195 | 2/2 | direct_http_200 |
| UK_IR35 | UK | 200 | 94538 | 2/2 | direct_http_200 |
| DE_BMAS_RECHEN | DE | 200 | 547875 | 4/4 | direct_http_200 |
| DE_BMG_GKV | DE | 200 | 489156 | 3/3 | direct_http_200 |
| DE_BMG_PFLEGE | DE | 200 | 497209 | 2/2 | direct_http_200 |
| DE_DRV_KBS | DE | 200 | 55769 | 3/3 | direct_http_200 |
| DE_SGB3_341 | DE | 0 | 0 | 1/1 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 0) |
| DE_SGB3_360 | DE | 0 | 0 | 1/1 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 0) |
| DE_DRV_SCHEIN | DE | 200 | 155852 | 3/3 | direct_http_200 |
| DE_SGB4_7 | DE | 0 | 0 | 2/2 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 0) |
| DE_SGB4_7A | DE | 0 | 0 | 2/2 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 0) |
| JP_KYO_R08 | JP | 200 | 61327 | 3/3 | direct_http_200 |
| JP_KYO_SUPPORT | JP | 200 | 29582 | 2/2 | direct_http_200 |
| JP_NENKIN | JP | 200 | 35240 | 2/2 | direct_http_200 |
| JP_NENKIN_TABLE | JP | 200 | 32734 | 2/2 | direct_http_200 |
| JP_MHLW_EMPLOY | JP | 200 | 360445 | 2/2 | direct_http_200 |
| JP_MHLW_ROUSAI | JP | 200 | 51939 | 1/1 | direct_http_200 |
| JP_MHLW_ROUMU | JP | 200 | 500293 | 3/3 | direct_http_200 |
| JP_MHLW_CAP | JP | 200 | 54593 | 2/2 | direct_http_200 |
| JP_MHLW_WORKER | JP | 200 | 59135 | 2/2 | direct_http_200 |
| JP_MHLW_REF | JP | 200 | 838300 | 2/2 | direct_http_200 |
| CA_CPP | CA | 0 | 0 | 3/3 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 0) |
| CA_EI | CA | 0 | 0 | 4/4 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 0) |
| CA_CPP2 | CA | 0 | 0 | 3/3 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 0) |
| CA_RC4110 | CA | 0 | 0 | 3/3 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 0) |
| CA_DETERMINE | CA | 0 | 0 | 2/2 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 0) |
| FX_ECB | FX | 200 | 120644 | 7/7 | direct_http_200 |
| EOR_DEEL | EOR | 200 | 884205 | 2/2 | direct_http_200 |
| EOR_REMOTE | EOR | 200 | 419988 | 2/2 | direct_http_200 |
| EOR_REMOTE_HELP | EOR | 200 | 458381 | 1/1 | direct_http_200 |
| EOR_OYSTER | EOR | 200 | 348484 | 2/2 | direct_http_200 |
| AU_ATO_SG | AU | 403 | 492 | 3/3 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 403) |
| AU_FWO_IC | AU | 0 | 0 | 3/3 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 0) |
| AU_FWO_SHAM | AU | 0 | 0 | 2/2 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 0) |
| AU_NSW_PT | AU | 200 | 100990 | 3/3 | direct_http_200 |
| AU_SWA_WC | AU | 0 | 0 | 3/3 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 0) |
| NL_BD_T9 | NL | 200 | 33641 | 6/6 | direct_http_200 |
| NL_BD_T12 | NL | 200 | 37392 | 2/2 | direct_http_200 |
| NL_BD_AWF | NL | 200 | 22369 | 2/2 | direct_http_200 |
| NL_BD_ZVW | NL | 200 | 26524 | 2/2 | direct_http_200 |
| NL_MAXLOON | NL | 200 | 190065 | 4/4 | direct_http_200 |
| NL_BD_ZVW_2027 | NL | 200 | 19887 | 3/3 | direct_http_200 |
| NL_BD_HANDHAVING | NL | 200 | 19725 | 3/3 | direct_http_200 |
| SG_CPF_RATES | SG | 200 | 232756 | 5/5 | direct_http_200 |
| SG_CPF_2026 | SG | 200 | 273219 | 2/2 | direct_http_200 |
| SG_CPF_SDL | SG | 200 | 218730 | 4/4 | direct_http_200 |
| SG_MOM_FAQ | SG | 200 | 48956 | 2/2 | direct_http_200 |
| SG_MOM_PRESS | SG | 200 | 55403 | 2/2 | direct_http_200 |
| SG_MOM_EA | SG | 200 | 59109 | 1/1 | direct_http_200 |
| FR_URSSAF_RATES | FR | 0 | 0 | 8/8 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 0) |
| FR_URSSAF_PASS | FR | 0 | 0 | 2/2 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 0) |
| FR_URSSAF_SMIC | FR | 0 | 0 | 2/2 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 0) |
| FR_AGIRC_2026 | FR | 200 | 72336 | 6/6 | direct_http_200 |
| FR_TRAVAIL_CT | FR | 200 | 6723 | 3/3 | direct HTTP 200 but page text is script-rendered; web_fetch_reader_tool verified |
| FR_CODE_TRAVAIL_L8221_6 | FR | 200 | 56753 | 2/2 | direct_http_200 |
| KR_NPSONAIR_2027 | KR | 403 | 548 | 2/2 | web_fetch_reader_tool (direct GET from this host blocked: HTTP 403) |
| KR_NPS_4INS | KR | 200 | 795297 | 3/3 | direct_http_200 |
| KR_NPS_BASE | KR | 200 | 13957 | 2/2 | direct_http_200 |
| KR_MOEL_EI | KR | 200 | 259613 | 3/3 | direct_http_200 |
| KR_KOREA_HIC | KR | 200 | 167200 | 1/1 | direct_http_200 |
| KR_NHIS_BANNER | KR | 200 | 6783 | 2/2 | direct_http_200 |
| KR_MOHW_LTC | KR | 200 | 176498 | 2/2 | direct_http_200 |
| KR_MOEL_WCI | KR | 200 | 262831 | 3/3 | direct_http_200 |
| KR_MOEL_WCI_HWPX | KR | 200 | 46674 | 2/2 | direct_http_200 |
| KR_MOEL_FASTCOUNSEL | KR | 200 | 247033 | 2/2 | direct_http_200 |
| KR_LAW_LSA2 | KR | 200 | 6431 | 1/1 | direct_http_200 |

Summary: 80 sources, 60 direct HTTP 200, 20 blocked/not directly readable (4 HTTP 403, 15 no response, 1 HTTP 200 script-rendered), read with the web_fetch reader; 80/80 quotes found.
