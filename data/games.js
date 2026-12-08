// ─────────────────────────────────────────────────────────────
//  포트폴리오 내용은 이 파일 하나에서 고친다.
//  새 게임 = GAMES 목록에 { ... } 하나 추가 + games/<id>/ 폴더에 이미지·영상.
//  목록 순서 = 화면 순서 (최신작을 맨 앞에 두는 걸 추천).
//  빈 칸("")이나 빈 목록([])은 화면에서 자동으로 숨겨진다.
// ─────────────────────────────────────────────────────────────

window.PROFILE = {
  name: "이름",                                  // TODO
  role: "Unity 게임 클라이언트 개발자",
  intro: "한두 문장 자기소개를 써주세요. 어떤 게임을 만들고 싶은지, 무엇을 잘하는지.", // TODO
  email: "",                                     // TODO 예: "me@example.com"
  links: [
    { label: "GitHub", url: "https://github.com/Shaun1667" },
    { label: "Notion", url: "" },                // TODO 이력서용 Notion 공개 링크
    { label: "itch.io", url: "https://namuletta.itch.io/" },
    { label: "YouTube", url: "" }
  ],
  skills: [
    { group: "엔진", items: ["Unity 6", "URP", "Input System", "uGUI"] },
    { group: "언어", items: ["C#"] },
    { group: "도구", items: ["Git", "SourceTree"] },
    { group: "설계", items: ["결정론적 시뮬레이션", "데이터 주도 설계", "EditMode 테스트"] }
  ]
};

// 게임 id를 바꿨을 때 예전 주소(#예전id, game.html?id=예전id)도 새 게임으로 열리게
window.GAME_ALIASES = {
  "iron-and-ink": "steam-and-ink",
  "fortress": "tank-shooting",
  "dungeon": "moadungeon",
  "cozy-village": "pogeunvillage",
  "speed-car": "solo-racing"
};

