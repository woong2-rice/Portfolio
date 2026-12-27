// 사이트 전체 설정과 화면 글. 이름, 연락처, 소개 글은 여기서 바꿉니다.
import type { L } from "@/lib/i18n";

export const site = {
  wordmark: "Woong's Launchpad",
  shortName: "Woong",
  /** 실제 공개 주소 (각 앱의 피드백 창이 이 사이트를 가리킬 때도 씀) */
  url: "https://woong2.vercel.app",
  title: "Woong's Launchpad",
  description: {
    ko: "기록과 이야기를 웹으로 만드는 바이브 코더, 웅",
    en: "Woong, a vibe coder who turns records and stories into the web",
    ja: "記録と物語をウェブにするバイブコーダー、ウン",
    zh: "把记录与故事做成网页的氛围编程者 Woong",
  } as L,
  headline: "I build web experiences with AI.",
  tools: ["Claude Code", "Cursor", "Next.js", "Supabase", "Cloudflare Pages", "Python"],
  contact: {
    email: "woong2biz@gmail.com",
    /** 네이버 메일 (같은 비즈니스용 주소) */
    emailNaver: "woong2biz@naver.com",
    github: "https://github.com/woong2-rice",
    githubLabel: "github.com/woong2-rice",
  },
  /**
   * 검색 등록 확인 값 (비즈니스 메일 woong2biz@gmail.com 계정으로 등록). 공개되는 값이라 비밀이 아니에요.
   *   google: 구글 서치 콘솔 > URL 접두어 > 'HTML 태그' 방식의 content="..." 안의 값
   *   naver : 네이버 서치어드바이저 > 사이트 등록 > 'HTML 태그' 방식의 content="..." 안의 값
   * 비어 있으면 태그를 넣지 않아요.
   */
  verify: { google: "", naver: "" },
  /** 검색 결과·공유 미리보기에 쓰는 낱말 */
  keywords: ["바이브 코딩", "vibe coding", "포트폴리오", "웹 앱", "Claude", "여행 기록장", "Langsplit", "운세주막", "다이아몬드 야구"],
  maker: {
    name: { ko: "웅", en: "Woong", ja: "ウン", zh: "Woong" } as L,
    role: {
      ko: "관광경영·문화유산관리 전공, 바이브 코더",
      en: "Tourism and cultural heritage student, vibe coder",
      ja: "観光経営・文化遺産管理専攻、バイブコーダー",
      zh: "旅游管理与文化遗产管理专业，氛围编程者",
    } as L,
  },
  makerNote: [
    {
      ko: "2026년 8월, 코딩을 한 줄도 모르는 상태에서 Claude를 결제하고 바이브 코딩을 시작했어요. 첫 작품은 다녀온 곳을 지도에 칠하는 여행 기록장이었어요.",
      en: "In August 2026, without knowing a single line of code, I subscribed to Claude and started vibe coding. My first project was a travel journal that paints the places I've been on a map.",
      ja: "2026年8月、コードを一行も知らないままClaudeに課金して、バイブコーディングを始めました。最初の作品は、訪れた場所を地図に塗る旅の記録帳でした。",
      zh: "2026年8月，在一行代码都不会的情况下，我订阅了Claude，开始了氛围编程。第一个作品是把去过的地方涂在地图上的旅行记录本。",
    },
    {
      ko: "저는 관광경영과 문화유산관리를 공부해요. 그래서인지 만드는 것마다 기록과 이야기가 들어가요. 백악관의 하루, 주막의 밤, 야구단의 한 시즌처럼요.",
      en: "I study tourism management and cultural heritage, which may be why everything I make carries records and stories: a day in the White House, a night at an inn, a season with a ball club.",
      ja: "観光経営と文化遺産管理を学んでいるからか、作るものにはいつも記録と物語が入ります。ホワイトハウスの一日、酒幕の夜、球団の1シーズンのように。",
      zh: "我学的是旅游管理和文化遗产管理，也许正因如此，我做的东西里总有记录和故事：白宫的一天、酒幕的一夜、球队的一个赛季。",
    },
    {
      ko: "아이디어가 떠오르면 그날 Claude에게 말로 설명하고, 돌아가는 화면을 친구들에게 보여 주고, 들은 대로 고쳐요. 이 페이지도 그렇게 만들었어요.",
      en: "When an idea comes, I explain it to Claude that same day, show the working screen to friends, and fix what they tell me. This page was made the same way.",
      ja: "アイデアが浮かんだらその日のうちにClaudeに言葉で説明し、動く画面を友達に見せて、言われた通りに直します。このページもそうやって作りました。",
      zh: "有了想法，我当天就用语言讲给Claude听，把能运行的界面给朋友看，再按他们的意见修改。这个页面也是这样做出来的。",
    },
  ] as L[],
};

