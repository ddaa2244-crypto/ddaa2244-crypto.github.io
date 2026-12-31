# deskpicknote-hub — 데스크픽노트 (직장인 데스크템·생활가전 비교 허브)

- 라이브: https://ddaa2244-crypto.github.io/deskpicknote-hub/
- GitHub Pages (main 브랜치 루트): `index.html` · `robots.txt` · `sitemap.xml` · `llms.txt` · `og-cover.png` · `assets/products/` · `assets/ep/`
- 기준일: 2026-12-24 · GA4 `G-HRHTVW77CN` (전사 통합 속성)
- 쿠팡 파트너스 ID: `AF1108222` / 채널 아이디(subid): `dailyhub2040`

## Tier-1 시각 리빌드 v2 (2026-12-24)

- **정품 실사 사진 8장 (+구 트리 이미지 보관)**: `assets/products/` (WebP·JPG 각 120KB 이하, 4:3 화이트 프레임 800×600 / 썸네일 400×300). 2026-12-26 Tier-1 리디자인으로 무지개 박스형 의사결정 트리 이미지(`ep09-decision-tree-*`)는 화면에서 내려 더 이상 참조하지 않습니다(파일은 보관). 원본 소스와 변환 스크립트는 작업 폴더 `work/deskpicknote-hub/build_assets_v2.py`, `assets/products/manifest.txt` 참고.
- **상단 인터랙션 바** (`#explore`): 실시간 키워드 검색(`#q`, 공백으로 여러 단어 AND 매칭) + 카테고리 필터 칩(`전체` · `전원·멀티탭` · `주방·소형가전` · `입력기기` · `거치·허브` · `건강·계절`) + `현재 링크 열림 8종` 토글 배지. 필터가 켜지면 요약 인덱스·10~15호·FAQ는 숨고 결과 섹션으로 자동 스크롤. 결과 없음 상태(`#noResults`)와 초기화 버튼 포함.
- **8호·9호 제품 카드** (`.pgrid > .pcard`): 실사 사진(4:3, `object-fit: contain`, 클릭 시 `<dialog id="lightbox">` 확대) · 추천 역할 배지 · 가격 · 핵심 스펙 칩 3개 · `이런 분께 추천` / `사기 전 아쉬운 점` · 풀와이드 쿠팡 CTA(`rel="sponsored nofollow noopener"`).
- **9호 선택 가이드 (Tier-1 에디토리얼 3단계, 2026-12-26 리디자인)**: `#ep09-tree` `.dg` — 01 어디에서 쓸 건가요? → 02 물 온도를 맞춰야 하나요? → 03 예산은 어느 정도인가요? 번호형 질문 + 1px 보더 미니멀 선택 버튼(활성 시 `--blue` 보더) + 즉시 추천 요약 라인(제품명·가격·역할·이유·사기 전 확인) + 해당 카드(`#ep09-01`~`#ep09-04`) 점프·카드 강조(`.is-picked`). 예산이 다르면 대안 제품 안내. JS 작동 시 인터랙티브, JS 없으면 `조건별 추천 전체 보기`(8행)만 펼쳐져 전체 확인 가능. 구 `3초 고르기`(`#quickpick`, 이모지 버튼)·트리 이미지 라이트박스는 제거.
- **1~7호 매거진 카드** (`.mgrid > .mcard`): **정품 실사 사진 스트립(1200×450, `assets/ep/ep01`~`ep07`, WebP·JPG 1200w/640w, `loading="lazy"`, `object-fit:cover`) + 제품 4종**. 2026-12-26에 빈 사진 플레이스홀더(사진 슬롯 문구·리빌드 예정 칩·순차 업데이트 안내)를 전부 제거하고 1~7호 각 4종의 정품 실사 사진(img1~img4)을 16:6 가로 스트립으로 합쳐 교체했습니다(생성 스크립트 `work/deskpicknote-hub/build_ep_photos.py`, `ep_photo_manifest_2026-12-26.csv`). 제품별 링크 슬롯(`data-slot="ep01-01"` ~ `ep07-04`)과 쿠팡 링크 30종은 그대로 유지. 8·9호 스트립 `assets/ep/ep08-multitap`, `ep09-mini-kettle`도 같은 폴더에 있습니다(8·9호 카드는 4:3 제품 사진을 직접 사용).
- **SEO/GEO 유지**: title·description·keywords·canonical·OG/Twitter, JSON-LD 3종(WebSite·CollectionPage ItemList 9·FAQPage 6문항), GA4, `robots.txt`·`sitemap.xml`·`llms.txt`, 공정위 대가성 고지 상·하단 2회 유지.