window.GAMES = [
  {
    id: "moadungeon",                    // 예전 주소(dungeon)는 GAME_ALIASES로 연결
    title: "MoaDungeon",
    genre: "턴제 마법 로그라이크",
    status: "지스타 시연 빌드",
    type: "개인",
    period: "2026.05 ~ 11.05",
    team: "1인 개발",
    role: "기획 · 프로그래밍 · 아트 연결",
    engine: "Unity 6 · URP",
    theme: "#8f7cff",
    summary: "속성과 상태가 맞물리는 턴제 마법 로그라이크. 물을 깔고 번개를 쏘듯 지형과 상태를 먼저 만들고 그 위에 마법을 얹으며 던전을 내려간다.",
    tags: ["로그라이크", "턴제", "속성 반응", "테스트"],
    cover: "games/dungeon/cover.jpg",
    preview: "",
    video: "",
    myWork: [
      "격자 기반 턴제 전투 — 한 번 행동 = 한 턴, 마나로 쓰는 속성 마법",
      "속성 · 상태 · 지형 반응 — 젖음 + 번개 = 감전, 얼음 = 빙결 · 둔화 등",
      "마법서와 마법 융합기로 같은 마법을 런마다 다르게 강화 · 변형하는 빌드",
      "구역 5개의 층 구성, 구역 시작층 상점, 붉은 칸으로 공격을 예고하는 보스",
      "명예의 전당, 개발자 디버그 창, 지스타 시연 모드(5층 보스에서 시연 완료)",
      "규칙 코드를 EditMode 테스트 600여 개로 고정"
    ],
    problems: [
      {
        title: "그래픽 방향이 정해지기 전에 규칙부터 만들어야 했다",
        problem: "고각도 2.5D로 갈지 2D 픽셀로 갈지 정해지지 않은 상태에서, 그래픽이 바뀔 때마다 전투 코드를 다시 짜면 개발이 멈춘다.",
        solution: "전투 · 상태 · 지형 · 마나 규칙을 Transform · 카메라 · 물리 없이 격자 위의 순수 로직으로 만들고, 로직은 '(3,4)에 화염 생성' 같은 이벤트만 내보내게 했다. 화면 쪽이 그 이벤트를 3D 이펙트나 스프라이트로 바꾸고, 그림은 ID로만 참조한다.",
        result: "그래픽을 바꿔도 규칙 코드와 테스트는 그대로 쓸 수 있다."
      }
    ],
    shots: ["games/dungeon/1.jpg", "games/dungeon/2.jpg"],
    links: [
      { label: "GitHub", url: "https://github.com/Shaun1667/Project_M" },
      { label: "itch.io", url: "https://namuletta.itch.io/moadungeon" }
    ]
  },

  {
    id: "steam-and-ink",
    title: "철과 묵",
    genre: "조선 스팀펑크 액션 · 보스전",
    status: "지스타 시연 빌드",
    type: "팀",
    period: "2026.09.30 ~ 11.05",
    team: "5인 팀",
    role: "팀장 · 통합 · 플레이어 전투 연출 · 이펙트",
    engine: "Unity 6 · URP · Cinemachine",
    theme: "#e0663f",
    summary: "철과 묵 — 1887년, 시간이 멈춘 한양. 증기통을 멘 무사가 환도와 화승총, 받아치기와 5초 시간 역행으로 폭주한 수신 현무를 잠재우는 3인칭 액션. 약 20분 분량의 시연 빌드.",
    tags: ["액션", "보스전", "팀 프로젝트", "팀장"],
    cover: "games/steam-and-ink/cover.jpg?v=2",
    coverPos: "50% 10%",                // 큰 화면에서 보일 위치 (가로 세로, CSS object-position). 비우면 가운데
    thumbPos: "0% 50%",                 // 아래 작은 썸네일에서 보일 위치. 0% = 왼쪽(로고 쪽)
    preview: "",
    video: "",
    myWork: [
      "팀장 · 통합 브랜치 관리 — 팀원 브랜치를 병합 · 확인한 뒤 main에 반영 (팀에서 커밋이 가장 많음)",
      "플레이어 근접 전투 — 환도 발도 · 납도, 받아치기 입력 · 판정 · 동심원 UI · 칼 패링 동작",
      "받아치기 성공 시 종이 ↔ 먹 화면 반전과 충격파, 낮은 체력 화면, 사망 셰이더, 서리 효과",
      "5초 시간 역행(되감기) 기능",
      "메인 맵 연출 — 근정전 · 조명 · 후처리, 수묵 구름, NavMesh로 보스방까지 길 안내",
      "인트로 시네머신 장면, 발자국 · 패링 사운드 연결",
      "빌드 마무리 — 해상도 · 디버그 입력 정리, 시연 자동 조종 · 녹화 도구"
    ],
    problems: [
      {
        title: "5명이 같은 씬 · 같은 플레이어를 고칠 때 생기는 충돌",
        problem: "여러 사람이 메인 씬과 공용 플레이어 프리팹을 동시에 고치면 병합 충돌이 나고 서로의 작업을 덮어쓰게 된다.",
        solution: "흐름을 '각자 브랜치 → 통합 브랜치에서 병합 · 확인 → main 반영'으로 정하고 통합 브랜치를 관리했다. 공용 플레이어 프리팹은 작업하는 사람의 폴더로 옮겨 고치고 끝나면 되돌리는 방식으로 한 번에 한 사람만 고치게 했다.",
        result: ""
      },
      {
        title: "넓은 메인 맵의 로딩과 프레임",
        problem: "궁궐 · 마을 소품이 많은 메인 맵은 정적 오브젝트와 메시 충돌체가 많아 로딩과 프레임이 무거웠다.",
        solution: "정적 오브젝트를 MeshBaker로 구역별로 합치고 원본은 끄고, 정적 배칭을 켜고, 일부 메시 충돌체를 박스 충돌체로 바꾼 뒤 NavMesh를 다시 구웠다.",
        result: ""
      }
    ],
    shots: [
      "games/steam-and-ink/1.jpg", "games/steam-and-ink/2.jpg", "games/steam-and-ink/3.jpg",
      "games/steam-and-ink/4.jpg", "games/steam-and-ink/5.jpg"
    ],
    links: [
      { label: "itch.io", url: "https://namuletta.itch.io/steamattack" },
      { label: "GitHub", url: "https://github.com/Shaun1667/Project-SteamAttack" }
    ]
  },

  {
    id: "five-rivers",
    title: "다섯 개의 강",
    genre: "1인칭 슈팅 · 서사 체험",
    status: "지스타 시연 빌드",
    type: "팀",
    period: "2026.10.25 ~ 11.05",
    team: "4인 팀",
    role: "아트 · 애니메이션 파트",
    engine: "Unity 6 · URP",
    theme: "#d6b46a",
    summary: "1950년 8월 다부동의 야간 방어전을 신병의 눈으로 겪는 1인칭 슈팅. 어두울 때 움직이고 조명탄이 밝아지면 엄폐 사격하며, 마지막에는 전사자의 이름과 편지를 읽는다. 지스타 관람객용 5~9분 체험 데모.",
    tags: ["FPS", "서사", "팀 프로젝트", "지스타"],
    cover: "games/five-rivers/cover.jpg",
    preview: "",
    video: "",
    myWork: [
      "아트 · 애니메이션 파트 브랜치 담당 — 요청서에 맞춰 회색 상자(그레이박스) 에셋을 실제 에셋으로 교체",
      "캐릭터 모델 교체 — 국군 주인공 · 병사 · 학도병, 북한군 소총수",
      "1인칭 팔 리깅, M1 소총 · 바주카 1인칭 동작(꺼내기 · 장전 · 발사 · 질주 · 보급)과 아군 · 적 3인칭 동작 등 애니메이션 20여 종",
      "무기(M1 · 바주카 · 모신나강 · PPSh-41) · 소품 · T-34-85 전차 모델, 글꼴 · 타이틀 배경 · 편지지 텍스처",
      "VFX 13종 — 총구 섬광, 조명탄, 흙 튐, 바주카 후폭풍 · 로켓 궤적, 전차 사격 · 피격 폭발 · 도탄 · 연기",
      "캐릭터 애니메이터 연결, 큰 FBX 파일을 위한 Git LFS 설정"
    ],
    problems: [
      {
        title: "파트 브랜치에서 넣은 에셋이 병합 때 끊기는 문제",
        problem: "회색 상자 에셋이 main에 있는 상태에서 아트 브랜치가 같은 에셋을 따로 추가하면, 병합할 때 같은 파일이 양쪽에 생기고 .meta의 GUID가 달라져 프리팹 연결이 끊긴다.",
        solution: "에셋을 넣기 전에 main을 파트 브랜치로 먼저 병합해 회색 상자 파일과 .meta를 받고, 같은 이름으로 덮어쓰도록 했다. 파트 브랜치에서는 코드 · 씬 · 프리팹을 고치지 않고, 연결은 main에서만 한다.",
        result: ""
      }
    ],
    shots: [
      "games/five-rivers/1.jpg", "games/five-rivers/2.jpg", "games/five-rivers/3.jpg",
      "games/five-rivers/4.jpg", "games/five-rivers/5.jpg", "games/five-rivers/6.jpg",
      "games/five-rivers/7.jpg", "games/five-rivers/8.jpg", "games/five-rivers/9.jpg",
      "games/five-rivers/10.jpg"
    ],
    links: [
      { label: "itch.io", url: "https://na-min-jea.itch.io/five-rivers-dabudong" },
      { label: "GitHub (팀 저장소)", url: "https://github.com/jinsu-lee-code/fiveriver" }
    ]
  },

  {
    id: "pop",
    title: "POP",
    genre: "3D 횡스크롤 클라이밍 · 아주 어려움",
    status: "시연 빌드",
    type: "개인",
    period: "2026.11.12 ~ 11.23",
    team: "1인 개발",
    role: "기획 · 프로그래밍 · 레벨 디자인 · 아트 · 사운드 파이프라인",
    engine: "Unity 6 · URP · C# · Input System",
    theme: "#a3561a",
    summary: "탐험가 하늘 다람쥐가 뚫어뻥 하나를 쏘고 붙이고 흔들고 떼며 산 정상의 도토리 나무까지 오르는 3D 횡스크롤 클라이밍 게임. 체크포인트가 없고, 놓치거나 벽에 부딪혀 기절하면 몸이 그대로 산 아래로 떨어진다. 9층 지그재그 탑(213 m)을 VARCO 모델 · 사운드로 꾸며 타이틀 · 타이머 · 최고 기록 · 일시정지까지 Windows 빌드로 냈다.",
    tags: ["물리 로프", "레벨 디자인", "자동 등반 봇", "AI 3D 모델", "AI 사운드", "Mixamo"],
    cover: "games/pop/cover.jpg?v=20261124",
    thumbPos: "72% 50%",                // 썸네일에 다람쥐와 도토리 나무가 보이게
    preview: "",
    video: "",
    myWork: [
      "뚫어뻥 — 커서 방향 발사(사거리 7.5 m), 늘어나지 않는 로프 제약, A/D 흔들기, 클릭 해제 · Space 해제 점프, 공중 재부착",
      "실패 규칙 — 매달린 채 벽 · 천장에 닿거나 공중에서 세게 부딪히면 기절해서 추락, 착지해야 풀림",
      "Mountain 맵 — 좌우 벽으로 둘러싼 9층 지그재그 탑, 앵커 28개, 리스폰 없이 떨어지면 아래층 · 시작 분지까지",
      "맵 생성기(에디터 스크립트)와 정답 경로를 실제 물리로 오르는 RouteBot · 낙하 시험 DropTester",
      "VARCO 환경 모델 — 세모 바위는 원래 55° 단면을 지키게 생성, 콜라이더는 그대로 두고 겉모습만 바꾸는 적용기",
      "하늘 다람쥐 Mixamo 리깅 · 대기 · 걷기 · 달리기 · 점프 · 낙하, 상태만 읽는 애니메이션 스크립트",
      "VARCO Sound BGM · 효과음 — 첫 소리만 잘라 쓰는 스크립트, 변형 무작위 재생, 이벤트별 연결",
      "타이틀 · 클리어 타이머 · 최고 기록 · Esc 일시정지, 에디터 순간이동 디버그 창"
    ],
    problems: [
      {
        title: "떨어지면 '처음으로'의 뜻이 순간이동이 아니었다",
        problem: "처음에는 경로 아래에 낙사 구역을 깔아 실패하면 시작점으로 순간이동시켰는데, 원한 것은 몸이 실제로 산 아래로 굴러떨어지는 구조였다.",
        solution: "긴 사선 맵을 좁은 폭의 9층 지그재그 탑으로 다시 짜서 위층이 아래층 위에 걸리게 했다. 앵커 바위 지붕은 55°로 세워 설 수 없게 하고, 설 수 있는 곳은 경로 발판과 시작 분지만 남겼다. 낙사 구역은 벽 바깥 안전망만 남겼다.",
        result: "12곳에서 떨어뜨린 시험 모두 경로 발판이나 시작 분지에 멈췄고 끼이는 곳은 없었다."
      },
      {
        title: "AI 모델로 바꾸면서 판정은 그대로 두기",
        problem: "회색 상자 레벨을 VARCO 모델로 꾸미고 싶었지만, 모델 모양대로 콜라이더를 바꾸면 이미 검증한 경로와 난이도가 달라진다.",
        solution: "조각마다 콜라이더 없는 겉모습 자식만 붙이고 원래 렌더러만 끄는 적용기를 만들었다. 서는 윗면이 상자 윗면과 ±0.05 m 안에 오게 맞추고, 세모 바위는 원래 단면 비율로 생성했다.",
        result: "겉모습을 켜고 끈 Play 결과가 같았고, 붙을 수 있는 면은 밝은 상자 그대로 남겨 한눈에 구별된다."
      },
      {
        title: "생성된 효과음이 0.3초가 아니라 2~8초였다",
        problem: "AI 사운드 생성기에 길이 설정이 없어 짧은 효과음이 길게, 여러 번 반복되어 나왔다.",
        solution: "WAV를 읽어 첫 소리의 시작을 찾고 소리가 잦아들거나 다음 타격이 오면 자르는 스크립트를 만들었다. 기절 반복음은 박자 간격으로 잘라 이음매를 크로스페이드했다.",
        result: "27개를 0.06~0.4초(징글 4~6초)로 줄여 이벤트마다 변형을 무작위로 쓴다."
      }
    ],
    shots: ["games/pop/1.jpg?v=20261124", "games/pop/2.jpg?v=20261124", "games/pop/3.jpg?v=20261124", "games/pop/4.jpg?v=20261124", "games/pop/5.jpg?v=20261124"],
    links: [
      { label: "itch.io", url: "https://namuletta.itch.io/pop" },
      { label: "GitHub", url: "https://github.com/Shaun1667/Pop" }
    ]
  },

  {
    id: "fall",
    title: "Fall",
    genre: "3D 횡스크롤 낙하 플랫포머 · 어려움",
    status: "시연 빌드",
    type: "개인",
    period: "2026.12.04 ~ 12.08",
    team: "1인 개발",
    role: "기획 · 프로그래밍 · 레벨 디자인 · 아트 · 사운드 파이프라인",
    engine: "Unity 6 · URP · C# · Input System",
    theme: "#e0701c",
    summary: "토끼 한 마리가 우산 하나로 구름 위 풍차 마을에서 맨 아래 황금 당근밭까지 내려가는 3D 횡스크롤 플랫포머. 우산을 펴면 둥실 떠서 천천히, 접으면 쏜살같이 떨어진다. 일곱 단계 점프대 · 무너지는 발판 · 시소 · 바퀴 · 상승기류 · 폭포가 있는 여섯 구간을 체크포인트 없이 시간 기록으로 도전한다.",
    tags: ["플랫포머", "레벨 디자인", "물리 · 판정", "애니메이션 IK", "AI 3D 모델", "AI 사운드"],
    cover: "games/fall/cover.jpg?v=20261208",
    thumbPos: "50% 35%",
    preview: "",
    video: "",
    myWork: [
      "토끼 컨트롤러 — Rigidbody 캡슐, 점프 버퍼 · 코요테 타임, 공중에서 Space를 누르는 동안 우산 펴기 · 떼면 접기",
      "발판은 위에서만 단단하게 — 아래 · 옆에서는 뚫고 지나가고 위에서 내려오면 서는 한쪽 발판",
      "기믹 — 일곱 단계 점프대, 무너지는 사암 · 깜빡이는 수정 · 시소 · 회전 바퀴 · 컨베이어, 상승기류 · 폭포, 가시 · 벌집(우산 뒤집힘)",
      "여섯 구간 레벨과 레벨 빌더(에디터 스크립트), 쉬운 판 · 어려운 판을 브랜치로 나눠 관리",
      "회색 상자 판정은 그대로 두고 겉모습만 입히는 레벨 아트 적용기, 흐르는 화살표 · 바람 셰이더",
      "VARCO 3D 토끼 · 우산 · 황금 당근, Mixamo 동작, 툰 셰이더",
      "VARCO Sound BGM · 효과음 · 구간별 환경음, 타이틀 · 타이머 · 최고 기록 · 일시정지, Windows 빌드 · itch 페이지"
    ],
    problems: [
      {
        title: "달릴 때 발이 미끄러졌다",
        problem: "토끼가 달리면 발이 바닥 위에서 미끄러지고 걸음과 이동 속도가 맞지 않았다. 다른 리그에서 만든 동작을 썼고 Foot IK도 꺼져 있었다.",
        solution: "이동 · 착지 상태에 Foot IK를 켜고, 달리기 재생 속도를 '실제 이동 속도 ÷ (동작의 발 속도 × 캐릭터 크기 × 옆모습 각도)'로 계산했다. 애니메이터 속도 값도 발판 기준 상대 속도로 바꿨다.",
        result: "재생 속도만 맞춰 게임 규칙(이동 속도)은 그대로 두고 발 움직임이 자연스러워졌다."
      },
      {
        title: "꼭대기에서 발판을 뚫고 추락",
        problem: "아래에서 뚫고 올라가는 발판은, 점프 꼭대기에서 발이 윗면보다 살짝 덜 올라가면 발판 속에 남아 그대로 아래로 빠졌다.",
        solution: "뚫고 지나가는 동안 발판과의 충돌을 잠시 끄고, 오르기가 끝났는데 발이 윗면 0.35 m 안쪽이면 윗면에 올려 세운 뒤 충돌을 되돌리게 했다.",
        result: "아래 · 옆에서는 자유롭게 통과하고, 위에서는 확실히 서는 발판이 됐다."
      },
      {
        title: "아트를 입혀도 난이도는 그대로",
        problem: "회색 상자로 맞춘 레벨에 모델을 입히면 모양대로 판정이 바뀌어 검증한 경로와 난이도가 달라진다.",
        solution: "콜라이더 없는 겉모습만 실행 시점에 붙이고 원래 상자 렌더러만 끄는 적용기를 만들었다. 점프대는 색 띠와 흐르는 화살표로, 상승기류는 휘어 오르는 바람 셰이더로 표시했다.",
        result: "판정은 그대로 두고 구간마다 배경 · 발판 · 환경음이 다른 여섯 구간이 됐다."
      }
    ],
    shots: ["games/fall/1.jpg?v=20261208", "games/fall/2.jpg?v=20261208", "games/fall/3.jpg?v=20261208", "games/fall/4.jpg?v=20261208", "games/fall/5.jpg?v=20261208", "games/fall/6.jpg?v=20261208", "games/fall/7.jpg?v=20261208", "games/fall/8.jpg?v=20261208", "games/fall/9.jpg?v=20261208"],
    links: [
      { label: "itch.io", url: "https://namuletta.itch.io/fall" },
      { label: "GitHub", url: "https://github.com/Shaun1667/Fall" }
    ]
  },

  {
    id: "pogeunvillage",
    title: "PogeunVillage",
    genre: "힐링 · 생활 시뮬레이션",
    status: "개발 중",
    type: "개인",
    period: "2026.10.19 ~ 11.09",
    team: "1인 개발",
    role: "기획 · 프로그래밍 · 아트 연결",
    engine: "Unity 6 · URP · Input System · uGUI",
    theme: "#f4a7c0",
    summary: "포근 마을 — 작은 둥근 행성 위 마을에서 동물 주민들과 친해지고, 채집 · 낚시 · 곤충 잡기로 모은 것으로 마을을 꾸미는 힐링 생활 게임. Windows 빌드까지 만들었고, 재미 검증과 소리 · 주민 대사 작업이 남아 있다.",
    tags: ["힐링", "생활 시뮬레이션", "둥근 행성 셰이더", "테스트", "AI 3D 모델"],
    cover: "games/pogeunvillage/cover.jpg", preview: "", video: "",
    coverPos: "50% 25%",
    myWork: [
      "기획서 · 수치표 작성 — 교류와 꾸미기 중심의 하루 루프, 게임 시간 하루 20분과 아침 처리 순서",
      "화면에서만 휘는 둥근 행성 — 구면 휨 툰 셰이더(CurvedToon), 카메라를 가리는 물체의 디더링 반투명",
      "주민 — 20명 중 6명으로 시작, 캠핑 방문 주민 이주(최대 12명), 대화 · 선물 · 친밀도 · 부탁, 괴롭히면 떠나기",
      "도구 5종과 땅 칸 — 도끼 벌목, 삽 구멍 · 심기, 물뿌리개로 묘목 성장 · 꽃 번식, 도구 내구도",
      "낚시 · 곤충 — 물고기 8종 입질 타이밍, 곤충 8종 살금살금 잡기, 도감, 수조 · 채집통으로 전시",
      "가구 88종(기본 8 + 주민별 테마 80) 놓기 · 들기 · 제작 · 구매, 꾸밀수록 오르는 마을 평가(★1~5)와 해금",
      "인트로 — 마을 화면이 아이 방 모니터였음이 드러나고, 화면 속으로 빨려 들어가 마을에 떨어지는 연출",
      "세이브 — 자면 자동 저장(임시 파일 바꿔치기 · 백업), 이어하기 / 새로 시작 화면",
      "3D 모델 186종(Varco3D) 적용, 플레이어와 주민 20명 Mixamo 리깅, 재생성 가능한 에디터 메뉴로 맵 · 모델 가져오기",
      "규칙은 엔진과 분리한 순수 C#으로 작성 — EditMode 268개 + 가상 입력으로 씬을 조작하는 PlayMode 206개 테스트"
    ],
    problems: [
      {
        title: "둥근 행성처럼 보이면서 게임 규칙은 단순하게",
        problem: "실제 구 위에 마을을 만들면 이동 · 충돌 · 땅 칸 계산이 모두 복잡해진다. 가구를 놓는 1m 격자도 구면에는 고르게 깔리지 않는다.",
        solution: "월드는 평평하게 두고, 정점 셰이더가 그릴 때만 플레이어를 중심으로 구면으로 휘게 했다. 휨 때문에 화면 위쪽 지붕이 시야 밖으로 판정돼 사라지는 문제는 컬링 시야각을 넓혀 해결했고, 가져온 모델도 전부 같은 셰이더를 쓰게 했다.",
        result: "이동 · 충돌 · 땅 칸은 평면 기준 그대로이고, 화면만 둥글게 보인다."
      },
      {
        title: "저장했다가 이어 해도 다음 날이 똑같아야 했다",
        problem: "마을 상태만 저장하면 이어 한 뒤에 난수 흐름이 달라져, 같은 저장에서 다른 다음 날이 나오고 버그도 재현하기 어렵다.",
        solution: "난수를 상태를 저장할 수 있는 SeededRandom으로 바꾸고, 그날 아침 정해진 오늘의 테마 · 물고기 그림자 · 곤충과 난수 상태를 함께 저장했다.",
        result: "'저장 → 불러와 진행'과 '저장 없이 진행'의 결과가 같은지 비교하는 왕복 테스트로 고정했다."
      },
      {
        title: "손 흔드는 동작에서 손이 큰 머리에 파묻혔다",
        problem: "주민들은 머리가 커서 Mixamo 손 흔들기 동작을 입히면 손이 머리 속으로 들어갔다.",
        solution: "애니메이션이 끝난 뒤 LateUpdate에서 팔 뼈를 코드로 돌리고, 올리는 각도 · 흔드는 폭과 속도는 데이터로 뺐다. 귀가 함께 늘어나는 토끼 주민은 주민 데이터로 제외했다.",
        result: "화면 밖에서 뼈 갱신이 멈춰 팔이 든 채로 남는 버그도 PlayMode 테스트가 잡아내, 손 흔드는 주민만 항상 애니메이션을 갱신하도록 고쳤다."
      },
      {
        title: "AI로 만든 모델 186종을 일정한 규격으로 넣기",
        problem: "모델마다 재질 · 크기를 손으로 맞추면 오래 걸리고, 재질 하나만 빠져도 그 물체는 휘지 않아 둥근 행성 연출이 깨진다.",
        solution: "단위 · 피벗 · 정면 축 · 크기 기준을 규격 문서로 정하고, 여러 번 실행해도 결과가 같은 가져오기 메뉴가 휨 셰이더 재질과 모델 목록을 만들게 했다. 그레이박스의 기본 도형은 충돌용으로 남겼다.",
        result: "충돌과 규칙을 그대로 둔 채 모델만 교체할 수 있었다."
      }
    ],
    shots: [
      "games/pogeunvillage/1.jpg", "games/pogeunvillage/2.jpg", "games/pogeunvillage/3.jpg",
      "games/pogeunvillage/4.jpg", "games/pogeunvillage/5.jpg", "games/pogeunvillage/6.jpg",
      "games/pogeunvillage/7.jpg", "games/pogeunvillage/8.jpg", "games/pogeunvillage/9.jpg",
      "games/pogeunvillage/10.jpg", "games/pogeunvillage/11.jpg"
    ],
    links: [
      { label: "itch.io", url: "https://namuletta.itch.io/pogeunvillage" },
      { label: "GitHub", url: "https://github.com/Shaun1667/PogeunVillage" }
    ]
  },

  {
    id: "moarpg",
    title: "MoaRPG",
    genre: "3D 오픈월드 액션 RPG",
    status: "시연 빌드",
    type: "개인",
    period: "2026.11.23 ~ 12.07",
    team: "1인 개발",
    role: "기획 · 프로그래밍 · 전투 설계 · 아트 · 사운드 파이프라인",
    engine: "Unity 6 · URP · C# · Input System · NavMesh",
    theme: "#d9951e",
    summary: "넓은 들판과 바위산을 달리고 오르고 활공하며 탐험하고, 파티원 넷을 실시간으로 바꿔 가며 스킬 · 궁극기를 이어 붙여 싸우는 툰 셰이딩 오픈월드 액션 RPG. 상자와 적에게서 모은 소원석으로 혜성 소원(가챠)을 돌려 새 동료를 얻는다. 전투 · 성장 · 가챠 규칙은 Unity와 분리한 순수 C# 코어에 두고 EditMode 테스트로 검증했다.",
    tags: ["액션 전투", "파티 교체", "가챠 · 천장", "등반 · 활공", "EditMode 테스트", "AI 3D 모델", "Mixamo"],
    cover: "games/moarpg/cover.jpg?v=20261208",
    thumbPos: "50% 50%",
    preview: "",
    video: "",
    myWork: [
      "이동 — 걷기 · 질주 · 등반 · 활공 · 수영 · 회피가 스태미나 하나를 나눠 쓰는 3인칭 컨트롤러와 카메라",
      "전투 — 일반 콤보 · 강공격 · 낙하 공격 · 스킬(E) · 궁극기(Q), 경직 게이지 → 그로기, 저스트 회피",
      "4인 파티 교체 — 1~4 즉시 교체, 교체 직후 등장 공격, 스킬 뒤 교체하면 캐릭터별 연계 버프",
      "동료 8명 · 무기 5종(한손검 · 대검 · 창 · 활 · 법구), 캐릭터 · 무기 공격력 분리",
      "적 AI — 몽둥이 고블린 · 거리를 벌리는 궁수 · 돌진하는 오우거, NavMesh 길찾기",
      "혜성 소원(가챠) — ★5 0.6% · 90회 천장 · ★4 10회 보장 · 50/50 픽업, 확률 정보 화면",
      "성장 · 저장 — 레벨 · 돌파 · 스킬 레벨 · 무기 재련, 순간이동 지점 · 상자 · 압력판 퍼즐, JSON 저장",
      "VARCO 3D → Blender → Mixamo → Unity Humanoid 캐릭터 파이프라인, 툰 셰이더, VARCO Sound BGM · 효과음"
    ],
    problems: [
      {
        title: "가챠 확률과 천장을 믿을 수 있게",
        problem: "★5 0.6% · 74회부터 확률 상승 · 90회 확정 · 50/50 픽업 보장 같은 규칙은 직접 몇 번 돌려 봐서는 맞는지 알 수 없다.",
        solution: "전투 · 성장 · 가챠 규칙을 Unity와 분리한 순수 C# 코어로 짜고, 난수를 주입받게 해서 EditMode 테스트로 확률 구간 · 천장 · 보장 · 저장 형식을 하나씩 검증했다.",
        result: "규칙 전체에 EditMode 테스트 400개 이상을 두고, 숫자를 바꿀 때마다 한 번에 다시 확인한다."
      },
      {
        title: "AI로 만든 모델을 움직이는 캐릭터로",
        problem: "AI 3D 생성기로 캐릭터를 통째로 뽑으면 몸 · 옷 · 무기가 한 덩어리로 붙어 나와 리깅과 무기 교체가 어렵다.",
        solution: "몸 · 머리 · 옷 · 무기를 따로 생성해 Blender 스크립트로 합치고, Mixamo로 리깅한 뒤 Unity Humanoid 프리팹으로 만들었다. 무기는 손 뼈에 따로 붙였다.",
        result: "같은 과정을 스크립트로 되풀이해 파티 캐릭터와 무기를 같은 방식으로 만들고, 교체하면 모델도 바뀐다."
      },
      {
        title: "교체가 '버튼 하나'로 끝나지 않게",
        problem: "파티 교체가 단순히 캐릭터만 바뀌면 넷을 번갈아 쓸 이유가 없다.",
        solution: "교체 직후 0.8초 안의 공격을 등장 돌진 베기(그로기 적에게 ×1.5)로 만들고, 스킬 뒤 3초 안에 교체하면 캐릭터마다 다른 버프(경직 +30% · 보호막 · 에너지 등)를 넘기게 했다.",
        result: "서포터 스킬 → 딜러 교체 → 그로기 → 궁극기로 이어지는 연계가 전투의 기본 흐름이 됐다."
      }
    ],
    shots: ["games/moarpg/1.jpg?v=20261208", "games/moarpg/2.jpg?v=20261208", "games/moarpg/3.jpg?v=20261208", "games/moarpg/4.jpg?v=20261208", "games/moarpg/5.jpg?v=20261208", "games/moarpg/6.jpg?v=20261208", "games/moarpg/7.jpg?v=20261208"],
    links: [
      { label: "itch.io", url: "https://namuletta.itch.io/moarpg" },
      { label: "GitHub", url: "https://github.com/Shaun1667/MoaRPG" }
    ]
  },

  {
    id: "moa-world",
    title: "MoaWorld",
    genre: "온라인 오픈월드 · 생명체 수집",
    status: "프로토타입",
    type: "개인",
    period: "2026.10.07 ~ 10.12",
    team: "1인 개발",
    role: "기획 · 프로그래밍 · 아트 연결",
    engine: "Unity 6 · URP · Netcode for GameObjects",
    theme: "#6fd36b",
    summary: "귀여운 생명체 '모아'를 발견하고 포획해 함께 싸우는 온라인 오픈월드. 호스트 PC가 방을 열고 최대 20명이 한 월드를 탐험한다.",
    tags: ["온라인", "오픈월드", "수집", "멀티플레이"],
    cover: "games/moa-world/2.jpg",
    preview: "",
    video: "",
    myWork: [
      "기획서 작성 — 핵심 루프(탐험 → 전투 → 포획 → 상점), 포획 권한 · 보상 분배 규칙",
      "호스트 방식 멀티플레이(Netcode for GameObjects) — 같은 네트워크의 방 찾기, 접속 실패 안내",
      "호수 · 숲 · 황무지 · 산 바이옴으로 나뉜 월드 생성",
      "모아 21종 — 블렌더 자동 리깅으로 뼈대 애니메이션, 종마다 공격 이펙트",
      "모아가 스킬 쿨타임마다 자동으로 싸우는 전투, 물 · 불 · 풀 · 노말 속성",
      "모아볼 포획 · 모아 코인 · 상점 · 모아 박스(회복 · 편성) UI, 낮 · 밤 순환",
      "트레이너 캐릭터(남 · 여) 리깅과 던지기 · 소환 애니메이션"
    ],
    problems: [],                        // TODO 겪은 문제와 해결을 1~2개 써주세요
    shots: [
      "games/moa-world/cover.jpg", "games/moa-world/1.jpg", "games/moa-world/3.jpg",
      "games/moa-world/4.jpg", "games/moa-world/5.jpg", "games/moa-world/6.jpg",
      "games/moa-world/7.jpg", "games/moa-world/8.jpg", "games/moa-world/9.jpg"
    ],
    links: [
      { label: "itch.io", url: "https://namuletta.itch.io/moaworld" },
      { label: "GitHub", url: "https://github.com/Shaun1667/MoaWorld" }
    ]
  },

  {
    id: "moa-showdown",                 // 영문 · 숫자 · 하이픈. 주소에 쓰이므로 바꾸지 않기
    title: "MoaShowdown",
    genre: "8인 실시간 오토 배틀러",
    status: "개발 중",                   // "개발 중" | "완성" | "출시" | "중단" 등 자유
    type: "개인",                        // 필터 탭: "개인" | "팀" | "회사" | "학교"
    period: "2026.11.06 ~ 11.09",
    team: "1인 개발",
    role: "기획 · 프로그래밍 전체",
    engine: "Unity 6 · URP · C#",
    theme: "#ffb84d",                    // 이 게임을 고르면 화면 강조색이 이 색으로 바뀜
    summary: "몬스터 팀을 3×2 격자에 배치해 8명이 겨루는 3D 오토 배틀러. 캐러셀과 상점에서 몬스터를 모아 합체하고, 능력 조합과 배치로 마지막 1명이 될 때까지 살아남는다. Windows 시연 빌드까지 완성했고, 재미 검증과 2명 이상 온라인 확인을 진행 중이다.",
    tags: ["오토 배틀러", "온라인", "결정론적 전투", "테스트", "AI 3D 모델", "봇 시뮬레이션"],
    cover: "games/moa-showdown/cover.jpg",
    preview: "",                         // 고를 때 재생되는 짧은 영상, 예: "games/moa-showdown/preview.mp4"
    video: "",                           // 상세 페이지 영상 (YouTube 주소 또는 mp4 경로)
    myWork: [
      "엔진과 분리된 전투 규칙 코드 — 고정 틱 · 정수 계산 · 시드 난수",
      "상점 · 골드 · 합체(Lv1 3마리 → Lv2, Lv2 2마리 → Lv3) · 대기석 배치",
      "8인 로비: 대진 · 공유 몬스터 풀 · 캐러셀 · PvE 라운드 · 봇",
      "몬스터 20종과 능력 — 화상 · 독 · 방어막 · 이웃 강화, 승리 · 패배 · 공격 횟수 · 합체 조건의 영구 강화",
      "온라인: UGS Lobby · Relay 방, 방장이 판 상태를 계산해 나누는 구조, 끊기면 봇이 이어받기 · 방장 넘기기",
      "전투 기록을 시간에 맞춰 재생하는 3D 화면 — 속성 색 투사체 · 맞는 효과, 코드로 만드는 UI",
      "AI 3D 모델(Varco) 24종 제작 · Unity 메뉴로 프리팹과 카드 그림 자동 생성",
      "수치는 데이터 에셋으로 분리, EditMode 테스트로 규칙 고정, 봇 시뮬레이션으로 밸런스 조정"
    ],
    problems: [
      {
        title: "8명이 전투를 각자 계산해도 결과가 같아야 했다",
        problem: "온라인에서 전투 전체를 주고받으면 무겁고, 각자 계산하면 PC마다 결과가 어긋날 수 있다.",
        solution: "전투 규칙을 엔진을 모르는 순수 C# 코드로 분리하고 float 대신 정수, 용도별 시드 난수, 고정 틱만 쓰도록 제한했다. 방장이 판 상태를 나누면 참가자가 같은 전투를 다시 계산해 방장 결과와 비교한다.",
        result: "시뮬레이션 300판의 전투 18,791건을 다시 계산했을 때 결과가 다른 경우 0건. 실제 2명 이상 플레이 확인은 진행 중이다."
      },
      {
        title: "비싼 몬스터가 오히려 손해였다",
        problem: "수치표를 계산해 보니 희귀 이상의 골드당 초당 피해(0.6~0.88)가 일반(약 1.1)보다 낮았다.",
        solution: "강화 후보 3가지를 봇 8명 시뮬레이션으로 비교해 골드당 초당 피해 0.9~1.2로 맞추고, 쉬워진 PvE 팀도 다시 조정했다.",
        result: "우승 보드의 희귀 이상 비중이 63%에서 84%로 올랐고, 8 · 14라운드 PvE 승률은 약 50%를 유지했다. 봇 기준 값이라 사람의 플레이로 다시 검증한다."
      },
      {
        title: "에디터에서는 멀쩡한 경기장이 빌드에서만 보라색으로 깨졌다",
        problem: "코드로 만든 기본 도형의 내장 재질이 URP 빌드에서 깨졌는데, 에디터에서는 드러나지 않았다.",
        solution: "도형 생성을 한 함수로 모으고, 씬이 URP 재질을 직접 참조하게 해 빌드에 셰이더가 포함되도록 했다.",
        result: "새 빌드의 시작 화면에서 경기장이 정상으로 나오는 것을 확인했고, 연결이 빠지면 잡아내는 테스트를 추가했다."
      },
      {
        title: "공유 몬스터 풀에서 마리 수가 새지 않게",
        problem: "8명이 같은 풀에서 사고 · 팔고 · 탈락하면 몬스터가 사라지거나 복제되는 버그가 생기기 쉽다.",
        solution: "풀을 다루는 코드를 한 곳에 모으고 '풀 + 상점 + 보유 = 처음 총량' 규칙을 테스트로 고정했다.",
        result: "상점 · 판매 · 탈락 · 캐러셀을 추가할 때마다 같은 테스트로 바로 확인한다."
      },
      {
        title: "저장 형식이 바뀌어도 옛 데이터를 읽어야 했다",
        problem: "팀 정보 형식은 온라인 계약이라, 필드를 바꾸면 옛 버전 데이터를 못 읽게 된다.",
        solution: "형식에 버전 번호를 두고 읽을 때 한 단계씩 변환하도록 했으며, 옛 JSON 예시를 테스트에 남겨 지우지 않는다.",
        result: "형식을 고쳐도 이전 버전 데이터가 계속 읽힌다."
      }
    ],
    shots: ["games/moa-showdown/1.jpg", "games/moa-showdown/2.jpg", "games/moa-showdown/3.jpg", "games/moa-showdown/4.jpg", "games/moa-showdown/5.jpg"],
    links: [
      { label: "itch.io", url: "https://namuletta.itch.io/moashowdown" },
      { label: "GitHub", url: "https://github.com/Shaun1667/MoaShowdown" }
    ]
  },

  {
    id: "moaknights",
    title: "MoaKnights",
    genre: "3D 타워 디펜스 RPG",
    status: "시연 빌드",
    type: "개인",
    period: "2026.11.09 ~ 11.16",
    team: "1인 개발",
    role: "기획 · 프로그래밍 · 아트 파이프라인",
    engine: "Unity 6 · URP · C# · Blender",
    theme: "#c7852e",
    summary: "격자 맵에 코스트로 능력자를 배치해 길을 따라오는 괴물 '디제스'를 막는 3D 타워 디펜스 RPG. 같은 능력자를 한 번 더 놓으면 유닛이 늘지 않고 그 자리에서 강해지는 '중첩'이 핵심이다. 능력자 21명 · 적 10종 · 스테이지 10개, 뽑기와 로비까지 Windows 시연 빌드로 완성했다.",
    tags: ["타워 디펜스", "결정론적 전투", "테스트", "AI 3D 모델", "리깅 자동화", "툰 셰이더", "봇 시뮬레이션"],
    cover: "games/moaknights/cover.jpg",
    thumbPos: "78% 30%",                // 아래 작은 썸네일에서 캐릭터 얼굴이 보이게
    preview: "",
    video: "",
    myWork: [
      "엔진과 분리된 전투 규칙 코드 — 고정 틱 · 정수 계산 · 용도별 시드 난수 · 스냅샷 하나",
      "배치 · 방향 · 저지 · 중첩(최대 3단계) · SP 스킬 · 퇴각과 재배치 · 힐러",
      "적 특성 6종 — 방어 · 비행 · 원거리 · 치유 · 무거움 · 분열, 보스 군주",
      "스테이지 10개, 편성 창(능력자 · 이번 판 적), 결과 별 · 보상, 뽑기(빛 색 예고 → 카드 뒤집기), 저장",
      "로비 — 고른 능력자가 반신으로 서서 대기 동작, 캐릭터 바꾸기",
      "AI 3D 모델(Varco) 31종 — 능력자는 몸 · 겉옷을 따로 만들어 Blender 스크립트로 합치고 리그 · 대기 동작까지 자동화",
      "툰 셰이더(URP) — 2단 음영 + 화면에서 굵기가 일정한 외곽선",
      "수치는 데이터 에셋 한 곳, 화면 글은 텍스트 표 한 곳, 씬 · 에셋은 몇 번 돌려도 같은 결과를 내는 Setup 메뉴. EditMode 테스트 205개"
    ],
    problems: [
      {
        title: "Varco 자동 리그는 '몸'에만 붙고, 게임 모델은 '몸 + 겉옷'이었다",
        problem: "능력자 모델은 몸과 겉옷을 따로 생성해 합친 것이라, Varco가 몸 모델에 붙여 준 뼈대와 대기 동작을 그대로 쓸 수 없었다. 모델을 다시 합치면 예전에 손으로 맞춘 결과와 달라진다.",
        solution: "Blender 스크립트가 커밋된 게임 모델을 그대로 불러오고, 뼈대의 쉬는 자세 몸을 원본 몸에 맞춘 뒤(바닥 · 키 + 네 방향 중 가장 가까운 것), 원본 몸 → 게임 모델 변환은 회전을 고정하고 크기 · 위치만 ICP로 구했다. 몸에서 가장 가까운 면의 뼈 가중치를 게임 모델로 옮겨 동작과 함께 내보낸다.",
        result: "21명 모두 뼈대 오차 키의 0.2% 이하, 포인트 0으로 로비 대기 동작 완성. 전투 모델은 그대로다."
      },
      {
        title: "Unity 안에서 돌리던 난이도 시험이 에디터 연결을 끊었다",
        problem: "스테이지 10개 × 편성 여러 개를 자동 배치 봇으로 돌리는 시험이 에디터 명령 시간을 넘겨 연결이 끊기고 반복 측정이 어려웠다.",
        solution: "규칙 코드가 엔진을 모른다는 점을 이용해, 데이터 에셋(YAML)을 Python으로 읽어 C# 데이터로 만들고 규칙 소스와 봇만 Unity에 들어 있는 Mono로 컴파일해 돌리는 시뮬레이터를 만들었다.",
        result: "스테이지 10개 × 편성 5개를 1초 안에 측정. 처음 등장 표가 너무 쉽다는 것을 찾아 새 적 7종을 넣어 다시 맞췄다 (1~5는 3성, 6~10은 4 · 5성 편성 기준)."
      },
      {
        title: "툰 외곽선이 얇은 칼 · 방패를 뚫고 검은 삼각형으로 보였다",
        problem: "뒷면을 법선 쪽으로 미는 외곽선 방식은 칼날처럼 얇은 곳에서 뒷면이 앞면을 뚫고 나왔고, 머리카락이 얼굴에 드리운 자기 그림자는 2단 음영에서 얼룩이 됐다.",
        solution: "외곽선 꼭짓점을 카메라 반대쪽으로 조금 밀고, 모델은 그림자를 드리우기만 하고 받지 않게 했다. 값은 화면 표현 에셋 한 곳에 두고 Setup이 52개 재질에 넣는다.",
        result: "로비 · 전투 화면에서 검은 조각과 얼굴 얼룩이 사라졌다."
      },
      {
        title: "로비에서 크게 보니 저해상도 모델이 깨져 보였다",
        problem: "3 · 4성 전투 모델은 화면에서 작게 보이도록 삼각형 3천 · 8천 개로 줄였는데, 로비 반신 구도에서는 각진 면과 줄이며 생긴 머리카락 조각이 드러났다.",
        solution: "로비용만 같은 원본에서 1만5천 개로 다시 합쳐 뼈대를 붙이도록 파이프라인에 표를 두었다. 같은 원본 · 같은 설정이라 텍스처는 전투 모델 것을 그대로 쓴다.",
        result: "16명 로비 모델이 매끈해졌고 전투 성능 부담은 그대로다."
      }
    ],
    shots: ["games/moaknights/1.jpg", "games/moaknights/2.jpg", "games/moaknights/3.jpg", "games/moaknights/4.jpg", "games/moaknights/5.jpg", "games/moaknights/6.jpg"],
    links: [
      { label: "itch.io", url: "https://namuletta.itch.io/moaknights" },
      { label: "GitHub", url: "https://github.com/Shaun1667/MoaKnights" }
    ]
  },

  {
    id: "tank-shooting",
    title: "TankShooting",
    genre: "턴제 포격 · 탱크 대전",
    status: "프로토타입",
    type: "개인",
    period: "2026.10.15 ~ 10.16",
    team: "1인 개발",
    role: "기획 · 프로그래밍",
    engine: "Unity 6 · URP",
    theme: "#e0a84a",
    summary: "탱크가 번갈아 각도와 힘을 정해 포탄을 쏘는 턴제 포격 대전. 포탄이 떨어진 자리의 지형이 부서진다.",
    tags: ["턴제", "물리", "AI 상대"],
    cover: "games/tank-shooting/cover.jpg", preview: "", video: "",
    coverPos: "50% 72%",
    myWork: [
      "포탄이 떨어지면 지형이 깎이는 파괴 지형",
      "탱크 4종(캐논 · 미사일 · 드릴러 · 바머)과 무기 3종 — 분열 · 연쇄 폭발 등 특수 동작 조합",
      "컴퓨터 상대 — 난이도 쉬움 · 보통 · 어려움",
      "지형 · 탱크 · 카메라를 실행 중에 코드로 생성"
    ],
    problems: [
      {
        title: "컴퓨터 상대가 어디를 쏴야 할지 계산하기",
        problem: "바람 · 지형 · 무기마다 궤적이 달라서 공식 하나로는 맞히는 각도와 힘을 구하기 어렵다.",
        solution: "실제 포탄과 같은 물리로 여러 각도 · 힘을 미리 시뮬레이션하고, 목표에 가장 가깝게 떨어지는 샷을 고르게 했다. 자기 자신이 폭발 범위에 들어가는 샷은 피한다.",
        result: ""
      }
    ],
    shots: ["games/tank-shooting/1.jpg", "games/tank-shooting/2.jpg", "games/tank-shooting/3.jpg"],
    links: [
      { label: "itch.io", url: "https://namuletta.itch.io/tankshooter" }
    ]                            // GitHub 저장소가 비공개라 링크 없음
  },

  {
    id: "last-striker",
    title: "LastStriker",
    genre: "레일 슈터 · 건 슈팅",
    status: "완성",
    type: "개인",
    period: "2026.09.30 ~ 10.04",
    team: "1인 개발",
    role: "기획 · 프로그래밍",
    engine: "Unity 6 · URP",
    theme: "#ff5d73",
    summary: "정해진 경로를 따라 자동으로 나아가며, 조준과 방패로 몰려오는 적을 처치하는 레일 슈터. 마지막에 부위 파괴 보스가 나온다.",
    tags: ["슈팅", "보스전", "완성작"],
    cover: "games/last-striker/cover.jpg", preview: "", video: "",
    coverPos: "50% 30%",
    myWork: [
      "레일 카메라 · 자동 이동, 조준 · 사격 · 방패 · 수류탄",
      "적 13종 — 저격수 · 돌격 · 자폭 드론 · 방패병 · 수리병 · 지휘관 등, 머리 · 약점 판정",
      "부위별 체력과 판정을 가진 보스 — 팔 공격 · 부하 소환",
      "웨이브 · 스테이지 진행, 점수, 타이틀 · 일시정지 · 이어하기 · 엔딩 · 결과 화면"
    ],
    problems: [],                        // TODO
    shots: ["games/last-striker/1.jpg", "games/last-striker/2.jpg", "games/last-striker/3.jpg"],
    links: [
      { label: "itch.io", url: "https://namuletta.itch.io/laststriker" },
      { label: "GitHub", url: "https://github.com/Shaun1667/LastStriker" }
    ]
  },

  {
    id: "pirate-king",
    title: "PirateKing",
    genre: "해상 디펜스 · 대포 슈팅",
    status: "개발 초기",
    type: "개인",
    period: "2026.09.21 ~ 10.02",
    team: "1인 개발",
    role: "기획 · 프로그래밍",
    engine: "Unity 6 · URP",
    theme: "#3fb6e8",
    summary: "내 배의 대포로 바다에서 몰려오는 폭탄 배 · 상어 · 해적선 · 유령선을 클릭해 맞히는 5라운드 해상 디펜스. 게임 제목은 '내 꿈은 해적왕'.",
    tags: ["바다", "대포", "웨이브"],
    cover: "games/pirate-king/cover.jpg", preview: "", video: "",
    myWork: [
      "클릭한 바다 · 적 위치에 정확히 떨어지는 포탄 궤적 계산 — 수평 속도는 고정, 먼 거리는 최대 비행 시간으로 제한",
      "적 종류별 움직임(다가오기 · 좌우 순찰 · 멈춰서 공격)과 스폰 영역, 해적선 · 유령선의 역사격",
      "5라운드 웨이브 진행과 점수 — 격침하면 가점, 적에게 닿거나 포탄에 맞으면 감점, 결과 화면",
      "타이틀 · 일시정지 · 대포 재장전 게이지 UI, 물보라 · 폭발 이펙트와 효과음"
    ],
    problems: [],
    shots: ["games/pirate-king/1.jpg", "games/pirate-king/2.jpg", "games/pirate-king/3.jpg"],
    links: [
      { label: "itch.io", url: "https://namuletta.itch.io/pirateking" },
      { label: "GitHub", url: "https://github.com/Shaun1667/PirateKing" }
    ]
  },

  {
    id: "solo-racing",                  // 예전 주소(speed-car)는 GAME_ALIASES로 연결
    title: "SoloRacing",
    genre: "무한 주행 · 아케이드",
    status: "프로토타입",
    type: "개인",
    period: "2026.09.16 ~ 09.19",
    team: "1인 개발",
    role: "기획 · 프로그래밍",
    engine: "Unity 6 · URP",
    theme: "#ffd23f",
    summary: "끝없이 이어지는 도로에서 점점 빨라지는 차를 몰며 다른 차들을 피하는 아케이드 주행 게임.",
    tags: ["레이싱", "무한 맵"],
    cover: "games/solo-racing/cover.jpg", preview: "", video: "",
    coverPos: "50% 85%",
    myWork: [
      "도로 조각을 이어 붙여 끝없이 이어지는 도로",
      "시간이 지날수록 빨라지는 차, 차선 이동",
      "도로 조각마다 다니는 교통 차량 생성 · 속도 조절, 충돌 처리"
    ],
    problems: [
      {
        title: "맵 크기 제한 없이 계속 달리게 하기",
        problem: "긴 도로를 통째로 만들어 두면 맵이 무거워지고 언젠가 끝이 난다.",
        solution: "도로를 조각(프리팹)으로 나누고, 조각 시작 지점의 트리거를 지날 때마다 다음 조각을 앞쪽 끝에 이어 붙였다. 조각이 여러 개면 무작위로 고른다.",
        result: "필요한 만큼만 도로를 만들면서 끝없이 달릴 수 있다."
      }
    ],
    shots: ["games/solo-racing/1.jpg", "games/solo-racing/2.jpg", "games/solo-racing/3.jpg"],
    links: [
      { label: "itch.io", url: "https://namuletta.itch.io/soloracing" },
      { label: "GitHub", url: "https://github.com/Shaun1667/SoloRacing" }
    ]
  }
];
