/* ============================================================================
   HONDON COLLECTION — 作品 데이터
   ----------------------------------------------------------------------------
   · 작품 추가: HONDON_FILMS 배열에 객체 하나를 더하면 카드·상영관·내비게이션이
     자동으로 따라갑니다. spine 번호(001, 002 …)는 표시 순서대로 쓰세요.
   · 유튜브 상영 링크 연결: status 를 "preparing" → "available" 로 바꾸고
     youtube 에 영상 ID("6by2e8zBpa4") 또는 임베드 주소
     (https://www.youtube.com/embed/VIDEO_ID) 를 넣으면 상영관 모달에서 바로 재생됩니다.
   · 《흡혈귀단》처럼 여러 부작인 작품은 parts 배열의 각 부에 youtube 를 넣으면
     그 부부터 즉시 재생되고, 빈 문자열("")이면 "준비 중"으로 표시됩니다.
     일부 부작만 공개된 작품은 status: "partial" 로 두면 카드에
     "Part I Screening" 처럼 공개된 편을 기준으로 상영 상태가 표시됩니다.
   ========================================================================== */

window.HONDON_FILMS = [
  /* ──────────────────────────────────────────────────────────────────────
     SPINE #001 — 달세계 여행 (1902)
     ────────────────────────────────────────────────────────────────────── */
  {
    id: "moon-1902",
    spine: "001",
    titleKo: "달세계 여행",
    titleOrig: "Le Voyage dans la Lune",
    titleEn: "A Trip to the Moon",
    year: "1902",
    director: "조르주 멜리에스",
    directorEn: "Georges Méliès",
    runtime: "12분 46초",
    status: "available",            // "available" | "partial" | "preparing"
    youtube: "https://www.youtube.com/embed/6by2e8zBpa4",
    youtubeWatch: "https://youtu.be/6by2e8zBpa4",
    cover: "assets/moon-1902.jpg",
    coverAlt: "우주선이 달의 얼굴에 꽂힌 《달세계 여행》의 한 장면",
    still: "assets/moon-1902-b.jpg",
    stillAlt: "달 표면에 내려앉은 포탄 모양의 우주선",
    printNote: "1902 Original Print",
    lede: "조르주 멜리에스의 1902년 무성 영화. 국제 천문학회의 학자들이 포탄형 우주선을 타고 달에 도착해 셀레노이트를 만나고 지구로 귀환한다.",
    synopsis: "국제 천문학회의 학자들이 대포로 발사한 포탄형 우주선을 타고 달에 도착한다. 달 표면과 지하 동굴에서 곤봉을 든 셀레노이트와 마주친 뒤 간신히 지구로 돌아온다. 조르주 멜리에스가 트릭 촬영과 수작업 세트로 완성한 1902년 오리지널 흑백 무성 프린트.",
    specs: [
      { label: "프린트", value: "1902년 오리지널 흑백 무성 프린트" },
      { label: "해설", value: "조르주 멜리에스 직접 해설 94큐" },
      { label: "스코어", value: "미국 의회도서관 78rpm PD 스코어 12곡" }
    ]
  },

  /* ──────────────────────────────────────────────────────────────────────
     SPINE #002 — 흡혈귀단 (1915) · 프랑스 10부작 무성 시리얼
     각 부의 youtube 에 임베드 주소를 넣으면 상영관에서 그 편이 열립니다.
     ────────────────────────────────────────────────────────────────────── */
  {
    id: "les-vampires-1915",
    spine: "002",
    titleKo: "흡혈귀단",
    titleOrig: "Les Vampires",
    titleEn: "The Vampires",
    year: "1915",
    director: "루이 푀이야드",
    directorEn: "Louis Feuillade",
    runtime: "10부작 무성 시리얼",
    status: "available",              // 1부~10부 전편 공개
    youtube: "",
    youtubeWatch: "",
    cover: "assets/les-vampires-1915.jpg",
    coverAlt: "긴 소파에 기대 누워 카메라를 바라보는 검은 전신 타이츠 차림의 이르마 베프(무시도라) — 《흡혈귀단》의 상징적인 흑백 스틸컷",
    still: "",
    stillAlt: "",
    printNote: "",
    lede: "루이 푀이야드의 프랑스 10부작 무성 시리얼 (1915–1916). 파리의 범죄 결사 '흡혈귀단'과 기자 필리프 게랑의 대결.",
    synopsis: "파리를 무대로 활동하는 범죄 결사 '흡혈귀단'과 이를 추적하는 기자 필리프 게랑. 가면과 밀실, 암호문과 독약이 이어지는 열 개의 에피소드마다 변장한 여인 이르마 베프가 등장한다. 루이 푀이야드 연출의 10부작 무성 시리얼.",
    specs: [
      { label: "판본", value: "프랑스 10부작 무성 시리얼 (1915–1916)" },
      { label: "감독", value: "루이 푀이야드 (Louis Feuillade)" },
      { label: "상영", value: "1부~10부 전편 상영" }
    ],
    parts: [
      { no: 1,  ord: "I",    titleOrig: "La Tête coupée",         titleKo: "잘린 머리",         youtube: "RUfUdcmSR8I" },
      { no: 2,  ord: "II",   titleOrig: "La Bague qui tue",       titleKo: "죽음을 부르는 반지", youtube: "OjT4hvjrRvE" },
      { no: 3,  ord: "III",  titleOrig: "Le Cryptogramme rouge",  titleKo: "붉은 암호문",       youtube: "vUeJm8D32CE" },
      { no: 4,  ord: "IV",   titleOrig: "Le Spectre",             titleKo: "유령",              youtube: "_6G3V-mXogs" },
      { no: 5,  ord: "V",    titleOrig: "L'Évasion du mort",      titleKo: "죽은 자의 탈출",    youtube: "MuPYcyYgiV8" },
      { no: 6,  ord: "VI",   titleOrig: "Les Yeux qui fascinent", titleKo: "최면의 눈",         youtube: "4pAF-pVO-dE" },
      { no: 7,  ord: "VII",  titleOrig: "Satanas",                titleKo: "사타나스",           youtube: "0UGd4Uh6V0g" },
      { no: 8,  ord: "VIII", titleOrig: "Le Maître de la foudre", titleKo: "천둥의 지배자",     youtube: "e10JXIDGCVo" },
      { no: 9,  ord: "IX",   titleOrig: "L'Homme des poisons",    titleKo: "독살자",            youtube: "xO4o7FhqOK8" },
      { no: 10, ord: "X",    titleOrig: "Les Noces sanglantes",   titleKo: "피의 결혼식",        youtube: "FDIuIvZZKYg" }
    ]
  },

  /* ──────────────────────────────────────────────────────────────────────
     SPINE #003 — 국가의 탄생 (1915)
     ────────────────────────────────────────────────────────────────────── */
  {
    id: "birth-of-a-nation-1915",
    spine: "003",
    titleKo: "국가의 탄생",
    titleOrig: "The Birth of a Nation",
    titleEn: "The Birth of a Nation",
    year: "1915",
    director: "D. W. 그리피스",
    directorEn: "D. W. Griffith",
    runtime: "3시간 12분",
    status: "available",
    youtube: "hJ69YLFp_tU",
    youtubeWatch: "https://youtu.be/hJ69YLFp_tU",
    cover: "assets/birth-1915.jpg",
    coverAlt: "말을 몰며 달리는 기마대의 무리 — 《국가의 탄생》의 한 장면",
    still: "assets/birth-1915-b.jpg",
    stillAlt: "《국가의 탄생》 도입부의 'A Plea for the Art of the Motion Picture' 자막 카드",
    printNote: "720p Silent Print",
    lede: "D. W. 그리피스의 1915년 장편. 남북전쟁 전후의 두 가문과 미국 재건기를 그린다.",
    synopsis: "남북전쟁 전후의 두 가문과 미국 재건기를 다룬 D. W. 그리피스의 장편. 클로즈업과 교차편집 등 영화 문법을 정립한 작품이자, 인종주의적 서사로 비판받아 온 영화다. 720p 무성 원본에 한국어 자막 295큐와 퍼블릭 도메인 스코어 56곡을 얹었다.",
    specs: [
      { label: "프린트", value: "720p 무성 원본" },
      { label: "자막", value: "크라이테리언급 윤문 295큐 한글 자막" },
      { label: "스코어", value: "LOC 78rpm & Musopen PD 56곡, 8막 스코어" }
    ]
  }
];

