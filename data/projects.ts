// 런치패드에 올라가는 작품들. 글은 모두 네 언어(ko·en·ja·zh)로 씁니다.
// 새 작품을 추가하거나 글을 고칠 때는 이 파일만 바꾸면 메인 페이지와 상세 페이지가 함께 바뀝니다.
import type { L } from "@/lib/i18n";

export type ProjectStatus = "live" | "dev";
export type RoadmapState = "done" | "doing" | "next";

export type Shot = {
  /** public/ 아래 경로 */
  src: string;
  alt: L;
  width: number;
  height: number;
  /** 있으면 소리 없는 반복 영상으로 재생하고, src는 첫 장면(포스터)으로 씁니다 */
  video?: string;
};

export type FragmentName = "diamond-linescore" | "diamond-standings" | "diamond-modules";

export type Feature = {
  title: L;
  body: L;
  /** 스크린샷이 있으면 사진, 없으면 fragment 이름으로 HTML 조각을 그립니다 */
  shot?: Shot;
  fragment?: FragmentName;
};

/** 시리즈 작품(예: 삼국지 3부작) 안의 한 편. 상세 페이지에서 계단식으로 고릅니다 */
export type Series = {
  id: string;
  /** 계단 위 큰 숫자 (I, II, III) */
  numeral: string;
  name: L;
  latin: string;
  /** 한 줄 정체성 */
  tagline: L;
  summary: L;
  statusLabel: L;
  /** 나는 누구인가, 시간은 어떻게 흐르나, 화면은 무엇인가 */
  facts: { role: L; time: L; stage: L };
  features: { title: L; body: L; shot: Shot }[];
};

export type Project = {
  id: string;
  name: L;
  /** 짧은 영어 이름 */
  latin: string;
  status: ProjectStatus;
  statusLabel: L;
  kind: L;
  /** 메인 전시 카드용 아주 짧은 설명 */
  tagline: L;
  /** 상세 히어로 한 줄 */
  oneLine: L;
  summary: L;
  url?: string;
  /** 공개 전 작품에서 메인의 흐린 Visit Live 버튼까지 아예 빼고 싶을 때 */
  hideVisit?: boolean;
  started: L;
  /** 각 작품이 가진 고유 색: 상세 페이지와 들어갈 때 애니메이션의 바탕 */
  color: { field: string; ink: string; accent: string; soft: string };
  device: "phone" | "laptop";
  screen: Shot | { fragment: FragmentName };
  features: Feature[];
  devNote: { tools: string; idea: L; period: L };
  roadmap: { version: string; label: L; state: RoadmapState }[];
  /** 앱 비공개 테스트 같은 덧붙는 상태. 있으면 상세 페이지에 "Closed beta"와 /testers 링크가 나와요 */
  beta?: L;
  /** 있으면 상세 페이지의 기능 판 대신 '계단식 시리즈 고르기'를 보여 줍니다 */
  series?: Series[];
};

const phone = (src: string, alt: L): Shot => ({ src, alt, width: 780, height: 1688 });
const wide = (src: string, alt: L): Shot => ({ src, alt, width: 1600, height: 1000 });

