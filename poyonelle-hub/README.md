# poyonelle-hub — Poyonelle Studio 공식 허브

- 라이브: https://ddaa2244-crypto.github.io/poyonelle-hub/
- GitHub Pages(`ddaa2244-crypto/ddaa2244-crypto.github.io` main 브랜치 루트) `poyonelle-hub/` 폴더
- 구성: `index.html` · `robots.txt` · `sitemap.xml` · `llms.txt` · `assets/` (캐릭터 컷 7 · 캐릭터 시트 7 · 로고 · YouTube 배너 · OG 커버 · v3 굿즈 아트워크 52 · 스토어 카드 42장은 2026-12-25 #42123으로 노출 숨김, 파일은 보존)
- 공식 SNS: Instagram https://www.instagram.com/poyonellestudio/ · TikTok https://www.tiktok.com/@poyonellestudio (2026-12-25 개설 · 게시물 0)
- v3 굿즈 아트워크: 52종 (1차 16종: 슬로건 7 · 상황 컷 6 · 스티커·패턴 3 + Wave 2 12종: 시즌 2 · 페어 2 · 직군·취향 4 · 미니·머그 4 + Wave 3 12종: 반려동물·집사 2 · 헬스·러닝·다이어트 2 · 카페·디저트·야식 3 · 시험·공부·카공 2 · 여행·캠핑·휴가 3 + Wave 4 12종: 조용한 위로 — 감정·위로 2 · 책·독서 2 · 직군 2 · 관계·애정 3 · 생각·계절·회복 3) — 2026-12-26 공개 · Wave 4 2026-12-27 추가, `#goods` 섹션 (카테고리 필터 + 라이트박스)
- 기준일: 2027-01-02 · GA4 `G-HRHTVW77CN` (전사 통합 속성)
- v3 스토어 공개 6종(A01~A03 · B01~B03): Threadless · Redbubble · Payhip · Gumroad · BOOTH 5개 스토어 30개 링크를 `#goods` 해당 카드에 연결 (2026-12-27)
- YouTube Tiny Moments EP.01 「밤 11시, 포비리의 다이어트 1일차... (11 PM Snack Trap)」 공개 (2026-12-27) — https://www.youtube.com/shorts/DHYezo5epps
- YouTube Tiny Moments EP.02 「알람 7시, 베도니의 '딱 5분만' (5 More Minutes)」 공개 (2026-12-28) — https://www.youtube.com/shorts/L3UGjxiCNlE
- YouTube Tiny Moments EP.03 「택배 기다리는 티코리 (Out for Delivery)」 공개 (2026-12-29) — https://www.youtube.com/shorts/FsOGWhIaaGY
- YouTube Tiny Moments EP.04 「목욕 싫어하는 투비리 (No Bath for Tubiri)」 공개 (2026-12-30) — https://www.youtube.com/shorts/3bQCGT07rzU
- YouTube Tiny Moments EP.05 「한 입만, 누벨 (Just One Bite, Nuvel)」 공개 (2026-12-31) — https://www.youtube.com/shorts/Xc6cQcwzG24
- YouTube Tiny Moments EP.06 「불멍 한 번, 블리노 (Just One Flame, Blino)」 공개 (2027-01-02) — https://www.youtube.com/shorts/y1OALzwcKZs

## 자산 출처

- v3 굿즈 아트워크 1차 16종: `work/poyonelle-v3-qa/0-poyonelle-bestseller-pod-redesign-v3/designs/{A_slogans,B_scenes,C_stickers}/*.jpg` (1200×1200, 눈 검수 PASS) → 800×800 WebP 최적화 (`assets/v3/a01…c03`, 장당 38~72KB · `D_mockups` 제외)
- v3 굿즈 아트워크 Wave 2 12종: `memory/clones/0e4a8c3b-hyeongug27/pickle/2026-12-26-0602/received/0-0-poyonelle-v3w2-designs-part{1..6}.zip` → `_src_assets/v3w2/designs/` (2000×2000 RGB, W12 수정본 포함) → `build_v3w2_assets.py` → 800×800 WebP 품질 82 (`assets/v3/w01…w12`, 장당 29~55KB)
- v3 굿즈 아트워크 Wave 3 12종: `memory/clones/0e4a8c3b-hyeongug27/pickle/2026-12-26-0637/received/0-0-poyonelle-v3w3-designs-part{1..6}.zip` → `_src_assets/v3w3/designs/` (2000×2000 RGB, 눈 검수 12/12 ALL PASS) → `build_v3w3_assets.py` → 800×800 WebP 품질 82 (`assets/v3/w3-01…w3-12`, 장당 43~68KB)
- v3 굿즈 아트워크 Wave 4 12종: `memory/clones/3b106baa-buha25/pickle/2026-12-26-2000/received/0-0-poyonelle-v3-wave4-12-designs.zip` → `_src_assets/v3w4/poyonelle-v3-wave4-12-designs/01-originals-rgba/` (3000×3000 투명 RGBA · 127/127 PASS) → `build_v3w4_assets.py` → `--paper-2 #FFF5EA` 크림 배경 합성 → 800×800 불투명 WebP 품질 82 (`assets/v3/w4-01…w4-12`, 장당 19~29KB)
- 스토어 카드 42장: `memory/clones/0e4a8c3b-hyeongug27/pickle/2026-12-25-0427/received/0-0-poyonelle-7ip-store-assets-v2.zip` (v2 팩 42 PNG, 눈 검수 PASS) → WebP 최적화 (`assets/cards/…`, 현재 DOM 미사용)
- 캐릭터 시그니처·마스터 시트: `ai-command-center/v2/` (관제실 미니앱 `12ff0a72`와 동일 파일)
- 브랜드 엠블럼·YouTube 배너: `work/poyonelle-yt-brand/`

## 이름 규칙

- 확정 7종만 사용: 누벨 Nuvel ヌベル · 블리노 Blino ブリノ · 투비리 Tubiri トゥビリ · 베도니 Bedoni ベドニ · 티코리 Tikori ティコリ · 포비리 Pobiri ポビリ · 로조니 Rozoni ロゾニ
- 구 캐릭터명·옛 영문 표기 0건 (배포 전 스캔 스크립트 `scan_qa.py` 참고)

## 배포 방법

`site/` 폴더 내용을 GitHub Pages 저장소의 `poyonelle-hub/`로 복사해 커밋·푸시한다 (다른 폴더는 건드리지 않음).