## 8호·9호 발급 링크 (2026-12-24)

| 슬롯 | 제품 | 쿠팡 파트너스 링크 | 유형 |
|---|---|---|---|
| ep08-01 | 써지오 개별 멀티탭 6구 DH-1668-MT | https://link.coupang.com/a/jKc1HHm9a8 | 상품 페이지 |
| ep08-02 | 파워존 자동소화 웨이브 6구 W9ME615WT | https://link.coupang.com/a/jKc3EUESZg | 상품 페이지 |
| ep08-03 | 동양 메인스위치 보호커버 8구 DYM-G8C-SC | https://link.coupang.com/a/jKc5vfSIyy | 상품 페이지 |
| ep08-04 | 필립스 서지 프로텍트 8구 SPN7080WA/61 | https://link.coupang.com/a/jKc7i7O9S0 | 상품 페이지 |
| ep09-01 | 보랄 듀얼 스텐 멀티포트 BR-W330GF | https://link.coupang.com/a/jKdfTovZlY | 모델명 검색 결과 |
| ep09-02 | 테팔 이지 미니 전기 포트 KI141DK0 | https://link.coupang.com/a/jKdh8Vi3J6 | 모델명 검색 결과 |
| ep09-03 | 드롱기 세타 KBS2000 | https://link.coupang.com/a/jKdkJwNHc4 | 모델명 검색 결과 |
| ep09-04 | 드롱기 에클레티카 KBY2010.W | https://link.coupang.com/a/jKdlpSiCpo | 모델명 검색 결과 |

- 8종 모두 `curl -sI` 로 `HTTP/2 302` · `lptag=AF1108222` · `subid=dailyhub2040` 확인함.
- 9호는 쿠팡에서 이 브라우저가 차단되어 상품 ID 대신 모델명 검색 URL 로 간편 링크를 만들었다(같은 계정·같은 추적 파라미터).
- v2 리빌드에서도 8개 링크 URL은 100% 그대로 유지.

## 2026-12-25 쿠팡 파트너스 링크 추가 발급 (1~5호 15종 + 9호 2종)

- 발급 경로: 파트너스 **링크 생성 → 간편 링크 만들기** (채널 아이디 `dailyhub2040`, 계정 `AF1108222`). "상품 링크 → 상품 검색" API는 이 브라우저에서 HTTP 403 차단이 지속돼 사용하지 않았고, 공개 가격추적 사이트(badakga·lowchart 등)에서 모델명이 일치하는 쿠팡 상품의 pageKey·itemId·vendorItemId를 확인해 만든 직결 상품 URL로 발급했습니다. 전 링크 curl `HTTP/2 302` + `lptag=AF1108222` + `subid=dailyhub2040` 확인.