// 다이아몬드는 아직 만들 가능성이 낮아서 늘 맨 아래에 둡니다 (아래 projects 정렬 참고).
const list: Project[] = [
  // ───────────────────────── 여행 기록장 ─────────────────────────
  {
    id: "travel-log",
    name: { ko: "여행 기록장", en: "Travel Log", ja: "旅の記録帳", zh: "旅行记录本" },
    latin: "Travel Log",
    status: "live",
    statusLabel: { ko: "운영 중", en: "Live", ja: "公開中", zh: "已上线" },
    kind: { ko: "지도 여행 일기", en: "Map travel journal", ja: "地図の旅日記", zh: "地图旅行日记" },
    tagline: {
      ko: "칠할수록 짙어지는 여행 지도",
      en: "A map that deepens as you travel",
      ja: "塗るほど濃くなる旅の地図",
      zh: "越走越浓的旅行地图",
    },
    oneLine: {
      ko: "다녀올수록 지도가 짙어지는 여행 일기",
      en: "A travel journal where the map darkens with every trip",
      ja: "訪れるほど地図が濃くなる旅日記",
      zh: "去得越多，地图颜色越深的旅行日记",
    },
    summary: {
      ko: "긴 글 대신 지도를 칠해요. 시·군·구 256곳과 세계 지도 위에 다녀온 곳을 남기면 횟수만큼 색이 짙어지고, 같은 기록이 연표와 여행 결산으로도 정리돼요. 폰과 PC에서 같은 계정으로 이어서 씁니다.",
      en: "Paint a map instead of writing long entries. Mark places across Korea's 256 cities, counties and districts or anywhere in the world, and each visit deepens the colour. The same records become a timeline and a summary of your travel life, synced between phone and PC on the same account.",
      ja: "長い文章の代わりに地図を塗ります。韓国の市・郡・区256か所や世界地図に訪れた場所を残すと、回数に応じて色が濃くなり、同じ記録が年表と旅の決算にもまとまります。スマホとPCで同じアカウントのまま使えます。",
      zh: "不写长篇游记，而是给地图上色。在韩国256个市郡区和世界地图上记下去过的地方，次数越多颜色越深，同一份记录还会整理成时间线和旅行总结。手机和电脑用同一个账号同步。",
    },
    url: "https://travel-log-1ze.pages.dev/",
    started: { ko: "2026년 8월", en: "August 2026", ja: "2026年8月", zh: "2026年8月" },
    color: { field: "#e9ece6", ink: "#1f2a22", accent: "#56755d", soft: "#dde3db" },
    device: "laptop",
    screen: {
      src: "/shots/travel/desktop.webp",
      alt: {
        ko: "여행 기록장 데스크톱 화면. 다녀온 시·군·구가 세이지색으로 칠해진 국내 지도",
        en: "Travel Log on desktop: a map of Korea with visited districts painted sage green",
        ja: "旅の記録帳のデスクトップ画面。訪れた市・郡・区がセージ色に塗られた韓国地図",
        zh: "旅行记录本桌面版：去过的市郡区被涂成鼠尾草绿的韩国地图",
      },
      width: 1600,
      height: 1000,
    },
    features: [
      {
        title: { ko: "다녀올수록 짙어지는 지도", en: "A map that deepens", ja: "訪れるほど濃くなる地図", zh: "越去越浓的地图" },
        body: {
          ko: "기록한 시·군·구가 횟수에 따라 열 단계로 짙어져요. 계획은 빗금, 가고 싶은 곳은 점선으로 표시돼요.",
          en: "Each district darkens in ten steps as you return. Plans show as hatching, wish-list places as a dotted outline.",
          ja: "記録した市・郡・区が回数に応じて10段階で濃くなります。計画は斜線、行きたい場所は点線で表示されます。",
          zh: "记录过的市郡区按次数分十级加深。计划用斜线表示，想去的地方用虚线表示。",
        },
        shot: phone("/shots/travel/map.webp", {
          ko: "국내 지도 화면", en: "The Korea map view", ja: "韓国地図の画面", zh: "韩国地图页面",
        }),
      },
      {
        title: { ko: "누르면 그곳의 기록", en: "Tap a place, see its trips", ja: "押せばその場所の記録", zh: "点一下，看那里的记录" },
        body: {
          ko: "강릉을 누르면 강릉 테두리가 또렷해지고, 다녀온 날들이 아래에서 올라와요. 그 자리에서 새 기록도 더해요.",
          en: "Tap Gangneung and its outline stands out while every trip there slides up from the bottom. Add a new one right there.",
          ja: "江陵を押すと江陵の輪郭がはっきりし、訪れた日々が下から現れます。その場で新しい記録も追加できます。",
          zh: "点一下江陵，它的边界会变得清晰，去过的日子从底部滑出，也可以当场添加新记录。",
        },
        shot: phone("/shots/travel/region.webp", {
          ko: "강릉시를 눌렀을 때 열리는 기록 시트", en: "The sheet that opens for Gangneung", ja: "江陵市を押したときに開く記録シート", zh: "点开江陵市时弹出的记录面板",
        }),
      },
      {
        title: { ko: "연표로 다시 보는 여행", en: "Your trips as a timeline", ja: "年表で振り返る旅", zh: "用时间线回看旅行" },
        body: {
          ko: "같은 기록이 해마다 묶인 연표가 돼요. 지역, 동행, 장소로 바로 찾을 수 있어요.",
          en: "The same records become a timeline grouped by year, searchable by region, companion or place.",
          ja: "同じ記録が年ごとの年表になります。地域・同行者・場所ですぐに探せます。",
          zh: "同一份记录按年份整理成时间线，可按地区、同行者、地点搜索。",
        },
        shot: phone("/shots/travel/timeline.webp", {
          ko: "연도별 연표 화면", en: "The yearly timeline", ja: "年ごとの年表画面", zh: "按年份排列的时间线",
        }),
      },
      {
        title: { ko: "내 여행 인생 결산", en: "Your travel life, summed up", ja: "わたしの旅の決算", zh: "我的旅行人生总结" },
        body: {
          ko: "몇 번 떠났는지, 누구와 많이 갔는지, 돈은 어디에 썼는지 한 화면에서 봐요.",
          en: "How often you left, who you went with most, and where the money went, on one screen.",
          ja: "何回出かけたか、誰とよく行ったか、お金を何に使ったかを一画面で確認できます。",
          zh: "出发了几次、最常和谁同行、钱花在了哪里，一屏看完。",
        },
        shot: phone("/shots/travel/analytics.webp", {
          ko: "여행 결산 화면", en: "The travel summary", ja: "旅の決算画面", zh: "旅行总结页面",
        }),
      },
    ],
    devNote: {
      tools: "Claude Code, Cursor, Supabase, Cloudflare Pages",
      idea: {
        ko: "이야기를 길게 적기보다 지도를 색칠하는 느낌으로",
        en: "Less like writing a diary, more like colouring in a map",
        ja: "長く書くより、地図を塗るような感覚で",
        zh: "与其写长篇日记，不如像给地图上色",
      },
      period: { ko: "2026년 8월부터", en: "since August 2026", ja: "2026年8月から", zh: "自2026年8月起" },
    },
    roadmap: [
      { version: "v1.0", state: "done", label: { ko: "지도 색칠과 연표", en: "Map painting and timeline", ja: "地図の塗り分けと年表", zh: "地图上色与时间线" } },
      { version: "v1.1", state: "done", label: { ko: "로그인, 폰과 PC 동기화, 사진 저장", en: "Sign-in, phone–PC sync, photos", ja: "ログイン、スマホとPCの同期、写真保存", zh: "登录、手机电脑同步、照片保存" } },
      { version: "v2.0", state: "done", label: { ko: "새 디자인과 여행 결산", en: "New design and travel summary", ja: "新デザインと旅の決算", zh: "全新设计与旅行总结" } },
      { version: "v2.1", state: "done", label: { ko: "비행과 탑승권 읽기, 기차·배 같은 다른 이동, 수첩", en: "Flights and boarding-pass scans, trains and ferries, a travel notebook", ja: "フライトと搭乗券の読み取り、列車・船などの移動、手帳", zh: "航班与登机牌识别、火车和船等其他交通、旅行手账" } },
      { version: "v2.2", state: "next", label: { ko: "누구나 쓰는 앱으로 공개", en: "Open to everyone", ja: "誰でも使えるアプリとして公開", zh: "向所有人开放" } },
    ],
  },

  // ───────────────────────── Langsplit ─────────────────────────
  {
    id: "langsplit",
    name: { ko: "Langsplit", en: "Langsplit", ja: "Langsplit", zh: "Langsplit" },
    latin: "Langsplit",
    status: "live",
    statusLabel: { ko: "테스트 공개 중", en: "Open beta", ja: "テスト公開中", zh: "公开测试中" },
    kind: { ko: "이야기로 배우는 외국어 게임", en: "Story-driven language game", ja: "物語で学ぶ外国語ゲーム", zh: "用故事学外语的游戏" },
    tagline: {
      ko: "넘기며 배우는 외국어 게임",
      en: "Swipe your way into a language",
      ja: "めくって学ぶ外国語ゲーム",
      zh: "滑动之间学外语",
    },
    oneLine: {
      ko: "이야기 속 외국어를 읽고, 넘겨서 결정하기",
      en: "Read the story in another language, swipe to decide",
      ja: "物語の外国語を読んで、めくって決める",
      zh: "读懂故事里的外语，滑动做出选择",
    },
    summary: {
      ko: "이야기마다 다른 세계가 외국어로 말을 걸어와요. 문자와 메모, 편지와 뉴스를 읽고 카드를 좌우로 넘겨 대답하면 이야기가 갈라져요. 새 이야기와 새 언어가 계속 서가에 더해지고, 대사는 시험에 자주 나오는 어휘로 썼어요.",
      en: "Every story is a different world that speaks to you in another language. Read text messages, memos, letters and news, then swipe left or right to answer and the story branches. New stories and languages keep joining the shelf, and the lines are written with common exam vocabulary.",
      ja: "物語ごとに違う世界が外国語で話しかけてきます。メッセージやメモ、手紙やニュースを読み、カードを左右にめくって答えると物語が分かれていきます。新しい物語と言語が本棚に増え続け、セリフは試験によく出る語彙で書いています。",
      zh: "每个故事都是一个用外语和你说话的不同世界。读短信、备忘录、信件和新闻，左右滑动卡片作答，故事就会分岔。书架上会不断加入新的故事和语言，台词选用考试常见词汇。",
    },
    url: "https://langsplit.pages.dev",
    started: { ko: "2026년 9월", en: "September 2026", ja: "2026年9月", zh: "2026年9月" },
    color: { field: "#14213d", ink: "#f3ead6", accent: "#d9b56a", soft: "#1d2c4d" },
    device: "phone",
    screen: {
      src: "/shots/langsplit/swipe-poster.webp",
      video: "/shots/langsplit/swipe.mp4",
      alt: {
        ko: "Langsplit을 실제로 플레이하는 영상. 카드를 좌우로 넘기며 결정한다",
        en: "Langsplit being played: swiping cards left and right to decide",
        ja: "Langsplitの実際のプレイ映像。カードを左右にめくって決める",
        zh: "Langsplit实际游玩视频：左右滑动卡片做决定",
      },
      width: 780,
      height: 1688,
    },
    features: [
      {
        title: { ko: "넘기는 순간이 대답", en: "Every swipe is an answer", ja: "めくる瞬間が答え", zh: "滑动即回答" },
        body: {
          ko: "카드를 왼쪽이나 오른쪽으로 넘기면 그게 대답이에요. 제대로 읽어야 게이지를 지킬 수 있어요.",
          en: "Swipe left or right and that is your reply. Read carefully or the gauges fall.",
          ja: "カードを左か右にめくれば、それが答えです。しっかり読まないとゲージを守れません。",
          zh: "向左或向右滑动卡片就是你的回答。要读懂，才能守住各项指标。",
        },
        shot: phone("/shots/langsplit/biscuit.webp", {
          ko: "강아지 Biscuit이 공을 물고 온 카드", en: "A card where Biscuit the dog brings a ball", ja: "犬のBiscuitがボールを持ってきたカード", zh: "小狗Biscuit叼来网球的卡片",
        }),
      },
      {
        title: { ko: "진짜 문서처럼 읽는 대사", en: "Lines that look like the real thing", ja: "本物の文書のように読むセリフ", zh: "像真实文件一样的台词" },
        body: {
          ko: "문자, 업무 메모, 편지, 뉴스 속보. 그 세계에 정말 있을 법한 모양 그대로 읽어요.",
          en: "Text messages, office memos, letters, breaking news, each shaped the way it would be in that world.",
          ja: "メッセージ、業務メモ、手紙、ニュース速報。その世界に本当にありそうな形のまま読みます。",
          zh: "短信、工作备忘、信件、新闻快讯，都按那个世界里真实的样子呈现。",
        },
        shot: phone("/shots/langsplit/kevin.webp", {
          ko: "인턴 Kevin이 보낸 영어 문자 카드", en: "An English text from Kevin the intern", ja: "インターンのKevinから届いた英語のメッセージ", zh: "实习生Kevin发来的英文短信",
        }),
      },
      {
        title: { ko: "계속 늘어나는 이야기 서가", en: "A shelf that keeps growing", ja: "増え続ける物語の本棚", zh: "不断扩充的故事书架" },
        body: {
          ko: "언어와 수준으로 골라 보는 이야기 목록. 새 작품이 나올 때마다 서가에 한 권씩 더해져요.",
          en: "Browse stories by language and level. Each new release adds another volume to the shelf.",
          ja: "言語とレベルで選べる物語の一覧。新作が出るたびに本棚に一冊ずつ加わります。",
          zh: "按语言和难度挑选故事。每推出一部新作，书架上就多一本。",
        },
        shot: phone("/shots/langsplit/home.webp", {
          ko: "언어와 수준으로 고르는 작품 목록", en: "The story shelf, filtered by language and level", ja: "言語とレベルで選ぶ作品一覧", zh: "按语言和难度筛选的作品列表",
        }),
      },
      {
        title: { ko: "시험 어휘로 쓴 대사", en: "Written with exam vocabulary", ja: "試験語彙で書いたセリフ", zh: "用考试词汇写成的台词" },
        body: {
          ko: "토익·토플·JLPT에 자주 나오는 단어로 쓰고, 같은 장면을 입문부터 고급까지 수준별로 다시 썼어요.",
          en: "Lines use words common in TOEIC, TOEFL and JLPT, and every scene is rewritten from beginner to advanced.",
          ja: "TOEIC・TOEFL・JLPTによく出る単語で書き、同じ場面を入門から上級までレベル別に書き直しました。",
          zh: "台词选用托业、托福、JLPT常见词汇，同一场景从入门到高级分级重写。",
        },
        shot: phone("/shots/langsplit/breaking.webp", {
          ko: "뉴스 속보 모양의 카드", en: "A card styled as breaking news", ja: "ニュース速報の形をしたカード", zh: "新闻快讯样式的卡片",
        }),
      },
    ],
    devNote: {
      tools: "Claude Code, Cursor, HTML, JavaScript, Cloudflare Pages",
      idea: {
        ko: "좌우로 넘기며 이야기를 진행하면서 단어와 문장을 익히는 게임",
        en: "A game where you learn words and sentences by swiping through a story",
        ja: "左右にめくって物語を進めながら単語と文を身につけるゲーム",
        zh: "一边左右滑动推进故事，一边掌握单词和句子的游戏",
      },
      period: { ko: "2026년 9월부터", en: "since September 2026", ja: "2026年9月から", zh: "自2026年9月起" },
    },
    roadmap: [
      { version: "v1.0", state: "done", label: { ko: "첫 이야기와 친구 플레이테스트", en: "First story and friend playtests", ja: "最初の物語と友人のテストプレイ", zh: "第一个故事与朋友试玩" } },
      { version: "v1.1", state: "done", label: { ko: "영어·일본어 이야기 추가", en: "More stories in English and Japanese", ja: "英語・日本語の物語を追加", zh: "新增英语、日语故事" } },
      { version: "v1.2", state: "done", label: { ko: "수준별 카드와 새 디자인", en: "Levelled cards and a new design", ja: "レベル別カードと新デザイン", zh: "分级卡片与全新设计" } },
      { version: "v1.3", state: "doing", label: { ko: "새 이야기 계속 추가 (최근: 스타트업 CEO편)", en: "New stories, continuously (latest: Startup CEO)", ja: "新しい物語を追加し続ける（最新：スタートアップCEO編）", zh: "持续加入新故事（最新：创业公司CEO篇）" } },
      { version: "v2.0", state: "next", label: { ko: "음성과 플레이스토어 출시", en: "Voice lines and Play Store release", ja: "音声とPlayストア公開", zh: "配音与Play商店上架" } },
    ],
  },

  // ───────────────────────── 운세주막 ─────────────────────────
  {
    id: "unse-jumak",
    name: { ko: "운세주막", en: "Jumak", ja: "運勢酒幕", zh: "运势酒幕" },
    latin: "Jumak",
    status: "live",
    statusLabel: { ko: "운영 중", en: "Live", ja: "公開中", zh: "已上线" },
    kind: { ko: "사주·타로·꿈풀이", en: "Saju, tarot and dreams", ja: "四柱・タロット・夢占い", zh: "四柱、塔罗与解梦" },
    tagline: {
      ko: "방마다 다른 풀이꾼의 주막",
      en: "A different reader in every room",
      ja: "部屋ごとに違う占い師の酒幕",
      zh: "每个房间，都有不同的解读人",
    },
    oneLine: {
      ko: "방을 고르면, 그 풀이꾼의 차림표가 나와요",
      en: "Pick a room, and its reader's menu appears",
      ja: "部屋を選ぶと、その占い師の献立が出てきます",
      zh: "选一个房间，就会出现那位解读人的菜单",
    },
    summary: {
      ko: "숯빛 주막에 방마다 다른 풀이꾼이 앉아 있어요. 명리 박사는 여덟 글자와 대운으로 당신의 이야기를, 하밀은 직접 뽑은 타로를, 나그네는 간밤의 꿈을, 월하는 두 사람의 인연을, 서운 영감은 새해 책력을 풀어 줘요. 안 행수는 재물의 흐름을 짚어 주고, 마의 할멈은 함께 사는 개와 고양이의 기운을 읽어 줘요. 방을 고르면 그 풀이꾼의 차림표가 나오고, 메뉴를 고르면 풀이가 시작돼요. 풀이는 논문과 고전 원문을 근거로 썼어요.",
      en: "A charcoal-lit inn with a different reader in every room. The Bazi scholar reads your story from eight characters and ten-year cycles, Hamil reads tarot you draw yourself, the wanderer reads last night's dream, Wolha reads two people's bond, and old Seoun turns the pages of the new year's almanac. Master An traces the flow of your money, and Granny Maui reads the energy of the dogs and cats you live with. Pick a room to see that reader's menu, then pick a dish to begin. Readings are grounded in papers and classical sources.",
      ja: "炭色の酒幕には、部屋ごとに違う占い師が座っています。命理博士は八文字と大運であなたの物語を、ハミルは自分で引くタロットを、旅人は昨夜の夢を、月下は二人の縁を、ソウン翁は新年の暦を読み解きます。安行首はお金の流れを、麻衣のおばあさんは一緒に暮らす犬や猫の気を読みます。部屋を選ぶとその占い師の献立が、献立を選ぶと占いが始まります。解釈は論文と古典原文に基づいています。",
      zh: "炭色的酒幕里，每个房间都坐着不同的解读人。命理博士用八字和大运讲述你的故事，哈米尔解读你亲手抽的塔罗，旅人解读昨夜的梦，月下看两人的缘分，书云老翁翻开新年的历书。安行首梳理财运的来去，麻衣婆婆解读你家猫狗的气运。选一个房间就会出现那位解读人的菜单，选好菜单就开始解读。解读以论文和古典原文为依据。",
    },
    url: "https://unsejumak.pages.dev",
    beta: { ko: "Closed beta", en: "Closed beta", ja: "Closed beta", zh: "Closed beta" },
    started: { ko: "2026년 10월", en: "October 2026", ja: "2026年10月", zh: "2026年10月" },
    color: { field: "#121417", ink: "#ece8df", accent: "#c8a45c", soft: "#1b1e22" },
    device: "phone",
    screen: phone("/shots/jumak/home.webp", {
      ko: "운세주막 첫 화면. 오늘의 기운과 1초 운세 뽑기, 그 아래 주막의 방들",
      en: "Jumak home: today's energy with a one-second fortune button, and the inn's rooms below",
      ja: "運勢酒幕のトップ画面。今日の気と1秒占い、その下に酒幕の部屋",
      zh: "运势酒幕首页：今日气运与一秒运势按钮，下方是酒幕的各个房间",
    }),
    features: [
      {
        title: { ko: "방마다 다른 풀이꾼", en: "A reader in every room", ja: "部屋ごとに違う占い師", zh: "每个房间都有解读人" },
        body: {
          ko: "맨 위에서 오늘의 간지와 1초 운세를 보고, 아래에서 풀이꾼의 방을 골라요. 방마다 색과 차림표가 달라요.",
          en: "See today's sexagenary date and a one-second fortune up top, then choose a reader's room below. Each room has its own colour and menu.",
          ja: "上で今日の干支と1秒占いを見て、下で占い師の部屋を選びます。部屋ごとに色と献立が違います。",
          zh: "上方看今日干支和一秒运势，下方挑选解读人的房间。每个房间的颜色和菜单都不同。",
        },
        shot: phone("/shots/jumak/home.webp", {
          ko: "오늘의 기운과 주막의 방들", en: "Today's energy and the inn's rooms", ja: "今日の気と酒幕の部屋", zh: "今日气运与酒幕的房间",
        }),
      },
      {
        title: { ko: "명리 박사의 사주풀이", en: "The scholar's saju reading", ja: "命理博士の四柱占い", zh: "命理博士的四柱解读" },
        body: {
          ko: "여덟 글자부터 대운까지 열세 장으로 풀어요. 지금 어느 10년을 지나는지 한눈에 보여 줘요.",
          en: "Thirteen chapters from your eight characters to your ten-year cycles, with the decade you're in now shown at a glance.",
          ja: "八文字から大運まで13章で読み解きます。今どの10年を歩いているかが一目でわかります。",
          zh: "从八字到大运，分十三章解读，一眼看出你正走在哪个十年。",
        },
        shot: phone("/shots/jumak/saju.webp", {
          ko: "10년마다 바뀌는 계절, 대운 타임라인", en: "Ten-year seasons: the major-cycle timeline", ja: "10年ごとに変わる季節、大運の年表", zh: "每十年更替的季节：大运时间线",
        }),
      },
      {
        title: { ko: "하밀의 별각", en: "Hamil's star room", ja: "ハミルの星の間", zh: "哈米尔的观星阁" },
        body: {
          ko: "폭풍에 배를 잃고 조선에 닿은 서역 항해사가, 직접 뽑은 카드로 질문 하나에 긴 풀이 한 편을 들려줘요.",
          en: "A Western navigator shipwrecked in Joseon answers one question with one long reading from cards you draw yourself.",
          ja: "嵐で船を失い朝鮮に流れ着いた西域の航海士が、自分で引いたカードで、一つの問いに長い占いを一編。",
          zh: "一位在风暴中失去船只、漂流到朝鲜的西域航海士，用你亲手抽的牌，为一个问题写下一篇长长的解读。",
        },
        shot: phone("/shots/jumak/tarot.webp", {
          ko: "서역 항해사 하밀의 타로 방", en: "Hamil's tarot room", ja: "西域の航海士ハミルのタロット部屋", zh: "西域航海士哈米尔的塔罗房间",
        }),
      },
      {
        title: { ko: "나그네의 꿈풀이 서랍", en: "The wanderer's dream drawer", ja: "旅人の夢占いの引き出し", zh: "旅人的解梦抽屉" },
        body: {
          ko: "간밤의 꿈을 적으면 옛 해몽 자료를 근거로 풀어요. 태몽이라면 옛사람들의 태몽 풀이도 함께.",
          en: "Write down last night's dream and it's read against old dream-interpretation sources. For conception dreams, traditional readings too.",
          ja: "昨夜の夢を書くと、昔の夢解き資料をもとに読み解きます。胎夢なら昔の人の胎夢解きも一緒に。",
          zh: "写下昨夜的梦，就会依据古代解梦资料来解读。如果是胎梦，还会附上古人的胎梦解法。",
        },
        shot: phone("/shots/jumak/dream.webp", {
          ko: "나그네의 꿈풀이 입력 화면", en: "The wanderer's dream input", ja: "旅人の夢占い入力画面", zh: "旅人的解梦输入画面",
        }),
      },
    ],
    devNote: {
      tools: "Next.js, Claude Code, Cloudflare Pages, AI",
      idea: {
        ko: "근거 있는 사주 해석, 직접 뽑는 타로, 풀이 스타일을 고르는 이야기꾼",
        en: "Grounded saju readings, tarot you draw yourself, storytellers you choose",
        ja: "根拠ある四柱の解釈、自分で引くタロット、語り口を選べる語り部",
        zh: "有依据的四柱解读、亲手抽的塔罗、可以挑选风格的讲述者",
      },
      period: { ko: "2026년 10월부터", en: "since October 2026", ja: "2026年10月から", zh: "自2026年10月起" },
    },
    roadmap: [
      { version: "v1.0", state: "done", label: { ko: "명리학 박사의 사주풀이 공개", en: "Saju readings by the scholar", ja: "命理学博士の四柱占いを公開", zh: "命理学博士的四柱解读上线" } },
      { version: "v1.1", state: "done", label: { ko: "궁합, 토정비결, 신년운세, 길일 달력", en: "Compatibility, Tojeong almanac, new-year fortune, lucky days", ja: "相性、土亭秘訣、新年運勢、吉日カレンダー", zh: "合婚、土亭秘诀、新年运势、吉日日历" } },
      { version: "v1.2", state: "done", label: { ko: "하밀의 타로와 나그네의 꿈풀이", en: "Hamil's tarot and the wanderer's dreams", ja: "ハミルのタロットと旅人の夢占い", zh: "哈米尔的塔罗与旅人的解梦" } },
      { version: "v2.0", state: "done", label: { ko: "새 디자인: 여섯 방과 차림표", en: "New design: six rooms and their menus", ja: "新デザイン：六つの部屋と献立", zh: "新设计：六个房间与菜单" } },
      { version: "v2.1", state: "done", label: { ko: "안 행수의 객주와 분야별 사주", en: "Master An's Trading Inn and topic readings", ja: "安行首の客主と分野別四柱", zh: "安行首客栈与分领域四柱" } },
      { version: "v2.2", state: "done", label: { ko: "마의 할멈의 반려동물 운세 방", en: "Granny Maui's room for pet fortunes", ja: "麻衣のおばあさんのペット運勢の部屋", zh: "麻衣婆婆的宠物运势房间" } },
      { version: "v3.0", state: "doing", label: { ko: "앱으로 출시", en: "Release as an app", ja: "アプリとしてリリース", zh: "作为应用发布" } },
    ],
  },

  // ───────────────────────── 재능은 애매하지 않다 ─────────────────────────
  {
    id: "same-age",
    name: { ko: "재능은 애매하지 않다", en: "Talent Isn't Vague", ja: "才能は曖昧じゃない", zh: "天赋并不模糊" },
    latin: "Talent Isn't Vague",
    status: "live",
    statusLabel: { ko: "운영 중", en: "Live", ja: "公開中", zh: "已上线" },
    kind: { ko: "나이 비교 사이트", en: "Age comparison site", ja: "年齢比較サイト", zh: "年龄对比网站" },
    tagline: {
      ko: "내 나이에 그들은 뭘 했을까",
      en: "What had they done at my age?",
      ja: "わたしの歳で、彼らは何をした？",
      zh: "在我这个年纪，他们做了什么？",
    },
    oneLine: {
      ko: "같은 나이, 누군가는 이미, 누군가는 아직",
      en: "Same age: some had already made it, some hadn't yet",
      ja: "同じ歳、もう成し遂げた人と、まだだった人",
      zh: "同样的年纪，有人已经做到，有人还没做到",
    },
    summary: {
      ko: "나이와 관심 분야를 고르면, 같은 나이에 다른 사람들이 무엇을 하고 있었는지 보여 줘요. 그 나이에 이미 해낸 사람과, 그때는 아직 무명이었다가 나중에 꽃핀 사람을 나란히 놓아서 기죽기보다 힘이 나는 비교가 되도록 만들었어요. 위인뿐 아니라 스타, 인플루언서, 밈이 된 장면까지 함께 담아요.",
      en: "Pick your age and the fields you care about, and see what other people were doing at exactly that age. It sets those who had already made it beside those who were still unknown and bloomed later, so the comparison lifts you up instead of knocking you down. Alongside historic figures, it includes stars, influencers and moments that went viral.",
      ja: "年齢と関心分野を選ぶと、同じ歳でほかの人たちが何をしていたかを見せます。その歳ですでに成し遂げた人と、当時はまだ無名で後に花開いた人を並べて、落ち込むより力が湧く比較になるようにしました。偉人だけでなく、スター、インフルエンサー、ミームになった場面まで扱います。",
      zh: "选择年龄和感兴趣的领域，就能看到别人在同样的年纪正在做什么。它把那个年纪已经成功的人，和当时还默默无闻、后来才大放异彩的人放在一起，让比较带来的是动力而不是沮丧。除了历史人物，还收录明星、网红和成为热梗的瞬间。",
    },
    url: "https://potential-iota.vercel.app",
    started: { ko: "2026년 10월", en: "October 2026", ja: "2026年10月", zh: "2026年10月" },
    color: { field: "#ffd600", ink: "#111111", accent: "#111111", soft: "#ffe866" },
    device: "phone",
    screen: phone("/shots/same-age/result.webp", {
      ko: "26세를 넣었을 때 '벌써 일냈다' 칸에 나오는 사람들의 카드 목록",
      en: "Results for age 26: cards of people who had already made it",
      ja: "26歳の結果画面。すでに成し遂げた人のカード一覧",
      zh: "26岁的结果页面：已经成功的人的卡片列表",
    }),
    features: [
      {
        title: { ko: "나이 하나, 분야 하나", en: "One age, one field", ja: "年齢ひとつ、分野ひとつ", zh: "一个年龄，一个领域" },
        body: {
          ko: "만 나이를 크게 적고 음악, 스포츠, 문학 같은 분야를 고르면 끝이에요. 세부 분야는 쉰 가지가 넘게 나눠 두었어요.",
          en: "Enter your age in the big box and pick a field like music, sport or literature. Over fifty sub-fields let you narrow it down.",
          ja: "満年齢を大きく入力して、音楽、スポーツ、文学などの分野を選ぶだけ。細かい分野は五十以上に分けてあります。",
          zh: "在大框里输入周岁年龄，再选音乐、体育、文学等领域就好。细分领域超过五十个。",
        },
        shot: phone("/shots/same-age/home.webp", {
          ko: "노란 칸에 큰 숫자로 나이를 넣는 첫 화면",
          en: "Home screen with a big age number in a yellow box",
          ja: "黄色い枠に大きな数字で年齢を入れるトップ画面",
          zh: "在黄色框里输入大号年龄数字的首页",
        }),
      },
      {
        title: { ko: "벌써 일냈다", en: "Already did it", ja: "もう成し遂げた", zh: "已经做到了" },
        body: {
          ko: "그 나이에 이미 대표작을 낸 사람들을 모아 보여 줘요. 스물여섯의 아인슈타인, 스물셋의 이상처럼요.",
          en: "See everyone who had made their mark by that age: Einstein at 26, the poet Yi Sang at 23.",
          ja: "その歳ですでに代表作を出した人をまとめて見せます。26歳のアインシュタイン、23歳の詩人イ・サンのように。",
          zh: "集中展示在那个年纪已有代表作的人，比如26岁的爱因斯坦、23岁的诗人李箱。",
        },
        shot: phone("/shots/same-age/result.webp", {
          ko: "같은 나이에 이미 해낸 사람들", en: "People who had already made it at that age", ja: "同じ歳ですでに成し遂げた人たち", zh: "同龄时已经成功的人",
        }),
      },
      {
        title: { ko: "아직 잠잠했다", en: "Not yet", ja: "まだだった", zh: "还默默无闻" },
        body: {
          ko: "같은 나이에 아직 알려지지 않았던 사람들도 나란히 보여 줘요. 서른아홉에 데뷔한 박완서처럼, 늦게 꽃핀 이야기가 비교를 응원으로 바꿔요.",
          en: "Side by side are those still unknown at that age, like novelist Park Wan-suh who debuted at 39. Late bloomers turn the comparison into encouragement.",
          ja: "同じ歳でまだ知られていなかった人も並べて見せます。39歳でデビューした作家パク・ワンソのような遅咲きの話が、比較を応援に変えます。",
          zh: "同样也会列出那个年纪还默默无闻的人，比如39岁才出道的作家朴婉绪。大器晚成的故事，把比较变成了鼓励。",
        },
        shot: phone("/shots/same-age/result-late.webp", {
          ko: "그 나이에는 아직이었던 사람들", en: "People who hadn't yet made it at that age", ja: "その歳ではまだだった人たち", zh: "在那个年纪还没成功的人",
        }),
      },
      {
        title: { ko: "한 사람의 나이표", en: "One person's age timeline", ja: "一人の年齢表", zh: "一个人的年龄表" },
        body: {
          ko: "누군가를 누르면 나이별로 무슨 일이 있었는지, 숫자로 본 그 장면, 출처까지 한 화면에 담겨요. 위인뿐 아니라 스타와 밈이 된 순간도 있어요.",
          en: "Tap someone to see what happened at each age, the numbers behind the moment, and sources. Stars and viral moments sit beside historic figures.",
          ja: "誰かを押すと、年齢ごとの出来事、数字で見たその場面、出典まで一画面に。偉人だけでなく、スターやミームになった瞬間もあります。",
          zh: "点开某个人，就能在一个页面看到每个年龄发生的事、用数字呈现的那个瞬间，以及出处。不只有历史人物，还有明星和成为热梗的瞬间。",
        },
        shot: phone("/shots/same-age/person.webp", {
          ko: "존박의 데뷔 카드와 나이표", en: "John Park's debut card and age timeline", ja: "ジョン・パクのデビューカードと年齢表", zh: "John Park 的出道卡片与年龄表",
        }),
      },
      {
        title: { ko: "카드로 나눠 보기", en: "Share it as a card", ja: "カードで共有", zh: "做成卡片分享" },
        body: {
          ko: "마음에 드는 장면은 인스타그램 세로 비율 카드로 만들어 바로 공유할 수 있어요.",
          en: "Turn any moment you like into a portrait card sized for Instagram and share it straight away.",
          ja: "気に入った場面はインスタグラムの縦長比率のカードにして、すぐ共有できます。",
          zh: "喜欢的瞬间可以生成 Instagram 竖版比例的卡片，马上分享。",
        },
        shot: phone("/shots/same-age/person-kim.webp", {
          ko: "김연아의 열아홉 살과 공유 버튼", en: "Kim Yuna at 19 with the share button", ja: "キム・ヨナの19歳と共有ボタン", zh: "金妍儿的19岁与分享按钮",
        }),
      },
    ],
    devNote: {
      tools: "React, Vite, Claude Code, Wikidata, Vercel",
      idea: {
        ko: "'재능은 애매하지 않다'는 밈에서 시작해, 같은 나이·같은 분야의 사람과 나를 나란히 놓아 보는 사이트",
        en: "Born from the Korean meme \"talent isn't vague\": a site that sets you beside people of the same age in the same field",
        ja: "「才能は曖昧じゃない」というミームから始まった、同じ歳・同じ分野の人と自分を並べてみるサイト",
        zh: "源自韩国网络梗“天赋并不模糊”，把自己和同龄、同领域的人放在一起看的网站",
      },
      period: { ko: "2026년 10월부터", en: "since October 2026", ja: "2026年10月から", zh: "自2026年10月起" },
    },
    roadmap: [
      { version: "v0.1", state: "done", label: { ko: "노랑·검정 두 색 디자인", en: "Two-colour design in yellow and black", ja: "黄色と黒の2色デザイン", zh: "黄黑双色设计" } },
      { version: "v1.0", state: "done", label: { ko: "사이트 공개, 공유 카드", en: "Site launch with share cards", ja: "サイト公開と共有カード", zh: "网站上线与分享卡片" } },
      { version: "v1.1", state: "done", label: { ko: "위키데이터로 인물 5만 명 넘게 담기", en: "Over 50,000 people via Wikidata", ja: "ウィキデータで人物を5万人以上に", zh: "用维基数据收录5万多人" } },
      { version: "v1.2", state: "done", label: { ko: "인물 사진과 영상·음악 붙이기", en: "Photos, videos and music for each person", ja: "人物の写真と映像・音楽を追加", zh: "加入人物照片与视频、音乐" } },
      { version: "v2.0", state: "done", label: { ko: "생일을 넣으면 날짜 단위로 비교", en: "Day-by-day comparison from your birthday", ja: "誕生日から日単位で比較", zh: "输入生日，按天对比" } },
      { version: "v2.1", state: "doing", label: { ko: "밈이 된 장면 더 모으기", en: "Collecting more viral moments", ja: "ミームになった場面をもっと集める", zh: "收集更多成为热梗的瞬间" } },
      { version: "v2.2", state: "done", label: { ko: "한국 인물 더 담기", en: "More Korean figures", ja: "韓国の人物をもっと", zh: "收录更多韩国人物" } },
      { version: "v2.3", state: "done", label: { ko: "본업과 딴짓으로 화면 나누기", en: "Separate views for main careers and side quests", ja: "本業と寄り道で画面を分ける", zh: "把本业与“不务正业”分成两个页面" } },
    ],
  },

  // ───────────────────────── 세계 어딘가의 나 (옛 가제 역사 회귀 게임) ─────────────────────────
  {
    id: "history-regression",
    name: { ko: "세계 어딘가의 나", en: "Me, Somewhere in the World", ja: "世界のどこかの私", zh: "世界某处的我" },
    latin: "Somewhere in the World",
    status: "live",
    statusLabel: { ko: "운영 중", en: "Live", ja: "公開中", zh: "已上线" },
    kind: { ko: "회귀 인생 게임", en: "Second-life history game", ja: "回帰人生ゲーム", zh: "重生人生游戏" },
    tagline: {
      ko: "미래를 기억한 채 다시 태어난다면",
      en: "Born again, remembering the future",
      ja: "未来を覚えたまま生まれ直したら",
      zh: "带着未来的记忆重新出生",
    },
    oneLine: {
      ko: "어디서 태어날지 모르는 인생을, 미래를 기억한 채 다시 산다",
      en: "Relive a life you can't choose, knowing what comes next",
      ja: "どこに生まれるかわからない人生を、未来を覚えたまま生き直す",
      zh: "出生在哪里由不得你，但你记得未来，再活一次",
    },
    summary: {
      ko: "1950~2000년 사이, 72개 나라 가운데 어디의 어떤 집에 태어날지 뽑기로 정해져요. 기억하는 건 앞으로 일어날 역사뿐. 시간이 저절로 흐르다 기회가 오면 카드를 뒤집어 진학·직업·결혼·투자를 고르고, 실제 역사 사건이 속보로 끼어들어요. 고른 길에 따라 내 도트 캐릭터의 옷과 집, 가족이 바뀌고, 2025년에 한 생을 점수로 결산해요.",
      en: "Between 1950 and 2000, a draw decides which of 72 countries and what kind of family you are born into. All you remember is the history still to come. Time flows on its own; when a chance arrives you flip cards to choose school, work, marriage and investments, while real historical events break in as news flashes. Your choices change your pixel character's clothes, home and family, and in 2025 the whole life is scored.",
      ja: "1950〜2000年、72か国のどこのどんな家に生まれるかは抽選で決まります。覚えているのはこれから起きる歴史だけ。時間は勝手に流れ、チャンスが来たらカードをめくって進学・仕事・結婚・投資を選び、実際の歴史的事件が速報で割り込みます。選んだ道によってドットキャラクターの服や家、家族が変わり、2025年に一生をスコアで決算します。",
      zh: "1950到2000年之间，你会出生在72个国家中的哪里、什么样的家庭，全凭抽签。你记得的只有即将发生的历史。时间自动流逝，机会来临时翻开卡牌，选择升学、工作、婚姻和投资，真实的历史事件会以快讯插入。你的选择会改变像素角色的衣服、房子和家人，到2025年为这一生打分结算。",
    },
    url: "https://history-regression.rodrop.workers.dev/",
    started: { ko: "2026년 12월", en: "December 2026", ja: "2026年12月", zh: "2026年12月" },
    color: { field: "#f6efe2", ink: "#2b2118", accent: "#a8462a", soft: "#ece2cf" },
    device: "phone",
    screen: phone("/shots/history/live.webp", {
      ko: "라이브 화면. 위에 1969년 9월·1살과 재산 상자, 가운데 부모와 요람 속 아기가 있는 도트 방, 아래로 흐르는 일상 기록",
      en: "The live screen: September 1969, age 1, and a money box at the top; a pixel room with parents and a baby in a cradle; daily life scrolling below",
      ja: "ライブ画面。上に1969年9月・1歳と財産ボックス、中央に両親とゆりかごの赤ちゃんがいるドットの部屋、下に流れる日常の記録",
      zh: "实时画面：顶部是1969年9月·1岁和财产框，中间是父母与摇篮里婴儿的像素房间，下方是滚动的日常记录",
    }),
    features: [
      {
        title: { ko: "태어날 곳은 뽑기", en: "Birth is a draw", ja: "生まれる場所は抽選", zh: "出生地靠抽签" },
        body: {
          ko: "나라·해·집안 형편·도시와 시골이 차례로 뽑혀요. 커스텀 모드로 직접 정할 수도 있고, 태어나면 '회귀자의 기억 수첩'에 그 나라의 앞날이 적혀 있어요.",
          en: "Country, year, family means and city or countryside are drawn one by one, or set them yourself in custom mode. A \"regressor's notebook\" lists what lies ahead for that country.",
          ja: "国・年・家の暮らし向き・都市か田舎かが順に抽選されます。カスタムモードで自分で決めることもでき、生まれると「回帰者の記憶手帳」にその国の未来が書かれています。",
          zh: "国家、年份、家境、城市还是乡村依次抽出，也可以用自定义模式自己定。出生后，“重生者的记忆手册”里写着这个国家的未来。",
        },
        shot: phone("/shots/history/birth.webp", {
          ko: "1968년 대한민국 서울 보통 집에 태어난 추첨 결과. 위에 부모가 지켜보는 출생 방",
          en: "Draw result: born in 1968 to an ordinary family in Seoul, Korea, under a birth-room scene with both parents",
          ja: "1968年、韓国・ソウルの普通の家に生まれた抽選結果。上に両親が見守る誕生の部屋",
          zh: "抽签结果：1968年出生在韩国首尔的普通家庭，上方是父母守候的出生房间",
        }),
      },
      {
        title: { ko: "고른 대로 바뀌는 도트 장면", en: "A pixel scene shaped by your choices", ja: "選んだ通りに変わるドット場面", zh: "随选择改变的像素场景" },
        body: {
          ko: "형편에 따라 흙집에서 펜트하우스까지, 시대에 따라 라디오에서 평면 TV까지. 직업 옷, 결혼사진, 아이, 빚 독촉장까지 내 선택이 방 안에 그대로 남아요.",
          en: "From a mud hut to a penthouse as your fortunes change, from radio to flat-screen TV as the decades pass. Work clothes, wedding photos, children, even overdue bills: your choices stay in the room.",
          ja: "暮らし向きに応じて土の家からペントハウスまで、時代に応じてラジオから薄型テレビまで。仕事着、結婚写真、子ども、督促状まで、選択が部屋にそのまま残ります。",
          zh: "随家境从土房到顶层公寓，随时代从收音机到平板电视。工作服、结婚照、孩子，甚至催款单，你的选择都留在房间里。",
        },
        shot: phone("/shots/history/scenes.webp", {
          ko: "1952년 흙집의 아기, 1985년 공장 부부, 1998년 회사원 가족, 2018년 펜트하우스 임원 부부의 도트 장면",
          en: "Pixel scenes: a baby in a 1952 mud hut, a factory couple in 1985, an office family in 1998, an executive couple in a 2018 penthouse",
          ja: "1952年の土の家の赤ちゃん、1985年の工場勤めの夫婦、1998年の会社員一家、2018年ペントハウスの役員夫婦のドット場面",
          zh: "像素场景：1952年土房里的婴儿、1985年的工厂夫妻、1998年的上班族一家、2018年顶层公寓里的高管夫妻",
        }),
      },
      {
        title: { ko: "카드를 뒤집어 고르는 인생", en: "Flip a card, choose a life", ja: "カードをめくって選ぶ人生", zh: "翻牌选择人生" },
        body: {
          ko: "시간이 흐르다 기회가 오면 멈추고 카드 세 장이 떠요. 앞선 선택이 몇 해 뒤 이어지는 카드도 있고, 미래를 아는 덕에 투자 힌트가 보이기도 해요.",
          en: "Time pauses when a chance comes and three cards appear. Some follow on from choices made years earlier, and knowing the future can hint at the right investment.",
          ja: "時間が流れチャンスが来ると止まり、カードが3枚現れます。数年前の選択の続きになるカードもあり、未来を知っているおかげで投資のヒントが見えることも。",
          zh: "时间流逝中机会来临时会暂停，出现三张卡牌。有的卡牌接续几年前的选择，因为知道未来，有时还能看到投资提示。",
        },
        shot: phone("/shots/history/cards.webp", {
          ko: "1975년 7살, 딱지치기 왕 결정전·도시락 검사·학원 고르기 카드 세 장",
          en: "Age 7 in 1975: three cards, a ttakji championship, lunchbox inspection and choosing an after-school class",
          ja: "1975年、7歳。めんこ王決定戦・弁当検査・習い事選びの3枚のカード",
          zh: "1975年7岁：拍纸牌大王赛、便当检查、挑选补习班三张卡牌",
        }),
      },
      {
        title: { ko: "웜톤·화이트·다크", en: "Warm, white or dark", ja: "ウォーム・ホワイト・ダーク", zh: "暖色、白色、深色" },
        body: {
          ko: "얇은 선과 도트 숫자로 정리한 미니멀 화면. 난이도 세 단계와 화면 색 세 가지를 처음 화면에서 고르고, 결과는 공유 카드와 이어 하기 링크로 나눠요.",
          en: "A minimal screen of thin lines and pixel numerals. Pick one of three difficulties and three colour themes on the start screen, then share your result as a card or a link to continue the story.",
          ja: "細い線とドット数字でまとめたミニマルな画面。難易度3段階と画面色3種類をトップで選び、結果は共有カードと続きを遊ぶリンクで分け合えます。",
          zh: "用细线和像素数字整理的极简画面。在首页选择三档难度和三种配色，结果可以用分享卡片和接续链接分享。",
        },
        shot: phone("/shots/history/title.webp", {
          ko: "처음 화면. 도트 글씨 제목 세계 어딘가의 나, 랜덤·커스텀 모드, 태어날 시대, 난이도, 화면 색 고르기",
          en: "Start screen with random/custom mode, birth era, difficulty and colour theme",
          ja: "トップ画面。ランダム・カスタムモード、生まれる時代、難易度、画面色の選択",
          zh: "首页：随机/自定义模式、出生年代、难度和配色选择",
        }),
      },
    ],
    devNote: {
      tools: "HTML, CSS, JavaScript, Claude, Claude Code, Cloudflare",
      idea: {
        ko: "『재벌집 막내아들』식 회귀 투자에 『70억분의 1』식 랜덤 출생을 섞어, 전 세계 현대사를 한 사람의 생으로 살아 보는 게임",
        en: "Mixes the \"reborn knowing the future\" investing fantasy with a random-birth lottery, so you live modern world history as one person's life",
        ja: "「未来を知って生まれ直す」投資ものと、ランダムな出生を混ぜ、世界の現代史を一人の人生として生きてみるゲーム",
        zh: "把“带着未来记忆重生投资”的设定与随机出生结合，以一个人的一生体验世界现代史",
      },
      period: { ko: "2026년 12월부터", en: "since December 2026", ja: "2026年12月から", zh: "自2026年12月起" },
    },
    roadmap: [
      { version: "v0.1", state: "done", label: { ko: "한국 한 나라로 한 생 돌리기", en: "One life in a single country, Korea", ja: "韓国一国で一生を遊ぶ", zh: "只用韩国一个国家跑完一生" } },
      { version: "v1.0", state: "done", label: { ko: "72개국, 지방, 공유 카드와 이어 하기 링크", en: "72 countries, regions, share cards and continue links", ja: "72か国、地方、共有カードと続きのリンク", zh: "72个国家、地区、分享卡片与接续链接" } },
      { version: "v1.1", state: "done", label: { ko: "미니멀 화면과 선택 따라 바뀌는 도트 장면", en: "Minimal screens and a pixel scene that follows your choices", ja: "ミニマル画面と選択で変わるドット場面", zh: "极简画面与随选择变化的像素场景" } },
      { version: "v1.2", state: "done", label: { ko: "보유 자산 화면, 결산 등급과 노년 초상", en: "Holdings screen, final grade and old-age portrait", ja: "保有資産画面、決算の等級と老年の肖像", zh: "持有资产页面、结算等级与晚年肖像" } },
      { version: "v1.3", state: "doing", label: { ko: "다른 사람과 견주는 순위와 결과마다 다른 공유 그림", en: "Rankings against other players and a share image for each result", ja: "ほかの人と比べる順位と結果ごとの共有画像", zh: "与他人比较的排名和每个结果专属的分享图" } },
      { version: "v1.4", state: "doing", label: { ko: "문화권마다 고유한 카드와 일상 더하기", en: "More cards and daily life unique to each culture", ja: "文化圏ごとのカードと日常を追加", zh: "为各文化圈加入更多专属卡牌与日常" } },
      { version: "v2.0", state: "next", label: { ko: "더 정교한 도트 그림과 나라별 소품", en: "Finer pixel art and props for each country", ja: "より緻密なドット絵と国ごとの小物", zh: "更精细的像素画与各国道具" } },
    ],
  },

  // ───────────────────────── 팬심 연구소 ─────────────────────────
  {
    id: "fan-lab",
    name: { ko: "팬심 연구소", en: "Fan Heart Lab", ja: "ファン心研究所", zh: "球迷之心研究所" },
    latin: "Fan Heart Lab",
    status: "dev",
    statusLabel: { ko: "테스트 공개 중", en: "Open beta", ja: "テスト公開中", zh: "公开测试中" },
    kind: { ko: "야구팬 성향 테스트 모음", en: "Personality quizzes for baseball fans", ja: "野球ファンの性格テスト集", zh: "棒球迷性格测试合集" },
    tagline: {
      ko: "나는 어떤 야구팬일까",
      en: "What kind of baseball fan are you?",
      ja: "私はどんな野球ファン？",
      zh: "我是哪一种棒球迷？",
    },
    oneLine: {
      ko: "마킹한 선수와 아끼는 굿즈로, 내가 야구를 좋아하는 모양에 이름을 붙여요",
      en: "The player on your jersey and the goods you treasure give a name to the way you love baseball",
      ja: "ユニフォームに入れた選手と大切なグッズから、野球の好きになり方に名前をつけます",
      zh: "用球衣上印的球员和珍爱的周边，为你喜欢棒球的样子取个名字",
    },
    summary: {
      ko: "응원하는 팀은 같아도 야구를 좋아하는 모양은 사람마다 달라요. 물건과 장면을 하나씩 고르다 보면 내가 어떤 식으로 야구를 좋아하는지 드러나고, 그 마음이 부적이나 전광판, 카세트테이프가 되어 나와요. 높고 낮은 점수는 매기지 않아요. 과학적인 검사가 아니라 팬 연구에서 힌트를 얻은 놀이이고, 지금은 시험판으로 공개 중이에요.",
      en: "Fans of the same team still love baseball in different shapes. As you pick objects and scenes one by one, your own way of loving it comes into view and turns into a charm, a scoreboard or a cassette. Nobody gets a high or low score. It is play inspired by fan research, not a scientific test, and it is now open as a preview. Korean only for now.",
      ja: "応援するチームは同じでも、野球の好きになり方は人それぞれです。物や場面を一つずつ選んでいくと、自分がどんなふうに野球を好きなのかが見えてきて、その気持ちがお守りやスコアボード、カセットテープになって出てきます。点数の高い低いはつけません。科学的な検査ではなくファン研究からヒントを得た遊びで、今は試験版として公開中です。今は韓国語のみです。",
      zh: "即使支持同一支球队，每个人喜欢棒球的样子也不同。一件件挑选物品和场景，你喜欢棒球的方式就会浮现出来，变成符咒、记分牌或磁带。这里不打高分低分。它不是科学测验，而是从球迷研究中得到灵感的游戏，目前以试用版公开，暂时只有韩语。",
    },
    url: "https://fan-type-lab.pages.dev",
    started: { ko: "2026년 12월", en: "December 2026", ja: "2026年12月", zh: "2026年12月" },
    color: { field: "#fbeedb", ink: "#20213a", accent: "#b8402a", soft: "#f6dfc2" },
    device: "phone",
    screen: phone("/shots/fan-lab/jinx.webp", {
      ko: "징크스 감정소 결과 화면. 양말이 그려진 노란 부적에 '짝짝이 양말 도사'라고 적혀 있음",
      en: "Jinx appraisal result: a yellow charm with a pair of socks, titled \"Master of Mismatched Socks\"",
      ja: "ジンクス鑑定所の結果画面。靴下が描かれた黄色いお守りに「ちぐはぐ靴下の達人」とある",
      zh: "迷信鉴定所结果页：画着袜子的黄色符咒，写着“不成对袜子大师”",
    }),
    features: [
      {
        title: { ko: "그림으로 고르는 질문", en: "Questions you answer with pictures", ja: "絵で選ぶ質問", zh: "看图作答" },
        body: {
          ko: "좌석 안내원, 감정사, 작곡가가 차례로 말을 걸어요. 규칙을 잘 몰라도 그림을 눌러 고르면 돼요.",
          en: "An usher, an appraiser and a composer each take a turn asking. You don't need to know the rules; just tap a picture.",
          ja: "座席案内係や鑑定士、作曲家が話しかけてきます。ルールに詳しくなくても、絵を押して選ぶだけです。",
          zh: "座位引导员、鉴定师、作曲家会来和你搭话。不熟悉规则也没关系，点图选择就好。",
        },
        shot: phone("/shots/fan-lab/ask.webp", {
          ko: "관중석 명당의 첫 질문. 구장에 들어서자마자 먼저 보는 것을 그림 여섯 개에서 고름",
          en: "First question of the seat quiz: six pictures for what you look at first in the ballpark",
          ja: "座席テストの最初の質問。球場に入って最初に見るものを六つの絵から選ぶ",
          zh: "座位测试的第一题：从六张图中选出进球场后最先看的东西",
        }),
      },
      {
        title: { ko: "소리로 만나는 응원가", en: "A cheer song you can hear", ja: "音で聴く応援歌", zh: "听得见的应援曲" },
        body: {
          ko: "기분을 고르면 내 응원가가 담긴 카세트테이프가 나와요. 노래를 틀고 북과 박수를 맞춰 눌러요.",
          en: "Pick your moods and out comes a cassette with your own cheer song. Play it and tap along with drums and claps.",
          ja: "気分を選ぶと、自分の応援歌が入ったカセットテープが出てきます。曲を流して太鼓や拍手を合わせて押します。",
          zh: "选择心情，就会得到一盘录有专属应援曲的磁带。播放歌曲，跟着节奏敲鼓、拍手。",
        },
        shot: phone("/shots/fan-lab/song.webp", {
          ko: "나만의 응원가 결과. 카세트테이프 그림 아래에 응원가 듣기 버튼과 북, 박수, 함성 버튼",
          en: "Cheer song result: a cassette above a play button and drum, clap and shout buttons",
          ja: "応援歌の結果。カセットテープの下に再生ボタンと太鼓・拍手・歓声のボタン",
          zh: "应援曲结果：磁带图下方是播放按钮和鼓、掌声、呐喊按钮",
        }),
      },
      {
        title: { ko: "직접 찍는 소인", en: "Stamp your own postmark", ja: "自分で押す消印", zh: "亲手盖邮戳" },
        body: {
          ko: "처음 팬이 된 날을 들려주면 그날이 우표가 돼요. 결과를 읽기만 하지 않고 만져서 완성해요.",
          en: "Tell it about the day you became a fan and that day becomes a stamp. You finish the result by hand, not just by reading.",
          ja: "初めてファンになった日を話すと、その日が切手になります。結果は読むだけでなく、触って完成させます。",
          zh: "说说你成为球迷的那一天，它就会变成一枚邮票。结果不只是阅读，还要亲手完成。",
        },
        shot: phone("/shots/fan-lab/stamp.webp", {
          ko: "팬이 된 날 결과. 우표가 붙은 봉투와 소인 찍기 버튼",
          en: "The day you became a fan: a stamped envelope and a postmark button",
          ja: "ファンになった日の結果。切手の貼られた封筒と消印を押すボタン",
          zh: "成为球迷那天的结果：贴着邮票的信封和盖邮戳按钮",
        }),
      },
      {
        title: { ko: "공유할 맛 나는 결과", en: "Results worth sharing", ja: "共有したくなる結果", zh: "让人想分享的结果" },
        body: {
          ko: "테스트마다 이름과 그림이 다른 결과가 기다려요. 이미지로 저장하거나 링크로 보낼 수 있어요.",
          en: "Every quiz has its own set of named, illustrated results. Save yours as an image or send it as a link.",
          ja: "テストごとに名前も絵も違う結果が待っています。画像で保存したり、リンクで送ったりできます。",
          zh: "每个测试都有名称和图案各异的结果，可以存成图片，也可以用链接发送。",
        },
        shot: phone("/shots/fan-lab/job.webp", {
          ko: "구단에 취직한다면 결과. '공 던져 주는 배팅볼 투수'라고 적힌 가상 야구단 사원증",
          en: "Club job result: an ID badge from a fictional team reading \"batting practice pitcher\"",
          ja: "球団に就職したらの結果。架空の球団の社員証に「打撃投手」とある",
          zh: "入职球队的结果：虚构球队的工作证，写着“打击练习投手”",
        }),
      },
    ],
    devNote: {
      tools: "TypeScript, Vite, Claude Code",
      idea: {
        ko: "마킹한 선수와 가진 굿즈로, 얼마나가 아니라 어떤 식으로 야구를 좋아하는지 풀어 주는 놀이",
        en: "A game that reads the jersey and goods you own to show how you love baseball, not how much",
        ja: "ユニフォームに入れた選手や持っているグッズから、どれだけではなく、どんなふうに野球が好きかを読み解く遊び",
        zh: "从球衣上印的球员和收藏的周边，解读你如何喜欢棒球，而不是有多喜欢",
      },
      period: { ko: "2026년 12월부터", en: "since December 2026", ja: "2026年12月から", zh: "自2026年12月起" },
    },
    roadmap: [
      { version: "v0.1", state: "done", label: { ko: "마킹 연구실과 첫 테스트들", en: "The jersey lab and the first quizzes", ja: "マーキング研究室と最初のテスト", zh: "球衣研究室与首批测试" } },
      { version: "v0.2", state: "done", label: { ko: "테스트 늘리기, 만지며 노는 결과 화면", en: "More quizzes and hands-on results", ja: "テストの追加と、触って遊ぶ結果画面", zh: "更多测试与可互动的结果页" } },
      { version: "v0.3", state: "doing", label: { ko: "결과 카드에 새 그림 넣기", en: "New artwork for the result cards", ja: "結果カードに新しい絵を入れる", zh: "为结果卡片换上新插画" } },
      { version: "v1.0", state: "next", label: { ko: "이름과 권리 확인 뒤 공개", en: "Release after name and rights checks", ja: "名前と権利を確認してから公開", zh: "确认名称与权利后公开" } },
    ],
  },

  // ───────────────────────── Burnt Sift ─────────────────────────
  {
    id: "duplicate-sorter",
    name: { ko: "Burnt Sift", en: "Burnt Sift", ja: "Burnt Sift", zh: "Burnt Sift" },
    latin: "Burnt Sift",
    status: "dev",
    statusLabel: { ko: "테스트 공개 중", en: "Open beta", ja: "テスト公開中", zh: "公开测试中" },
    kind: { ko: "사진·영상 정리 도구", en: "Photo and video clean-up tool", ja: "写真・動画の整理ツール", zh: "照片与视频整理工具" },
    tagline: {
      ko: "겹친 사진은 한 장만",
      en: "Keep just one of each photo",
      ja: "重なった写真は一枚だけ",
      zh: "重复的照片只留一张",
    },
    oneLine: {
      ko: "겹겹이 쌓인 사진 사이에서, 정말 남길 한 장을 골라 주는 도구",
      en: "A tool that finds the one photo worth keeping in a pile of copies",
      ja: "重なり積もった写真の中から、本当に残す一枚を選んでくれる道具",
      zh: "从层层堆叠的照片里，帮你挑出真正该留下的那一张",
    },
    summary: {
      ko: "사진 폴더를 열면 메신저를 돌고 돌아 남은 사본이 몇 장씩 겹쳐 있어요. PC 폴더를 한 번 훑어 똑같거나 비슷한 사진과 영상을 묶고, 묶음마다 남길 한 장을 까닭과 함께 권해요. 정리한 파일은 바로 지우지 않고 보관 폴더로 옮겨 두니 제자리로 되돌릴 수 있고, 사진은 PC 밖으로 나가지 않아요. PC의 크롬과 엣지에서 바로 쓸 수 있고, 처음이라면 연습용 그림으로 먼저 해 볼 수 있어요.",
      en: "Open a photo folder and you find copies that have been round and round the chat apps. This tool scans a PC folder, groups identical or similar photos and videos, and suggests one to keep in each group, with the reason. Tidied files are not deleted but moved to a holding folder, so you can put them back, and your photos never leave the PC. It runs in Chrome and Edge on a PC, and you can try it on practice images first. Korean only for now.",
      ja: "写真フォルダを開くと、メッセンジャーを巡り巡って残ったコピーが何枚も重なっています。PCのフォルダをひと通り見て、同じものや似た写真・動画をまとめ、グループごとに残す一枚を理由と一緒にすすめます。整理したファイルはすぐに消さず保管フォルダに移すので元に戻せて、写真はPCの外に出ません。PCのChromeとEdgeですぐに使えて、初めてなら練習用の絵で先に試せます。今は韓国語のみです。",
      zh: "打开照片文件夹，总有几张在聊天软件里转来转去留下的副本叠在一起。它会扫描电脑文件夹，把相同或相似的照片和视频归在一起，并为每组推荐该留下的一张，附上理由。整理后的文件不会马上删除，而是移到保管文件夹，可以放回原处；照片不会离开电脑。在电脑的Chrome和Edge中即可使用，第一次可以先用练习图试一试。暂时只有韩语。",
    },
    url: "https://burnt-sift.pages.dev",
    started: { ko: "2026년 12월", en: "December 2026", ja: "2026年12月", zh: "2026年12月" },
    color: { field: "#faeadf", ink: "#2a1a12", accent: "#a83a0b", soft: "#f2d6c5" },
    device: "laptop",
    screen: wide("/shots/duplicate-sorter/main.webp", {
      ko: "Burnt Sift PC 화면. 연습용 그림이 '똑같음' 묶음으로 나뉘고, 묶음마다 한 장에 초록색 '남기기 추천' 표시",
      en: "Burnt Sift on a PC: practice images sorted into identical groups, with the one to keep marked in green in each",
      ja: "Burnt SiftのPC画面。練習用の絵が「同じ」グループに分かれ、グループごとに1枚へ緑の「残すのをおすすめ」の印",
      zh: "Burnt Sift电脑界面：练习图被分成若干“完全相同”的分组，每组有一张以绿色标记为推荐保留",
    }),
    features: [
      {
        title: { ko: "남길 한 장을 권하기", en: "Suggests the one to keep", ja: "残す一枚をすすめる", zh: "推荐留下哪一张" },
        body: {
          ko: "내용이 똑같은 사진과 영상을 묶고 하나만 남기게 골라 둬요. 왜 그 파일인지도 한 줄로 알려 줘요.",
          en: "Identical photos and videos are grouped with all but one pre-selected, and one line explains why that file stays.",
          ja: "中身が同じ写真と動画をまとめ、一つだけ残るように選んでおきます。なぜそのファイルなのかも一行で伝えます。",
          zh: "把内容完全相同的照片和视频归在一起，预先选好只留一个，并用一行字说明理由。",
        },
        shot: phone("/shots/duplicate-sorter/same.webp", {
          ko: "'똑같음' 묶음. 남기기를 추천한 까닭과 연습용 그림",
          en: "An identical group with the reason for the suggestion and practice images",
          ja: "「同じ」グループ。おすすめの理由と練習用の絵",
          zh: "“完全相同”分组：推荐理由与练习图",
        }),
      },
      {
        title: { ko: "겹쳐 놓고 견주기", en: "Lay one over the other", ja: "重ねて見比べる", zh: "叠在一起比较" },
        body: {
          ko: "거의 같은 두 장을 겹치고 선을 밀어 화질을 견줘요. 확대하면 같은 자리를 함께 봐요.",
          en: "Stack two near-identical photos and drag the line to compare quality. Zoom in and both show the same spot.",
          ja: "ほぼ同じ2枚を重ね、線を動かして画質を比べます。拡大すると同じ場所を一緒に見られます。",
          zh: "把两张几乎相同的照片叠放，拖动分割线比较画质。放大时会同时显示同一位置。",
        },
        shot: phone("/shots/duplicate-sorter/compare.webp", {
          ko: "두 장을 겹쳐 놓고 가운데 선을 밀어 비교하는 화면",
          en: "Two images overlaid with a draggable line in the middle",
          ja: "2枚を重ね、中央の線を動かして比べる画面",
          zh: "两张图叠放，拖动中间分割线比较的界面",
        }),
      },
      {
        title: { ko: "정리는 사람이 누를 때만", en: "Nothing moves until you say so", ja: "整理は人が押した時だけ", zh: "只有你点了才会整理" },
        body: {
          ko: "찾기만 해서는 아무것도 옮기지 않아요. 비슷하기만 한 사진은 미리 골라 두지 않고, 마지막 정리는 되돌릴 수 있어요.",
          en: "Searching alone never moves a file. Photos that are only similar are never pre-selected, and the last clean-up can be undone.",
          ja: "探すだけでは何も動かしません。似ているだけの写真は先に選んでおかず、最後の整理は元に戻せます。",
          zh: "仅仅查找不会移动任何文件。只是相似的照片不会预先勾选，最近一次整理可以还原。",
        },
        shot: phone("/shots/duplicate-sorter/near.webp", {
          ko: "'거의 같음' 묶음. 정리할 파일을 사람이 직접 고르는 칸",
          en: "A nearly identical group, with checkboxes left for the user to tick",
          ja: "「ほぼ同じ」グループ。整理するファイルを人が選ぶ欄",
          zh: "“几乎相同”分组：由用户自己勾选要整理的文件",
        }),
      },
    ],
    devNote: {
      tools: "TypeScript, Vite, Claude Code",
      idea: {
        ko: "사진을 인터넷에 올리지 않고, 가장 좋은 한 장만 남기고 한 번에 정리하기",
        en: "Keep the best one and clear the rest in one go, without uploading a single photo",
        ja: "写真をネットに上げずに、いちばん良い一枚だけを残して一度に整理する",
        zh: "不把照片上传到网络，只留下最好的一张，一次整理完",
      },
      period: { ko: "2026년 12월부터", en: "since December 2026", ja: "2026年12月から", zh: "自2026年12月起" },
    },
    roadmap: [
      { version: "v0.1", state: "done", label: { ko: "똑같은 파일 찾기, 정리와 되돌리기", en: "Find identical files, clean up, undo", ja: "同じファイル探し、整理と元に戻す", zh: "查找相同文件、整理与还原" } },
      { version: "v0.2", state: "done", label: { ko: "비슷한 사진, 일부가 같은 영상, HEIC 사진", en: "Similar photos, partly matching videos, HEIC", ja: "似た写真、一部が同じ動画、HEIC写真", zh: "相似照片、部分相同的视频、HEIC照片" } },
      { version: "v0.3", state: "doing", label: { ko: "실제 사진 폴더로 시험하기", en: "Trying it on real photo folders", ja: "実際の写真フォルダで試す", zh: "用真实照片文件夹测试" } },
      { version: "v0.4", state: "done", label: { ko: "이름을 정하고 새 화면으로 테스트 공개", en: "New name, new look, open beta", ja: "名前を決め、新しい画面でテスト公開", zh: "确定名称，以新界面公开测试" } },
      { version: "v1.0", state: "next", label: { ko: "PC판 정식 공개", en: "Full release of the PC version", ja: "PC版の正式公開", zh: "电脑版正式发布" } },
      { version: "v1.1", state: "next", label: { ko: "안드로이드 앱", en: "Android app", ja: "Androidアプリ", zh: "安卓应用" } },
    ],
  },

  // ───────────────────────── 카와이즈 ─────────────────────────
  {
    id: "kawise",
    name: { ko: "카와이즈", en: "Kawise", ja: "カワイズ", zh: "Kawise" },
    latin: "Kawise",
    status: "dev",
    statusLabel: { ko: "테스트 공개 중", en: "Open beta", ja: "テスト公開中", zh: "公开测试中" },
    kind: { ko: "자동차 구매 전 비교 도구", en: "Pre-purchase car comparison tool", ja: "車の購入前比較ツール", zh: "购车前对比工具" },
    tagline: {
      ko: "계약하기 전에, 차부터 비교",
      en: "Compare the cars before you sign",
      ja: "契約する前に、まず車を比べる",
      zh: "签约之前，先把车比清楚",
    },
    oneLine: {
      ko: "차를 계약하기 직전, 세금·검사·법규·리콜을 나란히 본다",
      en: "Taxes, inspections, road rules and recalls side by side, right before you sign",
      ja: "契約の直前に、税金・車検・法規・リコールを並べて見る",
      zh: "签约前一刻，把税费、年检、法规和召回并排来看",
    },
    summary: {
      ko: "국산차와 수입차를 함께 담아, 한국 기준의 자동차세·취득세, 정기검사 주기, 고속도로 1차로 통행, 리콜 이력을 한 표로 비교해요. 숫자마다 출처와 확인한 날짜가 붙고, 공식 출처로 확인하지 못한 값은 채워 넣지 않고 '미확인'으로 둬요. 아직 개발 중인 시험판이라 자료가 비어 있는 차가 많고, 계약 전에는 꼭 직접 확인해야 하는 참고용이에요.",
      en: "Pick Korean and imported cars and compare Korean vehicle and acquisition taxes, inspection intervals, highway lane 1 (passing lane) rules and recall history in one table. Figures carry their source and the date they were checked, and anything not confirmed by an official source stays marked \"unverified\" instead of being filled in. It is a preview still in development, with many cars missing data, for reference only. Korean only for now.",
      ja: "国産車も輸入車も一緒に選び、韓国の自動車税・取得税、定期検査の周期、高速道路の第1車線の通行ルール、リコール履歴を一つの表で比べます。数字には出典と確認日が付き、公式の出典で確認できない値は埋めずに「未確認」のままにします。まだ開発中の試験版でデータのない車も多く、参考用です。今は韓国語のみです。",
      zh: "把韩国国产车和进口车放在一起，在一张表里对比韩国的汽车税、购置税、定期检验周期、高速公路第一车道通行规定和召回记录。数字附有出处和核实日期，无法用官方来源确认的数值不会填写，而是标为“未确认”。目前仍是开发中的试用版，不少车型还缺少数据，仅供参考。暂时只有韩语。",
    },
    url: "https://kawise.pages.dev",
    started: { ko: "2026년 12월", en: "December 2026", ja: "2026年12月", zh: "2026年12月" },
    color: { field: "#e8effc", ink: "#141b29", accent: "#1a63d8", soft: "#d9e5fa" },
    device: "phone",
    screen: phone("/shots/kawise/compare.webp", {
      ko: "카와이즈 비교 화면. 타스만과 쏘렌토의 법적 차종, 고속도로 1차로, 검사 주기, 자동차세, 취득세율이 나란히 놓인 표",
      en: "Kawise comparison table: legal class, highway lane 1 rule, inspection interval, vehicle tax and acquisition tax rate for the Tasman and Sorento side by side",
      ja: "カワイズの比較画面。タスマンとソレントの法的な車種、高速道路の第1車線、検査周期、自動車税、取得税率が並んだ表",
      zh: "Kawise 对比页面：Tasman 与 Sorento 的法定车型、高速公路第一车道、检验周期、汽车税和购置税率并排列出",
    }),
    features: [
      {
        title: { ko: "세대까지 골라 담기", en: "Pick the exact generation", ja: "世代まで選んで入れる", zh: "精确到代际来选车" },
        body: {
          ko: "브랜드, 차종, 세대 순서로 고르거나 이름으로 찾아요. 담은 차들은 링크 하나로 그대로 보낼 수 있어요.",
          en: "Go from brand to model to generation, or search by name. Share your whole shortlist with a single link.",
          ja: "ブランド、車種、世代の順に選ぶか、名前で検索します。選んだ車はリンク一つでそのまま送れます。",
          zh: "按品牌、车型、代际依次选择，或直接搜索名称。选好的车可以用一个链接原样分享。",
        },
        shot: phone("/shots/kawise/home.webp", {
          ko: "카와이즈 첫 화면. 상황별로 고르는 네 가지 시작 칸과 아래의 비교함",
          en: "Kawise home: four starting points by situation, with the compare basket below",
          ja: "カワイズのトップ画面。状況別の四つの入り口と、下に比較ボックス",
          zh: "Kawise 首页：按情况选择的四个入口，下方是对比栏",
        }),
      },
      {
        title: { ko: "살 때와 탈 때의 비용", en: "The cost to buy and to keep", ja: "買う時と乗る間の費用", zh: "买车与养车的费用" },
        body: {
          ko: "1년 자동차세와 취득세를 나란히 보고, 3·5·10년 동안 낼 자동차세도 더해 봐요. 주행거리와 기름값을 넣으면 연료비도 나와요.",
          en: "See yearly vehicle tax and acquisition tax side by side, then the vehicle tax added up over 3, 5 or 10 years. Enter your mileage and a fuel price for a fuel estimate.",
          ja: "1年の自動車税と取得税を並べて見て、3・5・10年分の自動車税も合計できます。走行距離と燃料単価を入れると燃料費も出ます。",
          zh: "并排查看一年的汽车税和购置税，再累计3、5、10年的汽车税。输入行驶里程和油价还能估算燃料费。",
        },
        shot: phone("/shots/kawise/cost.webp", {
          ko: "비교 결과의 세금 부분. 두 차의 1년 자동차세와 취득세",
          en: "The tax part of the comparison: yearly vehicle tax and acquisition tax for two cars",
          ja: "比較結果の税金部分。2台の1年の自動車税と取得税",
          zh: "对比结果的税费部分：两辆车一年的汽车税与购置税",
        }),
      },
      {
        title: { ko: "계약 전 매물 점검", en: "Check the car before signing", ja: "契約前の車両チェック", zh: "签约前检查车源" },
        body: {
          ko: "연식과 가격을 넣어 과세 기준선과 견줘 보고, 공표된 리콜과 무상수리, 자주 알려진 고장을 체크리스트로 봐요. 리콜 자료가 없는 차는 '없음'이 아니라 '미확인'으로 알려 줘요.",
          en: "Enter the year and price to compare with the tax base value, then go through published recalls, free repairs and known faults as a checklist. A car with no recall data is shown as \"unverified\", never as \"none\".",
          ja: "年式と価格を入れて課税基準額と比べ、公表されたリコールや無償修理、よく知られた故障をチェックリストで確認します。リコールの資料がない車は「なし」ではなく「未確認」と表示します。",
          zh: "输入年份和价格，与计税基准价对比，再按清单查看已公布的召回、免费维修和常见故障。没有召回数据的车会显示“未确认”，而不是“无”。",
        },
        shot: phone("/shots/kawise/inspect.webp", {
          ko: "매물 점검 화면. 차와 연식, 주행거리, 매물 가격을 넣는 칸",
          en: "Inspection screen: fields for the car, year, mileage and asking price",
          ja: "車両チェック画面。車種、年式、走行距離、価格の入力欄",
          zh: "车源检查页面：车型、年份、里程和报价的输入框",
        }),
      },
    ],
    devNote: {
      tools: "TypeScript, Vite, Claude Code, GitHub Actions, Cloudflare",
      idea: {
        ko: "차를 산 뒤가 아니라 계약서에 도장을 찍기 직전만 돕는 도구. 모르는 숫자는 지어내지 않고 모른다고 말하기",
        en: "A tool for the moment right before you sign, not for after you buy. When a number is unknown, it says so instead of guessing",
        ja: "買った後ではなく、契約書に印を押す直前だけを助ける道具。わからない数字は作らず、わからないと伝える",
        zh: "只帮助签约前那一刻、而不是买车之后的工具。不知道的数字就说不知道，绝不编造",
      },
      period: { ko: "2026년 12월부터", en: "since December 2026", ja: "2026年12月から", zh: "自2026年12月起" },
    },
    roadmap: [
      { version: "v0.1", state: "done", label: { ko: "픽업트럭 법규·세금 비교와 보유 타임라인", en: "Pickup truck rules and taxes, and an ownership timeline", ja: "ピックアップトラックの法規・税金比較と保有タイムライン", zh: "皮卡法规、税费对比与持有时间线" } },
      { version: "v0.2", state: "done", label: { ko: "수입차까지 넓히고 다섯 탭으로 다시 짓기", en: "Imported cars and a rebuilt five-tab layout", ja: "輸入車まで広げ、五つのタブに作り直し", zh: "扩展到进口车，重建为五个标签页" } },
      { version: "v0.3", state: "done", label: { ko: "시험판 올리기", en: "Preview build online", ja: "試験版を公開", zh: "上线试用版" } },
      { version: "v0.4", state: "doing", label: { ko: "비어 있는 리콜·가격 자료 채우기", en: "Filling in missing recall and price data", ja: "足りないリコール・価格データの補充", zh: "补全缺失的召回与价格数据" } },
      { version: "v1.0", state: "next", label: { ko: "검색에도 나오는 정식 공개", en: "Full public release", ja: "正式公開", zh: "正式公开" } },
    ],
  },

  // ───────────────────────── 프리즘 (폴더 이름: 그라운드 뉴스) ─────────────────────────
  // 화면 그림의 제목과 언론사는 모두 지어낸 예시입니다. 실제 기사로 바꾸지 마세요. 뉴스서비스 등록을 확인하기 전에는 주소를 달지 않습니다.
  {
    id: "prism",
    name: { ko: "프리즘", en: "Prism", ja: "プリズム", zh: "Prism" },
    latin: "Prism",
    status: "dev",
    statusLabel: { ko: "준비 중", en: "In preparation", ja: "準備中", zh: "筹备中" },
    kind: { ko: "뉴스 비교 서비스", en: "News comparison service", ja: "ニュース比較サービス", zh: "新闻对比服务" },
    tagline: {
      ko: "같은 일 다른 말",
      en: "Same story, other words",
      ja: "同じ出来事、違う言葉",
      zh: "同一件事，不同说法",
    },
    oneLine: {
      ko: "같은 일을 두고도 언론마다 앞세우는 말이 달라요. 그 말들을 나란히 놓고 봐요",
      en: "Every outlet leads with different words for the same event. See those words side by side",
      ja: "同じ出来事でも、メディアごとに前に出す言葉は違います。その言葉を並べて見ます",
      zh: "同一件事，每家媒体突出的说法都不同。把这些说法并排来看",
    },
    summary: {
      ko: "빛이 프리즘을 지나면 여러 색으로 나뉘듯, 같은 소식도 언론마다 다른 빛깔로 전해져요. 국내외 언론의 기사 제목을 모아 같은 사건끼리 나란히 놓고, 누가 들어와도 같은 소식을 보여 줘요. 본문 대신 원래 제목과 원문으로 가는 길만 걸고, 담지 못한 언론이 있으면 그 사실도 적어 둬요. 기계가 묶어서 틀릴 때도 있어요. 공개를 준비하는 중이고, 여기 있는 화면의 제목과 언론사는 지어낸 예시예요.",
      en: "Just as light splits into colours through a prism, the same news takes on a different shade in each outlet. Prism gathers headlines from Korea and abroad, lines up those about the same event, and shows everyone the same stories. It carries only original headlines and links, not article text, and says so when an outlet is missing. Grouping is automatic and can be wrong. It is still being prepared for release, and the headlines and outlets in these screens are made up. Korean only for now.",
      ja: "光がプリズムを通ると色に分かれるように、同じ知らせもメディアごとに違う色で伝わります。国内外の記事の見出しを集めて同じ出来事ごとに並べ、誰が開いても同じ知らせを見せます。本文は載せず、元の見出しと原文へのリンクだけを置き、入っていないメディアがあればそのことも書いておきます。機械がまとめるので間違うこともあります。公開の準備中で、ここにある画面の見出しとメディアは架空の例です。今は韓国語のみです。",
      zh: "就像光穿过棱镜会分成多种颜色，同一则消息在每家媒体笔下也有不同色彩。Prism收集韩国国内外的新闻标题，把同一事件的标题并排放在一起，谁打开看到的都是同样的消息。不放正文，只放原标题和原文链接；有未收录的媒体也会如实写明。归类由机器完成，有时会出错。目前正在筹备公开，这里画面中的标题和媒体都是虚构示例，暂时只有韩语。",
    },
    started: { ko: "2026년 12월", en: "December 2026", ja: "2026年12月", zh: "2026年12月" },
    color: { field: "#1f4f55", ink: "#eef5f4", accent: "#a5dbd4", soft: "#2b6067" },
    device: "laptop",
    screen: wide("/shots/prism/main.webp", {
      ko: "프리즘 첫 화면. 지어낸 예시 이슈마다 다룬 국내외 언론사 수와 나라 수가 적혀 있음",
      en: "Home screen with made-up example stories, each showing how many Korean and foreign outlets and countries covered it",
      ja: "トップ画面。架空の例の話題ごとに、扱った国内外のメディア数と国の数が書かれている",
      zh: "首页：每条虚构示例议题都标出报道它的国内外媒体数和国家数",
    }),
    features: [
      {
        title: { ko: "함께 전한 것, 다르게 적은 것", en: "What they share, where they differ", ja: "共に伝えたこと、違って書いたこと", zh: "共同之处与不同之处" },
        body: {
          ko: "여러 언론의 제목에 함께 나온 말과 서로 다르게 적은 수를 나눠 보여 줘요. 여러 곳이 전했다고 꼭 사실이라고 하지는 않아요.",
          en: "Words shared across headlines and figures that disagree are shown apart. Being widely reported is never presented as proof.",
          ja: "複数の見出しに共通する言葉と、食い違う数字を分けて見せます。多くが伝えたから事実だ、とは言いません。",
          zh: "分开显示各家标题共有的词和互相矛盾的数字。不会因为多家报道就说它一定是事实。",
        },
        shot: phone("/shots/prism/issue.webp", {
          ko: "지어낸 예시 이슈 화면. 함께 전한 것과 서로 다르게 적은 수",
          en: "A made-up example story: what outlets share and the figures that differ",
          ja: "架空の例の話題画面。共に伝えたことと食い違う数字",
          zh: "虚构示例议题：共同报道的内容与不一致的数字",
        }),
      },
      {
        title: { ko: "누가 어떻게 썼나", en: "Who wrote it, and how", ja: "誰がどう書いたか", zh: "谁写的，怎么写的" },
        body: {
          ko: "언론사마다 제목 하나씩, 나라별로 나란히 놓아요. 제목을 누르면 원래 기사로 가요.",
          en: "One headline per outlet, lined up by country. Tap a headline to go to the original article.",
          ja: "メディアごとに見出しを一つずつ、国別に並べます。見出しを押すと元の記事に移ります。",
          zh: "每家媒体一条标题，按国家并排列出。点击标题即可前往原文。",
        },
        shot: phone("/shots/prism/who.webp", {
          ko: "가상 언론사들의 예시 제목을 나라별로 늘어놓은 목록",
          en: "Example headlines from fictional outlets, listed by country",
          ja: "架空のメディアの見出し例を国別に並べた一覧",
          zh: "按国家列出的虚构媒体示例标题",
        }),
      },
      {
        title: { ko: "국내에서 적게 다룬 소식", en: "Stories Korea barely covered", ja: "国内であまり扱われなかった知らせ", zh: "韩国国内较少报道的消息" },
        body: {
          ko: "여러 나라가 다뤘지만 모은 자료 안에서 국내 언론이 한 곳 이하였던 소식을 따로 모아요.",
          en: "A separate list for stories covered in several countries but by one Korean outlet or none in the collected data.",
          ja: "多くの国が扱ったのに、集めた資料の中で韓国のメディアが1社以下だった知らせを別に集めます。",
          zh: "单独收集多国都有报道、但在所收集资料中韩国媒体不超过一家的消息。",
        },
        shot: phone("/shots/prism/less.webp", {
          ko: "국내에서 적게 다룬 소식 화면. 지어낸 영어 제목 세 개",
          en: "The barely covered list with three made-up English headlines",
          ja: "国内であまり扱われなかった知らせの画面。架空の英語の見出し三つ",
          zh: "国内较少报道的消息页面：三条虚构的英文标题",
        }),
      },
    ],
    devNote: {
      tools: "Python, GDELT, Claude Code",
      idea: {
        ko: "누가 들어와도 같은 화면이 나오고, 끝까지 읽을 수 있는 뉴스",
        en: "News that looks the same for everyone and that you can actually finish reading",
        ja: "誰が開いても同じ画面で、最後まで読み切れるニュース",
        zh: "谁打开都是同样的画面，而且能读到底的新闻",
      },
      period: { ko: "2026년 12월부터", en: "since December 2026", ja: "2026年12月から", zh: "自2026年12月起" },
    },
    roadmap: [
      { version: "v0.1", state: "done", label: { ko: "기사 제목을 모아 같은 일끼리 묶기", en: "Gather headlines and group them by event", ja: "見出しを集めて同じ出来事ごとにまとめる", zh: "收集标题并按事件归类" } },
      { version: "v0.2", state: "done", label: { ko: "정해진 시각에 자동으로 새로 만들기", en: "Automatic scheduled updates", ja: "決まった時刻の自動更新", zh: "定时自动更新" } },
      { version: "v0.3", state: "doing", label: { ko: "잘못 묶이는 이슈 줄이기", en: "Fewer wrongly grouped stories", ja: "間違ってまとまる話題を減らす", zh: "减少归类错误" } },
      { version: "v1.0", state: "next", label: { ko: "등록과 이용 조건 확인 뒤 공개 결정", en: "Decide on release after registration and terms checks", ja: "登録と利用条件を確認してから公開を決める", zh: "确认登记与使用条件后决定是否公开" } },
    ],
  },

  // ───────────────────────── 삼국지 3부작 ─────────────────────────
  {
    id: "sangokushi",
    name: { ko: "삼국지 3부작", en: "Three Kingdoms Trilogy", ja: "三国志 三部作", zh: "三国志三部曲" },
    latin: "Three Kingdoms Trilogy",
    status: "dev",
    statusLabel: { ko: "테스트 공개 중", en: "Open beta", ja: "テスト公開中", zh: "公开测试中" },
    kind: { ko: "역사 전략 게임 시리즈", en: "Historical strategy game series", ja: "歴史戦略ゲームシリーズ", zh: "历史策略游戏系列" },
    tagline: {
      ko: "하나의 시대, 세 가지 게임",
      en: "One era, three games",
      ja: "ひとつの時代、三つのゲーム",
      zh: "一个时代，三款游戏",
    },
    oneLine: {
      ko: "군주로, 지도 위에서, 한 사람의 장수로",
      en: "As a ruler, across the map, as one general",
      ja: "君主として、地図の上で、一人の武将として",
      zh: "作为君主，在地图之上，作为一名武将",
    },
    summary: {
      ko: "190년 반동탁연합에서 출발하는 전략 게임 세 편이에요. 같은 시대를 도시를 키우는 군주로, 대륙 지도를 칠하는 군주로, 그리고 한 사람의 장수로 세 번 다르게 살아 봐요. 역사 사실만 함께 쓰고 능력치와 규칙, 화면은 게임마다 따로 만들어요.",
      en: "Three strategy games that all begin with the coalition against Dong Zhuo in 190. You live the same era three ways: as a ruler growing cities, as a ruler painting a continental map, and as a single general. Only the historical record is shared; stats, rules and screens are built separately for each game.",
      ja: "190年の反董卓連合から始まる戦略ゲーム三作です。同じ時代を、都市を育てる君主として、大陸の地図を塗る君主として、そして一人の武将として、三通りに生きます。共有するのは史実だけで、能力値もルールも画面もゲームごとに作ります。",
      zh: "三款都是从190年反董卓联盟开始的策略游戏。同一个时代，以三种方式经历：作为经营城池的君主，作为涂满大陆地图的君主，以及作为一名武将。只共用史实，能力值、规则和画面都为每款游戏单独制作。",
    },
    url: "https://samguk-classic.rodrop.workers.dev",
    started: { ko: "2026년 11월", en: "November 2026", ja: "2026年11月", zh: "2026年11月" },
    color: { field: "#141a16", ink: "#ece4cc", accent: "#d8be7e", soft: "#22362d" },
    device: "laptop",
    screen: wide("/shots/sangokushi/classic-strategy.webp", {
      ko: "삼국지: 군웅 전략 화면. 왼쪽은 세력 색으로 칠한 지도, 오른쪽은 낙양의 수치와 소속 무장 표",
      en: "Warlords strategy screen: a map painted in faction colours on the left, Luoyang's figures and officers on the right",
      ja: "群雄の戦略画面。左に勢力色で塗った地図、右に洛陽の数値と所属武将の表",
      zh: "群雄战略画面：左侧是按势力上色的地图，右侧是洛阳的数值与所属武将表",
    }),
    features: [],
    series: [
      {
        id: "classic",
        numeral: "I",
        name: { ko: "삼국지: 군웅", en: "Warlords", ja: "三国志：群雄", zh: "三国志：群雄" },
        latin: "Warlords",
        tagline: {
          ko: "도시를 고르고, 장수에게 한 달 한 명령",
          en: "Pick a city, give each officer one order a month",
          ja: "都市を選び、武将に月ひとつの命令",
          zh: "选一座城，每位武将每月一道命令",
        },
        summary: {
          ko: "90년대 전략 게임처럼 군주가 되어 도시를 하나씩 키워요. 무장 한 명은 한 달에 명령 하나만 받을 수 있어서, 부족한 인재를 어디에 쓸지가 가장 큰 고민이에요. 침공하면 따로 열리는 육각 칸 전장에서 싸우고, 천하통일까지 10~20시간을 목표로 해요.",
          en: "Like the strategy games of the 1990s, you rule and grow your cities one by one. Each officer takes only one order a month, so deciding where to spend scarce talent is the core dilemma. Invasions open a separate hex battlefield, and a full unification is meant to take 10 to 20 hours.",
          ja: "90年代の戦略ゲームのように、君主として都市をひとつずつ育てます。武将は月に一つしか命令を受けられないので、足りない人材をどこに使うかが一番の悩みどころ。侵攻すると別のヘックス戦場が開き、天下統一まで10〜20時間を目指します。",
          zh: "像90年代的策略游戏一样，作为君主逐一经营城池。每位武将每月只能接一道命令，稀缺的人才用在哪里是最大的难题。出兵会进入独立的六角格战场，统一天下的目标时长为10到20小时。",
        },
        statusLabel: { ko: "개발 중", en: "In development", ja: "開発中", zh: "开发中" },
        facts: {
          role: { ko: "군주", en: "Ruler", ja: "君主", zh: "君主" },
          time: { ko: "한 달에 한 턴", en: "One turn a month", ja: "月に1ターン", zh: "每月一回合" },
          stage: { ko: "도시 30곳을 잇는 지도와 도시 창", en: "A map of 30 linked cities and a city panel", ja: "30都市を結ぶ地図と都市パネル", zh: "连接30座城的地图与城市面板" },
        },
        features: [
          {
            title: { ko: "도시 창 하나로 다스린다", en: "Rule from one city panel", ja: "都市パネルひとつで治める", zh: "一个城市面板治理天下" },
            body: {
              ko: "지도에서 도시를 누르면 인구, 금, 병사와 소속 무장이 한 화면에 펼쳐져요. 아래에는 내정, 군사, 인사, 외교, 계략 다섯 갈래 명령이 늘 있어요.",
              en: "Click a city and its population, gold, troops and officers open on one screen. Below sit five command groups: domestic, military, personnel, diplomacy and schemes.",
              ja: "地図で都市を押すと、人口、金、兵士、所属武将が一画面に。下には内政、軍事、人事、外交、計略の五つの命令がいつも並びます。",
              zh: "在地图上点一座城，人口、金钱、兵力和所属武将都在一个画面展开。下方始终有内政、军事、人事、外交、计略五类命令。",
            },
            shot: wide("/shots/sangokushi/classic-strategy.webp", {
              ko: "군웅 전략 메인 화면", en: "Warlords main strategy screen", ja: "群雄の戦略メイン画面", zh: "群雄战略主画面",
            }),
          },
          {
            title: { ko: "실행 전에 결과를 본다", en: "See the result before you act", ja: "実行前に結果を見る", zh: "执行前先看结果" },
            body: {
              ko: "명령을 맡길 무장을 고르면 그 일에 필요한 능력 열이 밝아지고, 오를 수치와 성공률이 미리 나와요.",
              en: "Choose who carries out an order and the relevant stat column lights up, with the expected gains and success rate shown in advance.",
              ja: "命令を任せる武将を選ぶと、必要な能力の列が明るくなり、上がる数値と成功率が先に表示されます。",
              zh: "选择执行命令的武将时，相关能力列会亮起，并提前显示提升数值和成功率。",
            },
            shot: wide("/shots/sangokushi/classic-command.webp", {
              ko: "개간 명령 대화상자와 예상 결과", en: "Farming order dialog with expected result", ja: "開墾命令のダイアログと予想結果", zh: "开垦命令对话框与预计结果",
            }),
          },
          {
            title: { ko: "육각 칸 전장", en: "Hex battlefields", ja: "ヘックス戦場", zh: "六角格战场" },
            body: {
              ko: "출진하면 산, 숲, 강, 성벽이 있는 전장이 따로 열려요. 보병, 기병, 궁병이 서로 물고 물리고, 무력이 비슷하면 일기토를 걸 수 있어요.",
              en: "Marching out opens a separate battlefield of mountains, forests, rivers and walls. Infantry, cavalry and archers counter one another, and evenly matched officers can duel.",
              ja: "出陣すると、山、森、川、城壁のある戦場が別に開きます。歩兵、騎兵、弓兵が三すくみになり、武力が近ければ一騎打ちを挑めます。",
              zh: "出兵后会打开有山、林、河、城墙的独立战场。步兵、骑兵、弓兵相互克制，武力相近时还能发起单挑。",
            },
            shot: wide("/shots/sangokushi/classic-battle.webp", {
              ko: "육각 칸 전장과 선택한 부대", en: "Hex battlefield with the selected unit", ja: "ヘックス戦場と選択中の部隊", zh: "六角格战场与选中的部队",
            }),
          },
        ],
      },
      {
        id: "monarch",
        numeral: "II",
        name: { ko: "삼국지: 판도", en: "Dominion", ja: "三国志：版図", zh: "三国志：版图" },
        latin: "Dominion",
        tagline: {
          ko: "대륙 지도를 칠하며 천하를 움직인다",
          en: "Move the realm by painting the continent",
          ja: "大陸の地図を塗り、天下を動かす",
          zh: "涂满大陆地图，撼动天下",
        },
        summary: {
          ko: "화면 전체가 지형 지도예요. 약 180개 지역을 세력 색으로 칠하고, 열흘 단위로 모든 세력이 동시에 움직여요. 내정은 태수에게 맡기고, 부대에는 목표점과 도착한 뒤 할 일만 정해 주면 보급선을 따라 알아서 행군해요.",
          en: "The whole screen is a terrain map. Around 180 regions are painted in faction colours, and every faction moves at once in ten-day steps. Governors run domestic affairs, and armies march along their supply lines once you set a destination and what to do on arrival.",
          ja: "画面全体が地形図です。約180の地域を勢力色で塗り、10日単位ですべての勢力が同時に動きます。内政は太守に任せ、部隊には目標地点と到着後の行動だけを決めれば、補給線に沿って進軍します。",
          zh: "整个画面就是地形图。约180个地区按势力上色，所有势力以十天为单位同时行动。内政交给太守，部队只需设定目标点和到达后的行动，就会沿补给线自行进军。",
        },
        statusLabel: { ko: "화면 설계 완료", en: "Screens designed", ja: "画面設計済み", zh: "画面设计完成" },
        facts: {
          role: { ko: "군주", en: "Ruler", ja: "君主", zh: "君主" },
          time: { ko: "열흘마다 모두 동시에", en: "Everyone at once, every ten days", ja: "10日ごとに全勢力同時", zh: "每十天全体同时行动" },
          stage: { ko: "지역 약 180개의 지형 지도", en: "A terrain map of about 180 regions", ja: "約180地域の地形図", zh: "约180个地区的地形图" },
        },
        features: [
          {
            title: { ko: "지도가 주인공", en: "The map is the star", ja: "主役は地図", zh: "地图是主角" },
            body: {
              ko: "작전 패널은 반투명 유리처럼 지도 위에 떠 있고, 언제든 접어 지도만 볼 수 있어요. 확대할수록 지명과 숫자가 늘어나요.",
              en: "Operation panels float over the map like frosted glass and fold away anytime. Zoom in and place names and numbers appear.",
              ja: "作戦パネルはすりガラスのように地図の上に浮かび、いつでも畳めます。拡大するほど地名と数字が増えます。",
              zh: "作战面板像磨砂玻璃一样浮在地图上，随时可以收起。放大后会显示更多地名和数字。",
            },
            shot: wide("/shots/sangokushi/monarch-map.webp", {
              ko: "세력 색으로 칠한 작전 지도", en: "Operations map painted in faction colours", ja: "勢力色で塗った作戦地図", zh: "按势力上色的作战地图",
            }),
          },
          {
            title: { ko: "목표점만 찍는 출진", en: "March by setting a target", ja: "目標地点を決めるだけの出陣", zh: "只需设定目标的出兵" },
            body: {
              ko: "지도에서 목표점을 누르고 도착 후 행동을 고르면 끝이에요. 지나갈 길과 보급선, 걸리는 날짜가 먼저 보여요.",
              en: "Tap a target on the map and choose what to do on arrival. The route, supply line and days needed are shown first.",
              ja: "地図で目標地点を押し、到着後の行動を選ぶだけ。通る道、補給線、かかる日数が先に見えます。",
              zh: "在地图上点选目标并选择到达后的行动即可。行军路线、补给线和所需天数会先显示出来。",
            },
            shot: wide("/shots/sangokushi/monarch-sortie.webp", {
              ko: "출진 경로와 목표점", en: "March route and target", ja: "出陣経路と目標地点", zh: "出兵路线与目标点",
            }),
          },
          {
            title: { ko: "사람을 앉히는 시정", en: "Govern by placing people", ja: "人を据える市政", zh: "安排人选的施政" },
            body: {
              ko: "도시마다 태수와 담당관을 조직도에 앉히면 내정이 자동으로 돌아가요. 누구를 어디에 둘지가 곧 정책이에요.",
              en: "Seat a governor and officials on each city's chart and domestic affairs run themselves. Who goes where is the policy.",
              ja: "都市ごとに太守と担当官を組織図に配置すれば、内政は自動で回ります。誰をどこに置くかがそのまま政策です。",
              zh: "在每座城的组织图上安排太守和各职官员，内政就会自动运转。谁放在哪里，就是政策本身。",
            },
            shot: wide("/shots/sangokushi/monarch-org.webp", {
              ko: "진류의 시정 조직도", en: "Chenliu's administration chart", ja: "陳留の市政組織図", zh: "陈留的施政组织图",
            }),
          },
        ],
      },
      {
        id: "general",
        numeral: "III",
        name: { ko: "삼국지: 열전", en: "Biographies", ja: "三国志：列伝", zh: "三国志：列传" },
        latin: "Biographies",
        tagline: {
          ko: "군주가 아닌, 한 사람의 장수로",
          en: "Not a ruler, but one general",
          ja: "君主ではなく、一人の武将として",
          zh: "不是君主，而是一名武将",
        },
        summary: {
          ko: "플레이어는 군주가 아니라 무장 한 명이에요. 무대 위 대화 장면에서 말을 고르면 가운데 걸린 상관도의 친분이 바뀌고, 한 달에 행동 세 번으로 임무와 교류, 수련을 골라요. 다른 세력의 사정은 소문으로만 들려요.",
          en: "You are not the ruler but a single officer. Choose your words in stage-like dialogue scenes and the relationship web hanging centre-stage shifts. Each month you spend three actions on missions, bonds or training, and news from other factions reaches you only as rumour.",
          ja: "プレイヤーは君主ではなく武将一人。舞台の会話場面で言葉を選ぶと、中央の相関図の親密度が変わり、月に3回の行動で任務、交流、修練を選びます。他勢力の事情は噂でしか届きません。",
          zh: "玩家不是君主，而是一名武将。在舞台般的对话场景中选择台词，中央的关系图里的亲密度就会变化。每月有三次行动，可选任务、交往或修炼。其他势力的消息只能通过传闻得知。",
        },
        statusLabel: { ko: "화면 설계 완료", en: "Screens designed", ja: "画面設計済み", zh: "画面设计完成" },
        facts: {
          role: { ko: "무장 한 사람", en: "One officer", ja: "武将一人", zh: "一名武将" },
          time: { ko: "한 달에 행동 세 번", en: "Three actions a month", ja: "月に3回の行動", zh: "每月三次行动" },
          stage: { ko: "무대 장면과 상관도", en: "Stage scenes and a relationship web", ja: "舞台の場面と相関図", zh: "舞台场景与关系图" },
        },
        features: [
          {
            title: { ko: "무대 한가운데 상관도", en: "Relationships at centre stage", ja: "舞台の真ん中に相関図", zh: "舞台中央的关系图" },
            body: {
              ko: "말을 고르기 전에 누구와의 친분이 오르고 내리는지 상관도 위에 미리 보여요. 숨겨진 함정은 없어요.",
              en: "Before you choose a line, the web shows whose favour will rise or fall. No hidden traps.",
              ja: "言葉を選ぶ前に、誰との親密度が上下するかが相関図に表示されます。隠れた罠はありません。",
              zh: "选择台词之前，关系图上会先显示与谁的亲密度会升降。没有隐藏的陷阱。",
            },
            shot: wide("/shots/sangokushi/general-scene.webp", {
              ko: "조조와 하후돈의 대화 장면과 상관도", en: "Cao Cao and Xiahou Dun in a scene, with the relationship web", ja: "曹操と夏侯惇の会話場面と相関図", zh: "曹操与夏侯惇的对话场景与关系图",
            }),
          },
          {
            title: { ko: "남의 일은 소문으로", en: "Other news comes as rumour", ja: "他人のことは噂で", zh: "别人的事靠传闻" },
            body: {
              ko: "다른 세력의 움직임은 저잣거리와 나루에서 들은 소문으로 들어와요. 신분이 오를수록 더 멀리까지 들려요.",
              en: "Other factions' moves arrive as rumours heard in markets and at ferries. The higher your rank, the farther you hear.",
              ja: "他勢力の動きは、市場や渡し場で聞いた噂として届きます。身分が上がるほど遠くまで聞こえます。",
              zh: "其他势力的动向以集市和渡口听来的传闻传入。身份越高，听得越远。",
            },
            shot: wide("/shots/sangokushi/general-rumors.webp", {
              ko: "소문첩과 들리는 범위", en: "Rumour book and hearing range", ja: "噂帳と聞こえる範囲", zh: "传闻簿与可听范围",
            }),
          },
          {
            title: { ko: "일기토", en: "Single combat", ja: "一騎打ち", zh: "单挑" },
            body: {
              ko: "연의 속 장면이 갈림길이 되기도 해요. 관우 대신 화웅에게 맞서겠다고 나서면 일기토로 이어져요.",
              en: "Scenes from the novel can become forks. Step up to face Hua Xiong instead of Guan Yu, and it turns into single combat.",
              ja: "演義の場面が分かれ道になることも。関羽の代わりに華雄に立ち向かえば、一騎打ちになります。",
              zh: "演义中的场景也会成为分岔口。若抢在关羽之前迎战华雄，就会进入单挑。",
            },
            shot: wide("/shots/sangokushi/general-duel.webp", {
              ko: "하후돈과 화웅의 일기토", en: "Xiahou Dun duels Hua Xiong", ja: "夏侯惇と華雄の一騎打ち", zh: "夏侯惇与华雄单挑",
            }),
          },
        ],
      },
    ],
    devNote: {
      tools: "React, Vite, TypeScript, Claude Code, IndexedDB",
      idea: {
        ko: "어릴 때 하던 삼국지 전략 게임들이 시대마다 달랐던 재미를, 세 편으로 나눠 직접 만들어 보자",
        en: "Take the different kinds of fun that Three Kingdoms strategy games had across the years, and build them myself as three separate games",
        ja: "昔遊んだ三国志の戦略ゲームが時代ごとに持っていた面白さを、三作に分けて自分で作ってみよう",
        zh: "把小时候玩的三国策略游戏在不同年代各自的乐趣，分成三部亲手做出来",
      },
      period: { ko: "2026년 11월부터", en: "since November 2026", ja: "2026年11月から", zh: "自2026年11月起" },
    },
    roadmap: [
      { version: "v0", state: "done", label: { ko: "3부작 기획과 세 게임의 화면 설계", en: "Trilogy plan and screen design for all three", ja: "三部作の企画と三作の画面設計", zh: "三部曲策划与三款游戏的画面设计" } },
      { version: "C0", state: "done", label: { ko: "군웅 데이터와 뼈대", en: "Warlords: data and skeleton", ja: "群雄：データと骨組み", zh: "群雄：数据与骨架" } },
      { version: "C1", state: "done", label: { ko: "군웅 전략 턴 (내정, 인사, AI, 저장)", en: "Warlords: strategy turns (domestic, personnel, AI, saves)", ja: "群雄：戦略ターン（内政、人事、AI、セーブ）", zh: "群雄：战略回合（内政、人事、AI、存档）" } },
      { version: "C2", state: "done", label: { ko: "군웅 전쟁 (출진, 육각 전장, 포로)", en: "Warlords: war (marching, hex battles, captives)", ja: "群雄：戦争（出陣、ヘックス戦場、捕虜）", zh: "群雄：战争（出兵、六角战场、俘虏）" } },
      { version: "C3·C4", state: "done", label: { ko: "군웅 외교, 계략, 역사 이벤트와 밸런스", en: "Warlords: diplomacy, schemes, historical events and balance", ja: "群雄：外交、計略、歴史イベントとバランス", zh: "群雄：外交、计略、历史事件与平衡" } },
      { version: "1.0", state: "doing", label: { ko: "군웅 천하통일까지 완주", en: "Warlords: playable through to unification", ja: "群雄：天下統一まで完走", zh: "群雄：可一路玩到统一天下" } },
      { version: "II·III", state: "next", label: { ko: "판도, 열전 순서로 개발", en: "Then Dominion, then Biographies", ja: "続いて版図、列伝", zh: "接着开发版图、列传" } },
    ],
  },
  // ───────────────────────── 다이아몬드 ─────────────────────────
  {
    id: "diamond",
    name: { ko: "다이아몬드", en: "Diamond", ja: "ダイヤモンド", zh: "钻石" },
    latin: "Diamond",
    status: "dev",
    statusLabel: { ko: "만드는 중", en: "In development", ja: "開発中", zh: "开发中" },
    kind: { ko: "프로야구 구단 경영 시뮬레이션", en: "Pro baseball club management sim", ja: "プロ野球球団経営シミュレーション", zh: "职业棒球球队经营模拟" },
    tagline: {
      ko: "프로야구 구단 경영 게임",
      en: "Run a pro baseball club",
      ja: "プロ野球の球団経営ゲーム",
      zh: "职业棒球球队经营游戏",
    },
    oneLine: {
      ko: "한 타석씩 굴러가는 프로야구 구단 경영",
      en: "Pro baseball management, one plate appearance at a time",
      ja: "一打席ずつ進むプロ野球の球団経営",
      zh: "一个打席一个打席推进的职业棒球经营",
    },
    summary: {
      ko: "열 개 구단, 팀당 144경기. 타석마다 삼진·볼넷, 타구질, 수비를 차례로 계산하는 엔진 위에 드래프트, FA, 훈련과 성장, 병역과 국제대회, 퓨처스리그까지 얹었어요. 지금은 감독과 단장의 화면을 새로 그리는 중이에요.",
      en: "Ten clubs, 144 games each. An engine that works through strikeouts and walks, contact quality and fielding for every plate appearance, with the draft, free agency, training and growth, military service, international events and the minor league on top. The manager's and GM's screens are being redesigned now.",
      ja: "10球団、各144試合。打席ごとに三振・四球、打球の質、守備を順に計算するエンジンの上に、ドラフト、FA、練習と成長、兵役と国際大会、ファームリーグまで載せました。いまは監督とGMの画面を作り直しています。",
      zh: "十支球队，每队144场。引擎逐个打席依次计算三振与保送、击球质量和守备，在此之上加入了选秀、自由球员、训练与成长、兵役与国际赛事、二军联赛。目前正在重新设计教练与总经理界面。",
    },
    started: { ko: "2026년 8월", en: "August 2026", ja: "2026年8月", zh: "2026年8月" },
    color: { field: "#0f1b33", ink: "#eef1f6", accent: "#f3cd6a", soft: "#172646" },
    device: "laptop",
    screen: { fragment: "diamond-linescore" },
    features: [
      {
        title: { ko: "9회에 뒤집히는 경기", en: "Games that turn in the ninth", ja: "9回にひっくり返る試合", zh: "第九局逆转的比赛" },
        body: {
          ko: "타석마다 확률을 합성해 결과를 굴려요. 아래 점수표는 이 엔진이 실제로 돌린 한 경기예요.",
          en: "Each plate appearance blends probabilities and rolls an outcome. The scoreboard below is a real game from the engine.",
          ja: "打席ごとに確率を合成して結果を決めます。下のスコアボードはこのエンジンが実際に回した一試合です。",
          zh: "每个打席合成概率后掷出结果。下方记分板是这个引擎实际跑出的一场比赛。",
        },
        fragment: "diamond-linescore",
      },
      {
        title: { ko: "144경기 시즌을 몇 초 만에", en: "A 144-game season in seconds", ja: "144試合のシーズンを数秒で", zh: "几秒跑完144场赛季" },
        body: {
          ko: "720경기를 한 번에 돌려 순위표를 만들어요. 같은 전력으로 다시 돌리면 다른 시즌이 나와요.",
          en: "Run all 720 games at once and get the standings. Run it again with the same rosters for a different season.",
          ja: "720試合を一度に回して順位表を作ります。同じ戦力でもう一度回すと別のシーズンになります。",
          zh: "一次跑完720场比赛生成排名表。用相同阵容再跑一次，就是另一个赛季。",
        },
        fragment: "diamond-standings",
      },
      {
        title: { ko: "구단 운영의 모든 것", en: "Everything a club runs on", ja: "球団運営のすべて", zh: "球队运营的一切" },
        body: {
          ko: "드래프트, FA 협상, 나이에 따른 성장과 노쇠, 상무와 병역특례까지 구단의 1년을 담았어요.",
          en: "The draft, free-agent talks, ageing curves, Sangmu (the military team) and service exemptions: a club's whole year.",
          ja: "ドラフト、FA交渉、年齢による成長と衰え、尚武と兵役特例まで、球団の1年を詰め込みました。",
          zh: "选秀、自由球员谈判、随年龄的成长与衰退、尚武队和兵役特例，囊括球队的一整年。",
        },
        fragment: "diamond-modules",
      },
    ],
    devNote: {
      tools: "Python, SQLite, pywebview, Claude Code",
      idea: {
        ko: "프로야구 기록으로 굴러가는 감독·단장 매니지먼트 게임",
        en: "A manager-and-GM game driven by real baseball statistics",
        ja: "プロ野球の記録で動く監督・GMマネジメントゲーム",
        zh: "由职业棒球数据驱动的教练兼总经理经营游戏",
      },
      period: { ko: "2026년 8월 말부터", en: "since late August 2026", ja: "2026年8月末から", zh: "自2026年8月底起" },
    },
    roadmap: [
      { version: "v0.1", state: "done", label: { ko: "타석·경기·시즌 엔진", en: "Plate, game and season engine", ja: "打席・試合・シーズンのエンジン", zh: "打席、比赛、赛季引擎" } },
      { version: "v0.2", state: "done", label: { ko: "드래프트, FA, 성장, 병역, 퓨처스리그", en: "Draft, FA, growth, service, minors", ja: "ドラフト、FA、成長、兵役、ファーム", zh: "选秀、自由球员、成长、兵役、二军" } },
      { version: "v0.3", state: "done", label: { ko: "저장과 불러오기, 포스트시즌, 국제대회, 새 시즌 넘기기", en: "Saves, postseason, international tournaments, rolling into a new season", ja: "セーブとロード、ポストシーズン、国際大会、新シーズンへの移行", zh: "存档与读档、季后赛、国际赛、进入新赛季" } },
      { version: "v0.4", state: "doing", label: { ko: "새 화면 설계와 다시 짓기", en: "New screens and a rebuild", ja: "新しい画面設計と作り直し", zh: "新界面设计与重建" } },
      { version: "v1.0", state: "next", label: { ko: "첫 시즌을 끝까지 플레이", en: "Play a full first season", ja: "最初のシーズンを最後までプレイ", zh: "完整玩完第一个赛季" } },
    ],
  },
];

/** 화면에 보여 줄 순서. 다이아몬드는 항상 마지막 */
export const projects: Project[] = [
  ...list.filter((p) => p.id !== "diamond"),
  ...list.filter((p) => p.id === "diamond"),
];

export function getProject(id: string) {
  return projects.find((p) => p.id === id);
}

export function neighbours(id: string) {
  const i = projects.findIndex((p) => p.id === id);
  const n = projects.length;
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] };
}
