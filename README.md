# HONDON COLLECTION

**Silent Cinema Archive — Restored Silent Cinema · Éditions**
https://hondoncollection.github.io

1902–1924년 퍼블릭 도메인 무성영화를 오리지널 프린트 그대로 복원하고, 미국 의회도서관 78rpm · Musopen PD 스코어와 한국어 자막으로 다시 상영하는 아카이브. 혼돈(HONDON)이 운영합니다.

## 디자인

- 순수 흑백 모노크롬 다크 UI — 배경 `#0D0D0D` · 카드 `#181818` · 플레이어 `#000000` · 텍스트 `#FFFFFF` / `rgba(255,255,255,0.6)` · 보더 `rgba(255,255,255,0.08)`
- 강조색 없음. 호버 프레임은 `0 0 0 2px #FFFFFF`, 모든 모서리 `border-radius: 0`
- 타이포: Cormorant Garamond / Noto Serif KR (제목) · Pretendard / Inter (UI·본문)
- Criterion Channel 구조: 풀블리드 스틸컷 히어로(좌측 하단 작품명·1줄 팩트·▶ 상영하기) → 16:9 스틸컷 카드 그리드(모바일 가로 스크롤) → In the Vault 인덱스 → About → Screening Room 모달

## 구성

```
index.html            단일 페이지 (Hero · Collection · In the Vault · About · Footer · Screening Room modal)
css/style.css         전체 스타일 (모노크롬 다크 · standalone safe-area 대응)
js/films.js           ★ 작품 데이터 (HONDON_FILMS · HONDON_VAULT)
js/app.js             카드/볼트 렌더링, 스크롤 리빌, 상영관 모달, 서비스 워커 등록
manifest.webmanifest  PWA 매니페스트 (name · standalone · 아이콘 192/512)
sw.js                 서비스 워커 — 정적 셸만 network-first 캐시 (외부 요청 미간섭)
assets/moon-1902.jpg  Spine #001 대표 스틸컷 (1902 오리지널 프린트에서 추출 · 히어로 배경 겸용)
assets/moon-1902-b.jpg
assets/les-vampires-1915.jpg   Spine #002 대표 스틸컷 (무시도라 · 이르마 베프 · 1915 퍼블릭 도메인 스틸, 16:9)
assets/birth-1915.jpg Spine #003 대표 스틸컷
assets/birth-1915-b.jpg
assets/og-cover.jpg · favicon.svg
assets/icon-192.png · icon-512.png · apple-touch-icon.png   PWA 앱 아이콘 (흑백 H 모노그램)
```

## PWA (홈 화면 앱)

- iOS Safari 공유 → **홈 화면에 추가** / Android Chrome **앱 설치**로 standalone 앱처럼 실행됩니다.
- 아이콘은 `#0D0D0D` 풀블리드 위 화이트 Cormorant Garamond 세리프 `H` 모노그램(라운드 코너는 OS가 처리).
- `sw.js`는 `index.html` · `css/style.css` · `js/app.js` · `js/films.js` · `assets/*` 정적 셸만 캐시하며,
  같은 출처 GET 요청에만 network-first(오프라인 시 캐시 fallback)로 동작합니다. YouTube 임베드 · Google Fonts · jsDelivr 등 외부 요청은 건드리지 않습니다.
- 셸 파일을 바꾸면 `sw.js`의 `CACHE_NAME` 버전(`hondon-shell-v2`)을 올려 주세요.

## 작품 추가 / 유튜브 링크 연결

모든 콘텐츠는 `js/films.js`에서 관리합니다. HTML을 고칠 필요가 없습니다.

- **새 작품 추가** — `HONDON_FILMS` 배열에 객체를 하나 더하고 `spine` 번호를 이어 붙입니다.
- **유튜브 상영 링크 연결** — 해당 작품의 `status`를 `"preparing"` → `"available"`로 바꾸고
  `youtube`에 영상 ID(`6by2e8zBpa4`) 또는 임베드 주소(`https://www.youtube.com/embed/VIDEO_ID`)를 넣으면 상영관 모달에서 바로 재생됩니다.
  (`youtubeWatch`는 히어로/카드의 "YouTube ↗" 링크용.)
- **《흡혈귀단》 10부작** — `parts` 배열의 각 부 `youtube` 필드에 영상 ID 또는 주소를 넣으면 그 편이 활성화되어
  상영관의 10부작 목록에서 바로 재생됩니다. 빈 문자열이면 "준비 중"으로 남습니다.
  현재 1부~10부 전편이 연결되어 `status: "available"`이며, 카드에는 `Now Screening` 배지가 표시되고
  카드를 열면 1부부터 바로 재생됩니다. 상영관의 10부작 목록에서 원하는 편을 골라 재생할 수 있습니다.
- **In the Vault** — `HONDON_VAULT` 배열에 한 줄씩 추가합니다.

### 예시 — 새 작품 상영 개시

```js
{
  id: "film-id",
  // …
  status: "available",
  youtube: "hJ69YLFp_tU",
  youtubeWatch: "https://youtu.be/hJ69YLFp_tU"
}
```

## 배포

`main` 브랜치에 push하면 GitHub Pages(user site: `hondoncollection/hondoncollection.github.io`)가
루트에서 그대로 서빙합니다. 빌드 단계 없음 · 정적 파일만 사용 · `.nojekyll` 포함.

## 출처 · 라이선스

- 영상: 1902–1924년 오리지널 무성 프린트 (Wikimedia Commons / Archive.org 퍼블릭 도메인)
- 음악: Library of Congress National Jukebox 78rpm · Musopen (퍼블릭 도메인 · CC0)
- 스틸컷: 각 작품의 오리지널 프린트에서 단일 프레임 추출
- 《흡혈귀단》 포스터 스틸컷: Wikimedia Commons — `Musidora in Les Vampires.jpg` (퍼블릭 도메인, 무시도라 · 이르마 베프)
- 서체: Cormorant Garamond · Noto Serif KR · Inter (Google Fonts) · Pretendard (오픈소스)