| 슬롯 | 제품 | 쿠팡 파트너스 링크 |
|---|---|---|
| ep01-01 | 오아 듀얼미스트 OA-HM048 | https://link.coupang.com/a/jKq0rEQoAm |
| ep01-02 | 샤오미 스마트 가습기 2 MJJSQ05DY | https://link.coupang.com/a/jKq248NSnI |
| ep01-03 | 신일 가열식 가습기 SUH-R3000FR | https://link.coupang.com/a/jKq5gySUN2 |
| ep01-04 | 벤타 에어워셔 LW15 | https://link.coupang.com/a/jKq7f6vwFo |
| ep02-01 | 로지텍 MX Keys S | https://link.coupang.com/a/jKq9gckXh6 |
| ep02-02 | 로지텍 K580 | https://link.coupang.com/a/jKrbmxo2O4 |
| ep02-03 | 로지텍 K380s | https://link.coupang.com/a/jKrc00ONKS |
| ep03-01 | 노스바유 NB F80 | https://link.coupang.com/a/jKrfkzrZts |
| ep03-02 | 루나랩 스탠다드 모니터암 싱글(화이트) | https://link.coupang.com/a/jKrhovUUO4 |
| ep03-04 | 어고트론 모니터암 LX 싱글 | https://link.coupang.com/a/jKrjARwGmy |
| ep04-01 | 유그린 Uno 6in1 | https://link.coupang.com/a/jKrlyirapM |
| ep04-02 | 앤커 USB-C 7in1 A83D2 | https://link.coupang.com/a/jKrob6ROns |
| ep04-03 | 벨킨 connect 7in1 AVC009fq | https://link.coupang.com/a/jKrp9MXGiy |
| ep04-04 | 아트뮤 USB C타입 10in1 MH420 | https://link.coupang.com/a/jKqUJ9dhu0 |
| ep05-01 | 벤큐 스크린바 헤일로 2 | https://link.coupang.com/a/jKrsfl3yQC |
| ep09-03 | 드롱기 세타 KBS2000 (검색 링크 → 직결 교체) | https://link.coupang.com/a/jKqYgfz6Ky |
| ep09-01 | 보랄 BR-W330GF (검색 링크 → 직결 교체) | https://link.coupang.com/a/jKqaThtYHc |

- **쿠팡 미매칭(6종, 링크 없음 표기)**: ep09-02 테팔 KI141DK0 · ep09-04 드롱기 에클레티카 KBY2010.W · ep02-04 COX CKM104W · ep03-03 카멜마운트 PMA2 · ep06-03 오아 라운드 OHT-018WH · ep07-04 켄싱턴 듀오 젤 The Loop. 다나와·에누리 등 공개 가격 비교처에서 쿠팡 판매처가 확인되지 않거나 일치하는 쿠팡 상품을 확인하지 못해 검색 링크를 두지 않고 "쿠팡 미매칭"으로 표기했습니다.
- **링크 업데이트 예정(9종)**: ep05-02 벤큐 스크린바 프로 · ep05-03 엘레센스 E1132 · ep05-04 샤오미 미지아 1S · ep06-01 유니맥스 UH-09W · ep06-02 듀플렉스 DP-AK15FH · ep06-04 한일 HEF-101MINI · ep07-01 모락 모쿠 · ep07-02 제닉스 엑스팜 월넛 · ep07-03 제닉스 타이탄 실리콘. 상품 ID는 확보됐고 링크 발급만 남았습니다. → **2026-12-26 전량 발급 완료(아래 절).**
- 이 시점 쿠팡 링크 열림: **21종** (8호 4 + 9호 2 + 1~5호 15).

## 2026-12-26 남은 9종 쿠팡 파트너스 링크 발급 완료 (5호 3종·6호 3종·7호 3종)

- 발급 경로: 파트너스 **간편 링크 만들기** (채널 아이디 `dailyhub2040`, 계정 `AF1108222`). 발급 전 바닥가(badakga.com, 2026-12-25 갱신)에서 상품 pageKey·itemId·vendorItemId를 다시 확인해, 벤더가 바뀐 상품은 최신 ID로 발급했습니다.
- 9종 전량 `curl -sI` → `HTTP/2 302` + `lptag=AF1108222` + `subid=dailyhub2040` + `pageValue`/`itemId`/`vendorItemId` 일치 확인. 품절·단종 표시 없음.

