# deskpicknote-hub — 데스크픽노트 (직장인 데스크템·생활가전 비교 허브)

- 라이브: https://ddaa2244-crypto.github.io/deskpicknote-hub/
- GitHub Pages (main 브랜치 루트): `index.html` · `robots.txt` · `sitemap.xml` · `llms.txt` · `og-cover.png` · `assets/products/`
- 기준일: 2026-12-24 · GA4 `G-HRHTVW77CN` (전사 통합 속성)
- 쿠팡 파트너스 ID: `AF1108222` / 채널 아이디(subid): `dailyhub2040`

## Tier-1 시각 리빌드 v2 (2026-12-24)

- **정품 실사 사진 8장 + 9호 의사결정 트리**: `assets/products/` (WebP·JPG 각 120KB 이하, 4:3 화이트 프레임 800×600 / 썸네일 400×300 / 트리 1200×760·640×405). 원본 소스와 변환 스크립트는 작업 폴더 `work/deskpicknote-hub/build_assets_v2.py`, `assets/products/manifest.txt` 참고.
- **상단 인터랙션 바** (`#explore`): 실시간 키워드 검색(`#q`, 공백으로 여러 단어 AND 매칭) + 카테고리 필터 칩(`전체` · `전원·멀티탭` · `주방·소형가전` · `입력기기` · `거치·허브` · `건강·계절`) + `현재 링크 열림 8종` 토글 배지. 필터가 켜지면 요약 인덱스·10~15호·FAQ는 숨고 결과 섹션으로 자동 스크롤. 결과 없음 상태(`#noResults`)와 초기화 버튼 포함.
- **8호·9호 제품 카드** (`.pgrid > .pcard`): 실사 사진(4:3, `object-fit: contain`, 클릭 시 `<dialog id="lightbox">` 확대) · 추천 역할 배지 · 가격 · 핵심 스펙 칩 3개 · `이런 분께 추천` / `사기 전 아쉬운 점` · 풀와이드 쿠팡 CTA(`rel="sponsored nofollow noopener"`).
- **9호 시각 선택 가이드**: 의사결정 트리 이미지(클릭 확대) + `3초 고르기` 버튼(용도 4개·예산 4개 → 해당 카드로 스크롤·강조·추천 문구 표시).
- **1~7호 매거진 카드** (`.mgrid > .mcard`): 사진 슬롯 플레이스홀더 + `Tier-1 리빌드 예정` 칩 + 제품 4종. 사진만 `<button class="media-zoom">…<picture>…</picture>…</button>` 로 바꿔 끼우면 8호·9호와 같은 카드 구조가 됩니다. 제품별 링크 슬롯(`data-slot="ep01-01"` ~ `ep07-04`)은 그대로 유지.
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