/** 화면 곳곳의 짧은 글 */
export const ui = {
  nav: {
    projects: { ko: "Projects", en: "Projects", ja: "Projects", zh: "Projects" },
    about: { ko: "About", en: "About", ja: "About", zh: "About" },
    career: { ko: "Career", en: "Career", ja: "Career", zh: "Career" },
    contact: { ko: "Contact", en: "Contact", ja: "Contact", zh: "Contact" },
    feedback: { ko: "Feedback", en: "Feedback", ja: "Feedback", zh: "Feedback" },
    testers: { ko: "Beta testers", en: "Beta testers", ja: "Beta testers", zh: "Beta testers" },
    language: { ko: "언어", en: "Language", ja: "言語", zh: "语言" },
    skip: { ko: "본문으로 건너뛰기", en: "Skip to content", ja: "本文へスキップ", zh: "跳到正文" },
    toTop: { ko: "맨 위로", en: "Back to top", ja: "トップへ戻る", zh: "回到顶部" },
    themeDark: { ko: "어두운 화면으로 바꾸기", en: "Switch to dark mode", ja: "ダークモードに切り替え", zh: "切换到深色模式" },
    themeLight: { ko: "밝은 화면으로 바꾸기", en: "Switch to light mode", ja: "ライトモードに切り替え", zh: "切换到浅色模式" },
    down: { ko: "작품 보러 내려가기", en: "Scroll to projects", ja: "作品へスクロール", zh: "向下查看作品" },
  },
  showcase: {
    visit: { ko: "Visit Live", en: "Visit Live", ja: "Visit Live", zh: "Visit Live" },
    story: { ko: "Story", en: "Story", ja: "Story", zh: "Story" },
    newTab: { ko: "새 창에서 열기", en: "opens in a new tab", ja: "新しいタブで開く", zh: "在新标签页打开" },
    notYet: { ko: "아직 공개 전이에요", en: "not public yet", ja: "まだ公開前です", zh: "尚未公开" },
  },
  about: {
    title: { ko: "Maker's note", en: "Maker's note", ja: "Maker's note", zh: "Maker's note" },
    tools: { ko: "손에 익은 도구", en: "Tools I use", ja: "使い慣れた道具", zh: "常用工具" },
  },
  contact: {
    line1: { ko: "만들고 싶은 게 떠올랐다면,", en: "If something you'd like built comes to mind,", ja: "作りたいものが浮かんだら、", zh: "如果你想到了想做的东西，" },
    line2: { ko: "같이 이야기해요.", en: "let's talk.", ja: "一緒に話しましょう。", zh: "一起聊聊吧。" },
    placeholder: { ko: "한 줄로 적어 주세요", en: "Write a line", ja: "一行で書いてください", zh: "写一句话" },
    send: { ko: "메일로 보내기", en: "Send by email", ja: "メールで送る", zh: "用邮件发送" },
    hint: {
      ko: "보내기를 누르면 메일 앱이 이 문장을 담아 열려요.",
      en: "Your mail app opens with this line filled in.",
      ja: "送るを押すと、この文章が入った状態でメールアプリが開きます。",
      zh: "点击发送后，邮件应用会带着这句话打开。",
    },
    subject: { ko: "런치패드에서 보내는 메시지", en: "Message from the Launchpad", ja: "ランチパッドからのメッセージ", zh: "来自作品集的留言" },
  },
  footer: {
    what: { ko: "바이브 코딩으로 만든 작품들", en: "Things made by vibe coding", ja: "バイブコーディングで作った作品", zh: "用氛围编程做出的作品" },
  },
  detail: {
    visit: { ko: "라이브 사이트 방문하기", en: "Visit the live site", ja: "公開サイトへ", zh: "访问网站" },
    soon: { ko: "공개되면 여기서 바로 열 수 있어요.", en: "Once it's public you can open it from here.", ja: "公開されたらここからすぐ開けます。", zh: "公开后可以直接从这里打开。" },
    started: { ko: "시작", en: "started", ja: "開始", zh: "开始" },
    features: { ko: "에서 할 수 있는 것", en: ": what you can do", ja: "でできること", zh: "能做什么" },
    devNote: { ko: "개발 노트", en: "Dev note", ja: "開発ノート", zh: "开发笔记" },
    roadmap: { ko: "로드맵", en: "Roadmap", ja: "ロードマップ", zh: "路线图" },
    state: {
      done: { ko: "완료", en: "Done", ja: "完了", zh: "已完成" },
      doing: { ko: "진행 중", en: "In progress", ja: "進行中", zh: "进行中" },
      next: { ko: "예정", en: "Planned", ja: "予定", zh: "计划中" },
    },
    prev: { ko: "이전 작품", en: "Previous", ja: "前の作品", zh: "上一个作品" },
    next: { ko: "다음 작품", en: "Next", ja: "次の作品", zh: "下一个作品" },
    home: { ko: "메인 홈으로", en: "Back home", ja: "ホームへ", zh: "回到首页" },
  },
  feedback: {
    title: { ko: "Feedback", en: "Feedback", ja: "Feedback", zh: "Feedback" },
    intro: {
      ko: "써 보고 불편했던 점, 고장 난 곳, 있었으면 하는 기능을 알려 주세요. 하나하나 직접 읽어요.",
      en: "Tell me what felt awkward, what broke, or what you wish existed. I read every one myself.",
      ja: "使ってみて不便だった点、壊れていた所、あったらいい機能を教えてください。一つひとつ自分で読みます。",
      zh: "告诉我用起来不顺手的地方、坏掉的功能，或者你希望有的功能。每一条我都会亲自看。",
    },
  },
  testers: {
    title: { ko: "Beta testers", en: "Beta testers", ja: "Beta testers", zh: "Beta testers" },
    closedBeta: { ko: "Closed beta", en: "Closed beta", ja: "Closed beta", zh: "Closed beta" },
    // 첫 화면. {app} 자리에 앱 이름이 들어가요.
    heroTitle: {
      ko: "{app} 앱, 먼저 써 보실래요?",
      en: "Try the {app} app first?",
      ja: "{app}アプリ、先に使ってみませんか?",
      zh: "要先试用{app}应用吗?",
    },
    heroBody: {
      ko: "플레이스토어에 정식으로 올리기 전, 함께 써 볼 테스터를 모으고 있어요. 아래로 내리면서 세 단계만 따라오면 3분이면 끝나요.",
      en: "Before it goes public on Google Play, I'm gathering testers. Scroll down and follow three steps. It takes about three minutes.",
      ja: "Google Playで正式公開する前に、一緒に使ってくれるテスターを集めています。下にスクロールして三つの手順に沿えば、3分ほどで終わります。",
      zh: "在 Google Play 正式上架之前，我正在招募一起试用的测试者。向下滚动，跟着三个步骤走，大约三分钟就能完成。",
    },
    releasedBody: {
      ko: "플레이스토어에 정식으로 나왔어요. 테스트에 함께해 주신 분들 고마워요.",
      en: "It's now live on Google Play. Thank you to everyone who tested it.",
      ja: "Google Playで正式に公開されました。テストに参加してくださった皆さん、ありがとうございます。",
      zh: "已在 Google Play 正式上架。感谢所有参与测试的朋友。",
    },
    needs: {
      ko: "Android 폰과 Google 계정 하나",
      en: "An Android phone and one Google account",
      ja: "Androidスマホと Googleアカウント一つ",
      zh: "一部 Android 手机和一个 Google 账号",
    },
    start: { ko: "따라가기", en: "Start", ja: "始める", zh: "开始" },
    stepsTitle: { ko: "세 단계면 끝나요", en: "Three steps and you're in", ja: "三つの手順で完了", zh: "三步就完成" },
    progress: { ko: "{n}/3 완료", en: "{n} of 3 done", ja: "{n}/3 完了", zh: "已完成 {n}/3" },
    markDone: { ko: "했어요", en: "Mark done", ja: "できた", zh: "完成了" },
    markUndo: { ko: "완료", en: "Done", ja: "完了", zh: "已完成" },
    markUndoLabel: { ko: "완료 표시 지우기", en: "Clear done mark", ja: "完了の印を消す", zh: "取消完成标记" },
    steps: [
      {
        title: { ko: "그룹에 가입해요", en: "Join the group", ja: "グループに参加", zh: "加入群组" },
        body: {
          ko: "테스터용 Google 그룹에 들어가 ‘그룹 가입’을 눌러 주세요. 이 그룹에 들어온 계정만 테스트 앱을 받을 수 있어요.",
          en: "Open the testers' Google Group and tap ‘Join group’. Only accounts in this group can get the test app.",
          ja: "テスター用のGoogleグループを開き、「グループに参加」を押してください。このグループに入ったアカウントだけがテスト版を受け取れます。",
          zh: "打开测试者 Google 群组，点“加入群组”。只有加入这个群组的账号才能获取测试版。",
        },
        action: { ko: "그룹 열기", en: "Open the group", ja: "グループを開く", zh: "打开群组" },
        tap: { ko: "그룹 가입", en: "Join group", ja: "グループに参加", zh: "加入群组" },
        screen: { ko: "Google 그룹스", en: "Google Groups", ja: "Google グループ", zh: "Google 网上论坛" },
      },
      {
        title: { ko: "테스터가 돼요", en: "Become a tester", ja: "テスターになる", zh: "成为测试者" },
        body: {
          ko: "테스트 참여 페이지에서 ‘테스터 되기’를 눌러 주세요. 그룹 가입이 반영되기까지 몇 분 걸릴 수 있어요.",
          en: "On the testing page, tap ‘Become a tester’. Your group membership can take a few minutes to register.",
          ja: "テスト参加ページで「テスターになる」を押してください。グループ参加が反映されるまで数分かかることがあります。",
          zh: "在测试页面点“成为测试人员”。加入群组后可能需要几分钟才会生效。",
        },
        note: {
          ko: "안 열리면 몇 분 뒤 다시",
          en: "If it won't open, try again in a few minutes",
          ja: "開かなければ数分後にもう一度",
          zh: "打不开请几分钟后再试",
        },
        action: { ko: "참여 페이지 열기", en: "Open the testing page", ja: "参加ページを開く", zh: "打开测试页面" },
        tap: { ko: "테스터 되기", en: "Become a tester", ja: "テスターになる", zh: "成为测试人员" },
        screen: { ko: "Google Play 테스트", en: "Google Play testing", ja: "Google Play テスト", zh: "Google Play 测试" },
      },
      {
        title: { ko: "설치해요", en: "Install it", ja: "インストール", zh: "安装" },
        body: {
          ko: "플레이스토어의 앱 페이지에서 ‘설치’를 누르면 끝이에요. 테스터가 된 계정에서만 설치 버튼이 보여요.",
          en: "Tap ‘Install’ on the app's Google Play page and you're done. The button only shows for tester accounts.",
          ja: "Google Playのアプリページで「インストール」を押せば完了です。ボタンはテスターのアカウントにだけ表示されます。",
          zh: "在 Google Play 的应用页面点“安装”就完成了。只有成为测试者的账号才会看到安装按钮。",
        },
        action: { ko: "플레이스토어 열기", en: "Open Google Play", ja: "Google Playを開く", zh: "打开 Google Play" },
        tap: { ko: "설치", en: "Install", ja: "インストール", zh: "安装" },
        screen: { ko: "Google Play", en: "Google Play", ja: "Google Play", zh: "Google Play" },
      },
    ],
    account: {
      ko: "세 단계 모두 같은 Google 계정으로 진행해 주세요.",
      en: "Please use the same Google account for all three steps.",
      ja: "三つの手順すべてを同じGoogleアカウントで進めてください。",
      zh: "三个步骤请使用同一个 Google 账号。",
    },
    stayTitle: { ko: "14일만 곁에 두어 주세요", en: "Keep it for 14 days", ja: "14日間だけ残しておいてください", zh: "请保留 14 天" },
    stayBody: {
      ko: "정식으로 출시하려면 테스터들이 14일 동안 앱을 지우지 않고 있어야 해요. 가끔 열어서 방을 둘러보고, 불편한 점이 보이면 알려 주세요.",
      en: "To launch publicly, testers need to keep the app for 14 days. Open it now and then, look around the rooms, and tell me what feels off.",
      ja: "正式公開するには、テスターが14日間アプリを削除せずに持っている必要があります。ときどき開いて部屋をのぞき、気になる点があれば教えてください。",
      zh: "要正式上架，测试者需要保留应用 14 天不删除。偶尔打开看看各个房间，发现不顺手的地方请告诉我。",
    },
    feedback: { ko: "피드백 남기기", en: "Leave feedback", ja: "フィードバックを送る", zh: "留下反馈" },
    helpTitle: { ko: "잘 안 될 때", en: "If something goes wrong", ja: "うまくいかないとき", zh: "遇到问题时" },
    help: [
      {
        q: { ko: "‘앱을 찾을 수 없음’이 떠요", en: "It says the app can't be found", ja: "「アプリが見つかりません」と出ます", zh: "提示“找不到应用”" },
        a: {
          ko: "그룹에 가입한 계정과 플레이스토어에 로그인한 계정이 같은지 확인해 주세요. 가입 직후라면 몇 분 뒤 다시 열어 보세요.",
          en: "Check that the account you joined the group with is the one signed in to Google Play. If you just joined, try again in a few minutes.",
          ja: "グループに参加したアカウントと、Google Playにログインしているアカウントが同じか確かめてください。参加直後なら数分後にもう一度開いてみてください。",
          zh: "请确认加入群组的账号和登录 Google Play 的账号是同一个。如果刚加入，请几分钟后再打开。",
        },
      },
      {
        q: { ko: "아이폰도 되나요?", en: "Does it work on iPhone?", ja: "iPhoneでも使えますか?", zh: "iPhone 可以吗?" },
        a: {
          ko: "이번 테스트는 Android만이에요. 아이폰에서는 웹으로 똑같이 쓸 수 있어요.",
          en: "This test is Android only. On iPhone you can use the same thing on the web.",
          ja: "今回のテストはAndroidのみです。iPhoneではWeb版で同じように使えます。",
          zh: "这次测试只支持 Android。iPhone 可以通过网页版使用同样的功能。",
        },
        link: { ko: "웹으로 열기", en: "Open on the web", ja: "Web版を開く", zh: "打开网页版" },
      },
      {
        q: { ko: "테스트를 그만두고 싶어요", en: "I want to stop testing", ja: "テストをやめたい", zh: "我想退出测试" },
        a: {
          ko: "2단계의 참여 페이지를 다시 열면 테스트에서 나가는 버튼이 있어요. 그다음 앱을 지우면 돼요.",
          en: "Open the testing page from step two again; there is a button to leave the test. Then uninstall the app.",
          ja: "手順2の参加ページをもう一度開くと、テストから抜けるボタンがあります。そのあとアプリを削除してください。",
          zh: "重新打开第二步的测试页面，那里有退出测试的按钮，然后删除应用即可。",
        },
      },
    ],
  },
} satisfies Record<string, Record<string, unknown>>;

export function tx(l: L, lang: keyof L) {
  return l[lang];
}