| 슬롯 | 제품 | 쿠팡 파트너스 링크 | pageKey / itemId / vendorItemId |
|---|---|---|---|
| ep05-02 | 벤큐 스크린바 프로 | https://link.coupang.com/a/jL14iQ4ds4 | 8680409872 / 25198979883 / 92195600349 |
| ep05-03 | 엘레센스 2in1 모니터 라이트바 E1132 | https://link.coupang.com/a/jL161F11Jk | 7722892239 / 20731610461 / 87802223022 |
| ep05-04 | 샤오미 미지아 모니터 라이트바 1S | https://link.coupang.com/a/jL18ZKvl2i | 9637206781 / 28792579322 / 91510448441 |
| ep06-01 | 유니맥스 미니 온풍 히터 UH-09W | https://link.coupang.com/a/jL2a4eI6ma | 2348051748 / 4071976602 / 96283177535 |
| ep06-02 | 듀플렉스 DP-AK15FH | https://link.coupang.com/a/jL2dctDwyq | 8463371794 / 24485679403 / 91499016893 |
| ep06-04 | 한일전기 PTC 미니 온풍기 HEF-101MINI | https://link.coupang.com/a/jL2fjwfrsi | 8366829430 / 24174617167 / 96282570306 |
| ep07-01 | 모락 모쿠 (키보드 손목 받침대, 1개 9,900원) | https://link.coupang.com/a/jL2hqPqG4G | 6257025448 / 12717605652 / 79984318967 |
| ep07-02 | 제닉스 엑스팜 호두나무 월넛 풀키 | https://link.coupang.com/a/jL2jw2VBYq | 7828313960 / 21283630674 / 88343648659 |
| ep07-03 | 제닉스 타이탄 실리콘 팜레스트 (풀키) | https://link.coupang.com/a/jL2lqp0Hsq | 8578845535 / 24863805874 / 91870822210 |

- 이 시점 쿠팡 링크 열림: **30종** (8호 4 + 9호 2 + 1~4호 14 + 5호 4 + 6호 3 + 7호 3). 쿠팡 미매칭 6종은 그대로.

## 1~7호 링크 슬롯 교체 방법 (준비된 자리)

`index.html` 의 1~7호 카드에는 제품마다 자리표시자가 있다:

```html
<span class="pending link-slot" data-slot="ep01-01">링크 업데이트 예정</span>
```

쿠팡 파트너스에서 그 제품의 간편 링크를 발급받으면 그 `<span>` 한 줄만 아래처럼 바꾼다:

```html
<a class="buy" href="https://link.coupang.com/a/XXXXXXXX" target="_blank" rel="sponsored nofollow noopener">쿠팡에서 보기 <span class="arrow" aria-hidden="true">↗</span></a>
```

(`.mlist .buy` 전용 소형 스타일이 CSS에 들어 있어 카드 안에서 작게 표시됩니다.)

- 슬롯 번호: `ep01-01..04` = 1호 미니 가습기(오아·샤오미·신일·벤타), `ep02` = 2호 키보드(MX Keys S·K580·K380s·CKM104W), `ep03` = 3호 모니터암(NB F80·루나랩·카멜마운트 PMA2·어고트론 LX), `ep04` = 4호 멀티허브(유그린·앤커·벨킨·아트뮤), `ep05` = 5호 라이트바(헤일로 2·프로·E1132·미지아 1S), `ep06` = 6호 미니 히터(유니맥스·듀플렉스·오아·한일), `ep07` = 7호 팜레스트(모락 모쿠·엑스팜 월넛·타이탄 실리콘·켄싱턴).
- 사진을 붙일 때는 `assets/products/ep08-01-seojio-{400,800}.{webp,jpg}` 규격(400×300·800×600 WebP/JPG, 120KB 이하, 4:3 화이트 프레임)으로 만들고, `.mcard-media` 플레이스홀더를 8호·9호 `.media-zoom` 버튼 구조로 교체한다.
- 링크를 채운 호는 요약 인덱스 카드의 `idx-status soon` → `idx-status live` 문구, `.sec-kicker`, `llms.txt`, JSON-LD `dateModified` 도 함께 갱신한다.
- 사진 출처: 8호는 쿠팡 상품 대표 이미지 CDN(640×640ex), 9호는 현대Hmall 상품 이미지(보랄·테팔)와 드롱기 코리아 공식(세타·에클레티카). 저작권은 각 제조사·판매처에 있으며 이 페이지·블로그 게재 용도로만 사용한다.

## QA (로컬)

- `work/deskpicknote-hub/qa_v2.py` · `qa_v2_report.json` · 스크린샷 `work/deskpicknote-hub/shots/*-v2.png` (`pc-hero-v2.png`, `pc-ep08-v2.png`, `pc-ep09-v2.png`, `mobile-ep08-v2.png` 등)

## 2026-12-31 `#ep08`·`#ep09` 발행 글 기준 재구축 (쿠팡 링크 8종 신규 연결 → 32종)

