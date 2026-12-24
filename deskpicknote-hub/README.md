# deskpicknote-hub — 데스크픽노트 (직장인 데스크템·생활가전 비교 허브)

- 라이브: https://ddaa2244-crypto.github.io/deskpicknote-hub/
- GitHub Pages (main 브랜치 루트): `index.html` · `robots.txt` · `sitemap.xml` · `llms.txt` · `og-cover.png`
- 기준일: 2026-12-24 · GA4 `G-HRHTVW77CN` (전사 통합 속성)
- 쿠팡 파트너스 ID: `AF1108222` / 채널 아이디(subid): `dailyhub2040`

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

## 1~7호 링크 슬롯 교체 방법 (준비된 자리)

`index.html` 의 1~7호 카드에는 제품마다 자리표시자가 있다:

```html
<span class="pending link-slot" data-slot="ep01-01">링크 업데이트 예정</span>
```

쿠팡 파트너스에서 그 제품의 간편 링크를 발급받으면 그 `<span>` 한 줄만 아래처럼 바꾼다:

```html
<a class="buy" href="https://link.coupang.com/a/XXXXXXXX" target="_blank" rel="sponsored nofollow noopener">쿠팡에서 보기 ↗</a>
```

- 슬롯 번호: `ep01-01..04` = 1호 미니 가습기(오아·샤오미·신일·벤타), `ep02` = 2호 키보드(MX Keys S·K580·K380s·CKM104W), `ep03` = 3호 모니터암(NB F80·루나랩·카페마운트 PMA2·어고트론 LX), `ep04` = 4호 멀티허브(유그린·앤커·벨킨·아트뮤), `ep05` = 5호 라이트바(헤일로 2·프로·E1132·미지아 1S), `ep06` = 6호 미니 히터(유니맥스·듀플렉스·오아·한일), `ep07` = 7호 팜레스트(모락 모쿠·엑스팜 월넛·타이탄 실리콘·켄싱턴).
- 링크를 채운 호는 요약 표의 "링크 업데이트 예정" 문구와 카드 하단 `epnote` 도 함께 바꾼다.
- JSON-LD(`CollectionPage`)의 `dateModified` 와 `llms.txt` 의 "Last updated" 도 갱신한다.