/* ──────────────────────────────────────────────────────────────────────────
   IN THE VAULT — 복원 중인 14편 (지정 순서 유지)
   ────────────────────────────────────────────────────────────────────────── */
window.HONDON_VAULT = [
  { no: "01", year: "1916", titleKo: "인톨러런스",           titleOrig: "Intolerance",                director: "D. W. 그리피스" },
  { no: "02", year: "1919", titleKo: "꺾인 꽃",              titleOrig: "Broken Blossoms",            director: "D. W. 그리피스" },
  { no: "03", year: "1919", titleKo: "진심 어린 수지",       titleOrig: "True Heart Susie",           director: "D. W. 그리피스" },
  { no: "04", year: "1920", titleKo: "칼리가리 박사의 밀실", titleOrig: "The Cabinet of Dr. Caligari", director: "로베르트 비네" },
  { no: "05", year: "1921", titleKo: "유령 마차",            titleOrig: "The Phantom Carriage",       director: "빅토르 셰스트룀" },
  { no: "06", year: "1921", titleKo: "키드",                 titleOrig: "The Kid",                    director: "찰리 채플린" },
  { no: "07", year: "1922", titleKo: "노스페라투",           titleOrig: "Nosferatu",                  director: "F. W. 무르나우" },
  { no: "08", year: "1922", titleKo: "도박사 마부제 박사",   titleOrig: "Dr. Mabuse, der Spieler",    director: "프리츠 랑" },
  { no: "09", year: "1922", titleKo: "북극의 나누크",        titleOrig: "Nanook of the North",        director: "로버트 플레허티" },
  { no: "10", year: "1922", titleKo: "어리석은 아내들",      titleOrig: "Foolish Wives",              director: "에리히 폰 슈트로하임" },
  { no: "11", year: "1923", titleKo: "우리의 환대",          titleOrig: "Our Hospitality",            director: "버스터 키튼" },
  { no: "12", year: "1923", titleKo: "파리의 여인",          titleOrig: "A Woman of Paris",           director: "찰리 채플린" },
  { no: "13", year: "1924", titleKo: "탐욕",                 titleOrig: "Greed",                      director: "에리히 폰 슈트로하임" },
  { no: "14", year: "1924", titleKo: "마지막 웃음",          titleOrig: "The Last Laugh",             director: "F. W. 무르나우" }
];