- 발단: 2026-12-30 15:40 점검에서 기존 `#ep08`·`#ep09` 카드 4종이 **현재 라이브 네이버 글(12/24·12/25)의 비교 4종과 다름(구팩 상품)** 이 확인됨. 2026-12-30~31 쿠팡 파트너스 간편 링크 만들기로 실제 8종 링크를 발급(`work/coupang-links-issued-2026-12-30.json` 슬롯 5~12)한 뒤 이 페이지를 재구축했다.
- **8호 (발행 글 2026-12-24 · logNo 224519957164)**: ① 필립스 6구 서지보호 맥스 CHP6760WA → `https://link.coupang.com/a/jT7fNZAVaf` (29,480원 · 12-30) ② 국산 일체형 6구 멀티탭 3m → `https://link.coupang.com/a/jUMHdTCSce` (17,020원 · 12-31 · 원 후보 현대일렉트릭 HMP-63은 판매자 요청 링크 생성 제한 → 대체 상품) ③ 에너자이저 6구 메인·개별스위치 4m → `https://link.coupang.com/a/jT7k7RbEUC` (36,050원 · 12-30 · 4m 블랙 옵션) ④ 아이정 8구 알루미늄 스퀘어 1.5m → `https://link.coupang.com/a/jT7KB6migm` (40,640원 · 다나와 12-29 · 배송비 3,000원 별도)
- **9호 (발행 글 2026-12-25 · logNo 224519960657)**: ① 온휴 OHA-08STK → `https://link.coupang.com/a/jT7mXTiwtE` (18,920원) ② 쿠쿠 CK-D080SS → `https://link.coupang.com/a/jT7oDzIbeL` (25,000원) ③ 테팔 세이프티 KO2611KR → `https://link.coupang.com/a/jT7qkffrfE` (31,900원) ④ 보아르 모노 VHEP-003WH → `https://link.coupang.com/a/jT7r0HUT7I` (44,800원) — 가격 2026-12-30 확인.
- 8종 모두 `HTTP 302` · `lptag=AF1108222` · `subid=dailyhub2040` · `pageType=PRODUCT` 확인. 기존 8호·9호 구 링크 6종(`jKc1…`~`jKqY…`)은 화면에서 제거.
- **사진**: 8·9호 실제 제품 실사 사진은 아직 확보 전이라, 발행 네이버 글의 비교표 이미지 원본(966×543)을 섹션 배너로 넣고(`assets/ep/ep08-cardnews-966.png` · `ep09-cardnews-966.png`, 클릭 시 라이트박스 확대) 제품 카드는 사진 없는 `.pcard` + `.pcard-badges` 배지 행으로 구성했다. 구 제품 사진(`assets/products/ep08-*`·`ep09-*`)과 1~9호 스트립 중 `ep08-multitap`·`ep09-mini-kettle`은 화면에서 내리고 파일만 보관한다.
- 함께 갱신: hero lede·hero-picks(8종) · 요약 인덱스 2장 · `.live-badge`/`#resultCount`/JS 기본 문구 `30종 → 32종` · FAQ 6문항(HTML+JSON-LD) · ItemList 8·9 · `dateModified 2026-12-31` · meta/OG/Twitter description · footer · `llms.txt` · `sitemap.xml` lastmod.
- 9호 선택 가이드(`#ep09-tree`) 문항·추천 매핑·조건별 추천 8행도 새 4종 기준으로 교체(01 자리 → 02 보온 → 03 예산).
- 쿠팡 미매칭 4종: 2호 COX CKM104W · 3호 카멜마운트 PMA2 · 6호 오아 라운드 OHT-018WH · 7호 켄싱턴 듀오 젤.
- 백업: `work/deskpicknote-hub/backup/index.pre-20261231-ep0809.html` · `llms.pre-20261231.txt` · `README.pre-20261231.md` · `sitemap.pre-20261231.xml`
- 미반영(대기): `#ep10`~`#ep15` 6편(24종) — 12/26~12/31 발행 글. 확보 링크는 10종뿐이고 16종은 미발급 + 제품 실사 사진 없음 → 링크 발급·사진 확보 후 재구축.
