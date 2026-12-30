// /career의 영어·일본어·중국어 글과, 네 언어의 화면 글.
// 기준은 data/career.ts의 한국어예요. 한국어의 사실이 바뀌면 여기도 함께 고칩니다.
// 기관 이름은 각 기관이 쓰는 영문 표기를 따르고, 없으면 뜻대로 옮겼어요.
// 이름의 한자는 확인한 적이 없어 넣지 않아요. 전시 제목 '결'도 뜻을 짐작하지 않고 소리대로 적습니다.
import { career, type Career } from "@/data/career";
import type { L, Locale } from "@/lib/i18n";

const en: Career = {
  name: "Woonggi Cho",
  nameSub: "조웅기",
  title: "Woonggi Cho, Career",
  description: "The work experience of Woonggi Cho, at public facilities and local sites in Incheon and Gyeonggi, Korea",
  lead: "I have worked at public facilities and local sites in Incheon and Gyeonggi. I do administrative work in cultural heritage and tourism, organizing materials and documents so that work moves forward.",
  seeking: "I am looking for work in public administration, management support, or service and project planning.",
  email: career.email,

  strengths: [
    { title: "On-site operations", body: "I managed safety and water quality at a children's water play facility and welcomed visitors at a ceramics exhibition." },
    { title: "Materials and documents", body: "I researched and organized historical materials on Suwon and handled paperwork at public institutions." },
    { title: "Project planning", body: "I analyzed a traditional market's trade area and wrote an event proposal. I also plan, launch and run my own web services." },
  ],

  experience: [
    {
      year: "2026",
      items: [
        {
          org: "Suwon Research Institute, Suwon Studies team",
          plate: { word: "Suwon", shape: "wide", tone: "field" },
          role: "Mirae Naeil work experience program",
          period: "July to early September, 10 weeks",
          when: "Jul to early Sep 2026, 10 weeks",
          body: "I researched and organized historical materials on Suwon. I turned newspaper sources into Excel data and converted 133 Korean HWP documents with Python.",
          print: "Researched and organized historical materials, turned newspaper sources into Excel data, converted 133 HWP documents with Python",
        },
        {
          org: "‘Gyeol’, Yeoju ceramics competition exhibition",
          plate: { word: "Gyeol", shape: "tall", tone: "quiet" },
          role: "Student practice team, Gyeonggi Museum of Ceramic Design",
          period: "April to May",
          when: "Apr to May 2026",
          body: "I planned the visitor route and the placement of works, and saw it through to installation and visitor service.",
          print: "Planned visitor route and placement, installed works, assisted visitors",
        },
        {
          org: "Hyundai Market culture and tourism project, Incheon",
          plate: { word: "Modern Times", shape: "band", tone: "field" },
          role: "Youth intern",
          period: "January",
          when: "Jan 2026",
          body: "I wrote the proposal for the ‘Modern Times’ event myself. In the WEST Bridge presentation I covered everything from trade area analysis to the festival plan. I also helped write the Smart Hyundai Market final report, which covers 12 shops and 162 items.",
          print: "Wrote the ‘Modern Times’ event proposal (planned subsidy of KRW 25 million), gave the WEST Bridge trade area presentation, helped write a final report covering 12 shops and 162 items",
        },
      ],
    },
    {
      year: "2024",
      items: [
        {
          org: "Kyonggi University, Institute of Lifelong Education, Academic Affairs",
          role: "Work-study student",
          period: "Fall semester 2024 to spring semester 2025",
          when: "Fall 2024 to spring 2025",
          body: "For two semesters I assisted customers and organized paperwork.",
          print: "Customer service, organizing paperwork",
        },
        {
          org: "Incheon Transit Corporation, ESG Management Team",
          role: "Youth intern",
          period: "August",
          when: "Aug 2024",
          body: "I proposed using one shared format for the team's documents.",
          print: "Proposed a single format for team documents",
        },
        {
          org: "Incheon Technopark, Job Center Team",
          role: "Intern",
          period: "January",
          when: "Jan 2024",
          body: "For one month I assisted customers and organized paperwork.",
          print: "Customer service, organizing paperwork",
        },
      ],
    },
    {
      year: "2023",
      items: [
        {
          org: "Incheon Jung-gu Facilities Management Corporation",
          plate: { word: "Summer", shape: "wide", tone: "quiet" },
          role: "Intern, then contract employee",
          period: "July to December",
          when: "Jul to Dec 2023",
          body: "In summer I managed safety and water quality at a children's water play facility and prepared for heavy rain in advance. I stayed on as a contract employee, managing the stock of standard garbage bags and the storeroom.",
          print: "Managed water play facility safety and water quality, prepared for heavy rain, managed garbage bag stock and the storeroom",
        },
      ],
    },
  ],

  cases: [
    {
      id: "modern-times",
      title: "I wrote a traditional market's event proposal",
      where: "Youth intern, Hyundai Market, Incheon, January 2026",
      parts: [
        { label: "The situation", body: "Hyundai Market's culture and tourism project needed a proposal to prepare the ‘Modern Times’ event." },
        { label: "What I did", body: "I wrote the proposal for an event planned around a subsidy of KRW 25 million. In the WEST Bridge presentation I analyzed the trade area with household and distance data, set out a vision for the market, and led from there to the festival plan." },
        { label: "What remains", body: "The event proposal and the trade area presentation. I also helped write the Smart Hyundai Market final report, which covers 12 shops and 162 items." },
      ],
    },
    {
      id: "water-park",
      title: "I looked after the water children play in",
      where: "Intern, Incheon Jung-gu Facilities Management Corporation, summer 2023",
      parts: [
        { label: "The situation", body: "I worked on on-site operations at a children's water play facility, where safety and water quality both need care." },
        { label: "What I did", body: "I managed the facility's safety and water quality, and prepared before heavy rain arrived." },
        { label: "What followed", body: "After the internship I worked at the same corporation as a contract employee until December." },
      ],
    },
    {
      id: "suwon-studies",
      title: "I found and organized Suwon's historical materials",
      where: "Suwon Studies team, Suwon Research Institute, summer 2026",
      parts: [
        { label: "The situation", body: "I spent 10 weeks with the Suwon Studies team on a work experience program. Most of the work was finding and organizing historical materials." },
        { label: "What I did", body: "I organized newspaper sources into Excel data and converted 133 Korean HWP documents with Python. I sorted and cleaned some of the materials to draw out points worth a closer look." },
        { label: "What remains", body: "The newspaper sources organized in Excel and the converted documents. In the same year I also wrote my graduation thesis on Suwon Sports Complex." },
      ],
    },
  ],

  ways: [
    {
      title: "I find the problem and lay it out",
      body: "Before making a plan, I look at how things stand. At Hyundai Market I analyzed the trade area first, then built the vision and the festival plan on top of it.",
    },
    {
      title: "I leave documents and records",
      body: "I make it possible for several people to write things down and find them in the same way. At Incheon Transit Corporation's ESG Management Team I proposed using one shared document format.",
    },
    {
      title: "I automate repeated work",
      body: "I don't repeat the same task by hand. At Suwon Research Institute I converted 133 Korean HWP documents with Python. For a site I made, I bundled the steps of collecting, merging and checking data on people into a few commands.",
    },
  ],

  projects: [
    {
      id: "unse-jumak",
      name: "Jumak",
      what: "A web service for saju (Korean birth chart) readings, tarot and dream readings. I handle everything alone, from planning to launch and operation.",
      parts: [
        { label: "Problem", body: "Fortune readings use difficult words, and it is hard to know why a reading came out the way it did." },
        { label: "Decision", body: "Instead of a long menu, I gave each reader a room. Every reading shows its reasons and explains the terms." },
        { label: "Result", body: "It is live on the web in four languages. I am also running a closed test to release it as an app." },
      ],
      print: "Web service for saju, tarot and dream readings. Planned, launched and run alone, live in four languages",
    },
    {
      id: "same-age",
      name: "Talent Isn't Vague",
      what: "A site that shows what other people had done at your age. I began by setting up how to collect and review the data.",
      parts: [
        { label: "Problem", body: "Public data includes records with missing or wrong dates. Used as they are, they throw off the age calculation." },
        { label: "Decision", body: "When a date can't be found, I leave it blank rather than make one up. Records with only a year are marked as based on the year." },
        { label: "Result", body: "The site went public after the data was collected and checked, and every photo credits its creator and source." },
      ],
      print: "Site comparing what people had done by age. Built and runs the process for collecting and reviewing public data",
    },
  ],

  background: [
    { label: "Education", lines: ["Kyonggi University, Tourism Management, with a double major in Cultural Heritage Management", "Expected to graduate in February 2027"] },
    { label: "Thesis", lines: ["Heritage Value, Conservation and Use of Modern and Contemporary Public Sports Facilities: A Focus on Suwon Sports Complex (2026, in Korean)"] },
    { label: "Certificates", lines: ["Korean History Proficiency Test, Level 3 (August 2025)", "Korean driver's license, Class 1 Ordinary (November 2019)"] },
    { label: "Military service", lines: ["Republic of Korea Army, completed full term as sergeant (January 2022 to July 2023)"] },
  ],
};

const ja: Career = {
  name: "チョ・ウンギ",
  nameSub: "조웅기 / Woonggi Cho",
  title: "チョ・ウンギ 経歴",
  description: "韓国・仁川と京畿の公共施設や地域の現場で働いてきたチョ・ウンギの経験と仕事の進め方",
  lead: "仁川と京畿の公共施設、地域の現場で働いてきました。資料と文書を整理して仕事をつなぐ、文化遺産・観光分野の行政実務者です。",
  seeking: "公共機関の行政や経営支援、サービスや事業の企画の仕事を探しています。",
  email: career.email,

  strengths: [
    { title: "現場の運営", body: "子ども向け水遊び施設の安全と水質を管理し、陶磁器の展示会場で来場者を迎えました。" },
    { title: "資料と文書の整理", body: "水原の歴史資料を調べて整理し、公共機関で書類業務を担当しました。" },
    { title: "事業の企画", body: "伝統市場の商圏を分析してイベントの企画書を書きました。自分でもサービスを企画し、公開して運営しています。" },
  ],

  experience: [
    {
      year: "2026",
      items: [
        {
          org: "水原市政研究院 水原学研究チーム",
          plate: { word: "水原", shape: "wide", tone: "field" },
          role: "就業体験プログラム「ミレネイル」",
          period: "7月〜9月初め、10週間",
          when: "2026年7月〜9月初め、10週間",
          body: "水原の歴史資料を調査し、整理しました。新聞史料をExcelのデータにまとめ、韓国語のHWP文書133件をPythonで変換しました。",
          print: "歴史資料の調査と整理、新聞史料のExcelデータ化、HWP文書133件をPythonで変換",
        },
        {
          org: "驪州陶磁器公募展の展示「キョル」",
          plate: { word: "キョル", shape: "tall", tone: "quiet" },
          role: "学生実習チーム、京畿生活陶磁美術館",
          period: "4月〜5月",
          when: "2026年4月〜5月",
          body: "観覧の動線と作品の配置を企画し、設置と来場者の対応まで担当しました。",
          print: "動線・配置の企画、設置、来場者の対応",
        },
        {
          org: "仁川・現代市場 文化観光型事業",
          plate: { word: "モダンタイムズ", shape: "band", tone: "field" },
          role: "青年インターン",
          period: "1月",
          when: "2026年1月",
          body: "イベント「モダンタイムズ」の企画書を自分で書き、WEST Bridgeの発表では商圏分析から祭りの計画までを扱いました。12店舗・162品目を扱ったスマート現代市場の結果報告書の作成も支援しました。",
          print: "「モダンタイムズ」の企画書作成(計画規模は補助金2,500万ウォン)、WEST Bridgeでの商圏発表、12店舗・162品目を扱った結果報告書の作成支援",
        },
      ],
    },
    {
      year: "2024",
      items: [
        {
          org: "京畿大学校 生涯教育院 教学チーム",
          role: "勤労奨学生",
          period: "2024年2学期〜2025年1学期",
          when: "2024年2学期〜2025年1学期",
          body: "2学期の間、お客様の対応と書類の整理をしました。",
          print: "お客様対応、書類業務の整理",
        },
        {
          org: "仁川交通公社 ESG経営チーム",
          role: "青年インターン",
          period: "8月",
          when: "2024年8月",
          body: "チームで使う文書の様式を一つにそろえることを提案しました。",
          print: "文書様式の統一を提案",
        },
        {
          org: "仁川テクノパーク 就業センターチーム",
          role: "インターン",
          period: "1月",
          when: "2024年1月",
          body: "1か月間、お客様の対応と書類の整理をしました。",
          print: "お客様対応、書類業務の整理",
        },
      ],
    },
    {
      year: "2023",
      items: [
        {
          org: "仁川中区施設管理公団",
          plate: { word: "夏", shape: "wide", tone: "quiet" },
          role: "インターン後、契約職員",
          period: "7月〜12月",
          when: "2023年7月〜12月",
          body: "夏は子ども向け水遊び施設の安全と水質を管理し、大雨に事前に備えました。続けて契約職員として働き、指定ごみ袋の在庫と倉庫を管理しました。",
          print: "水遊び施設の安全・水質管理、大雨への事前の備え、指定ごみ袋の在庫と倉庫の管理",
        },
      ],
    },
  ],

  cases: [
    {
      id: "modern-times",
      title: "伝統市場のイベント企画書を書きました",
      where: "仁川・現代市場 青年インターン、2026年1月",
      parts: [
        { label: "任された状況", body: "現代市場の文化観光型事業で、イベント「モダンタイムズ」を準備するための企画書が必要でした。" },
        { label: "私がしたこと", body: "補助金2,500万ウォン規模で計画したイベントの企画書を自分で書きました。WEST Bridgeの発表では、世帯数と距離の資料で商圏を分析し、市場のビジョンを示したうえで、祭りの計画へつなげました。" },
        { label: "残ったもの", body: "イベントの企画書と商圏の発表資料です。12店舗・162品目を扱ったスマート現代市場の結果報告書は、作成を支援しました。" },
      ],
    },
    {
      id: "water-park",
      title: "子どもが遊ぶ水の安全を守りました",
      where: "仁川中区施設管理公団 インターン、2023年夏",
      parts: [
        { label: "任された状況", body: "子ども向け水遊び施設の現場運営を担当しました。安全と水質の両方に気を配る必要がある場所です。" },
        { label: "私がしたこと", body: "施設の安全と水質を管理し、大雨が来る前に備えました。" },
        { label: "その後の仕事", body: "インターンを終えた後、同じ公団で契約職員として12月まで働きました。" },
      ],
    },
    {
      id: "suwon-studies",
      title: "水原の歴史資料を探して整理しました",
      where: "水原市政研究院 水原学研究チーム、2026年夏",
      parts: [
        { label: "任された状況", body: "水原学研究チームで10週間の就業体験をしました。仕事の大部分は、歴史資料を探して整理することでした。" },
        { label: "私がしたこと", body: "新聞史料をExcelのデータに整理し、韓国語のHWP文書133件をPythonで変換しました。一部の資料は分類して整え、さらに調べる価値のある点を抜き出しました。" },
        { label: "残ったもの", body: "Excelに整理した新聞史料と、変換した文書です。同じ年に、水原総合運動場を扱った卒業論文も書きました。" },
      ],
    },
  ],

  ways: [
    {
      title: "問題を見つけて整理します",
      body: "計画を立てる前に、まず今の状況を見ます。現代市場では先に商圏を分析し、その上にビジョンと祭りの計画を立てました。",
    },
    {
      title: "文書と記録に残します",
      body: "複数の人が同じ方法で書き、探せるようにします。仁川交通公社のESG経営チームでは、文書の様式を一つにそろえることを提案しました。",
    },
    {
      title: "繰り返しの作業は自動化します",
      body: "同じ作業を手で繰り返しません。水原市政研究院では、韓国語のHWP文書133件をPythonで変換しました。自分で作ったサイトでは、人物の資料を集め、まとめ、誤った値を検査する手順を、いくつかのコマンドにまとめています。",
    },
  ],

  projects: [
    {
      id: "unse-jumak",
      name: "運勢酒幕",
      what: "四柱推命とタロット、夢占いのウェブサービスです。企画から公開、運営まで一人で担当しています。",
      parts: [
        { label: "問題", body: "占いの結果は言葉が難しく、なぜその結果になったのかがわかりにくいです。" },
        { label: "判断", body: "メニューを並べる代わりに、占い師ごとに部屋を分けました。結果には理由と言葉の意味を一緒に示します。" },
        { label: "結果", body: "4つの言語でウェブに公開し、運営しています。アプリとして出すための非公開テストも行っています。" },
      ],
      print: "四柱推命・タロット・夢占いのウェブサービス。企画、公開、運営を一人で担当。4言語で運営中",
    },
    {
      id: "same-age",
      name: "才能は曖昧じゃない",
      what: "自分と同じ歳のとき、ほかの人が何をしたかを見せるサイトです。資料を集めて確認する手順から作りました。",
      parts: [
        { label: "問題", body: "公開資料には、日付が抜けた記録や誤った記録が混ざっています。そのまま使うと年齢の計算がずれます。" },
        { label: "判断", body: "日付が見つからない記録は、作らずに空けておきます。年だけがわかる記録には「年基準」と書きます。" },
        { label: "結果", body: "資料の収集と検査を経てサイトを公開し、写真ごとに著作者と出典を示しています。" },
      ],
      print: "年齢別の人物記録比較サイト。公開資料の収集・確認の手順を作り、運営中",
    },
  ],

  background: [
    { label: "学歴", lines: ["京畿大学校 観光経営専攻、文化財管理を複数専攻", "2027年2月 卒業予定"] },
    { label: "卒業論文", lines: ["近現代公共体育施設のヘリテージ価値と保存・活用方案:水原総合運動場を中心に(2026、韓国語)"] },
    { label: "資格", lines: ["韓国史能力検定試験 3級(2025年8月)", "韓国の運転免許 1種普通(2019年11月)"] },
    { label: "兵役", lines: ["韓国陸軍 兵長で満期除隊(2022年1月〜2023年7月)"] },
  ],
};

const zh: Career = {
  name: "Woonggi Cho",
  nameSub: "조웅기",
  title: "Woonggi Cho 履历",
  description: "Woonggi Cho 在韩国仁川和京畿的公共设施与地方现场的工作经历和做事方式",
  lead: "我在仁川和京畿的公共设施与地方现场工作过，是一名文化遗产与旅游领域的行政实务人员，通过整理资料和文件让工作衔接起来。",
  seeking: "正在寻找公共机构行政、经营支持，以及服务与项目策划方面的工作。",
  email: career.email,

  strengths: [
    { title: "现场运营", body: "管理过儿童戏水设施的安全与水质，也在陶瓷展厅接待过观众。" },
    { title: "资料与文件整理", body: "调查并整理水原的历史资料，在公共机构负责过文书工作。" },
    { title: "项目策划", body: "分析传统市场的商圈并撰写活动策划书，也自己策划、上线并运营网络服务。" },
  ],

  experience: [
    {
      year: "2026",
      items: [
        {
          org: "水原市政研究院 水原学研究组",
          plate: { word: "水原", shape: "wide", tone: "field" },
          role: "“未来明日”工作体验项目",
          period: "7月至9月初，10周",
          when: "2026年7月至9月初，10周",
          body: "调查并整理了水原的历史资料。把报纸史料整理成 Excel 数据，并用 Python 转换了133份韩文 HWP 文档。",
          print: "历史资料调查与整理，报纸史料整理成 Excel 数据，用 Python 转换133份 HWP 文档",
        },
        {
          org: "骊州陶瓷公募展展览“Gyeol”",
          plate: { word: "Gyeol", shape: "tall", tone: "quiet" },
          role: "学生实习组，京畿生活陶瓷美术馆",
          period: "4月至5月",
          when: "2026年4月至5月",
          body: "策划参观动线和作品布置，并负责布展和接待观众。",
          print: "动线与布置策划、布展、接待观众",
        },
        {
          org: "仁川现代市场 文化旅游型项目",
          plate: { word: "Modern Times", shape: "band", tone: "field" },
          role: "青年实习生",
          period: "1月",
          when: "2026年1月",
          body: "亲自撰写了“Modern Times”活动策划书，并在 WEST Bridge 发表中讲解了从商圈分析到庆典计划的内容。还协助撰写了涵盖12家店铺、162种商品的智慧现代市场结果报告书。",
          print: "撰写“Modern Times”活动策划书（计划规模为补助金2500万韩元），在 WEST Bridge 发表商圈分析，协助撰写涵盖12家店铺、162种商品的结果报告书",
        },
      ],
    },
    {
      year: "2024",
      items: [
        {
          org: "京畿大学 终身教育院 教学组",
          role: "勤工助学",
          period: "2024年第二学期至2025年第一学期",
          when: "2024年第二学期至2025年第一学期",
          body: "两个学期里负责接待客户和整理文件。",
          print: "接待客户，整理文书",
        },
        {
          org: "仁川交通公社 ESG经营组",
          role: "青年实习生",
          period: "8月",
          when: "2024年8月",
          body: "提议把组内使用的文件格式统一起来。",
          print: "提议统一文件格式",
        },
        {
          org: "仁川科技园 就业中心组",
          role: "实习生",
          period: "1月",
          when: "2024年1月",
          body: "一个月里负责接待客户和整理文件。",
          print: "接待客户，整理文书",
        },
      ],
    },
    {
      year: "2023",
      items: [
        {
          org: "仁川中区设施管理公团",
          plate: { word: "夏天", shape: "wide", tone: "quiet" },
          role: "实习生，之后为合同制员工",
          period: "7月至12月",
          when: "2023年7月至12月",
          body: "夏天管理儿童戏水设施的安全与水质，并提前为暴雨做好准备。之后作为合同制员工继续工作，管理计量垃圾袋的库存和仓库。",
          print: "戏水设施安全与水质管理，提前应对暴雨，管理计量垃圾袋库存和仓库",
        },
      ],
    },
  ],

  cases: [
    {
      id: "modern-times",
      title: "亲自撰写了传统市场的活动策划书",
      where: "仁川现代市场 青年实习生，2026年1月",
      parts: [
        { label: "当时的情况", body: "现代市场的文化旅游型项目需要一份策划书，用来筹备“Modern Times”活动。" },
        { label: "我做的事", body: "亲自撰写了以2500万韩元补助金规模计划的活动策划书。在 WEST Bridge 发表中，用住户数和距离数据分析商圈，提出市场的愿景，再引到庆典计划。" },
        { label: "留下的成果", body: "活动策划书和商圈发表资料。涵盖12家店铺、162种商品的智慧现代市场结果报告书，我协助了撰写。" },
      ],
    },
    {
      id: "water-park",
      title: "守护孩子们玩水的安全",
      where: "仁川中区设施管理公团 实习生，2023年夏天",
      parts: [
        { label: "当时的情况", body: "负责儿童戏水设施的现场运营。这里需要同时兼顾安全和水质。" },
        { label: "我做的事", body: "管理设施的安全与水质，并在暴雨到来之前提前做好准备。" },
        { label: "之后的工作", body: "实习结束后，在同一公团作为合同制员工工作到12月。" },
      ],
    },
    {
      id: "suwon-studies",
      title: "查找并整理了水原的历史资料",
      where: "水原市政研究院 水原学研究组，2026年夏天",
      parts: [
        { label: "当时的情况", body: "在水原学研究组进行了10周的工作体验。大部分工作是查找和整理历史资料。" },
        { label: "我做的事", body: "把报纸史料整理成 Excel 数据，并用 Python 转换了133份韩文 HWP 文档。还对部分资料进行分类和整理，找出值得进一步研究的内容。" },
        { label: "留下的成果", body: "用 Excel 整理的报纸史料和转换后的文档。同年还写了以水原综合运动场为题的毕业论文。" },
      ],
    },
  ],

  ways: [
    {
      title: "找出问题并加以整理",
      body: "制定计划之前，先看清现状。在现代市场，我先分析商圈，再在此基础上确立愿景和庆典计划。",
    },
    {
      title: "用文件和记录留存",
      body: "让多个人能用同样的方式记录和查找。在仁川交通公社 ESG经营组，我提议把文件格式统一起来。",
    },
    {
      title: "把重复的工作自动化",
      body: "同样的事不靠手工反复做。在水原市政研究院，我用 Python 转换了133份韩文 HWP 文档。在自己做的网站里，我把收集、合并人物资料并检查错误值的流程整合成了几条命令。",
    },
  ],

  projects: [
    {
      id: "unse-jumak",
      name: "运势酒幕",
      what: "可以看四柱、塔罗和解梦的网络服务。从策划到上线、运营，都由我一个人负责。",
      parts: [
        { label: "问题", body: "运势解读用词难懂，也很难知道为什么会得出这样的解读。" },
        { label: "判断", body: "没有罗列菜单，而是为每位解读人分了房间。解读中会一并给出理由和词语含义。" },
        { label: "结果", body: "已用四种语言在网上公开并运营。为了推出应用，也在进行封闭测试。" },
      ],
      print: "四柱、塔罗、解梦网络服务。一个人负责策划、上线和运营，以四种语言运营中",
    },
    {
      id: "same-age",
      name: "天赋并不模糊",
      what: "展示别人在我这个年纪做了什么的网站。我先从建立收集和审核资料的流程做起。",
      parts: [
        { label: "问题", body: "公开资料里混有日期缺失或错误的记录。直接使用，年龄计算就会出错。" },
        { label: "判断", body: "找不到日期的记录不编造，而是留空。只知道年份的记录会标明“以年份为准”。" },
        { label: "结果", body: "经过资料收集和检查后公开了网站，每张照片都标明作者和出处。" },
      ],
      print: "按年龄比较人物记录的网站。建立公开资料的收集与审核流程，运营中",
    },
  ],

  background: [
    { label: "学历", lines: ["京畿大学 旅游管理专业，双专业为文化遗产管理", "预计2027年2月毕业"] },
    { label: "毕业论文", lines: ["近现代公共体育设施的遗产价值与保护利用方案：以水原综合运动场为中心（2026，韩文）"] },
    { label: "资格证书", lines: ["韩国史能力检定考试 3级（2025年8月）", "韩国驾驶执照 1种普通（2019年11月）"] },
    { label: "兵役", lines: ["韩国陆军 兵长，服役期满退伍（2022年1月至2023年7月）"] },
  ],
};

export const careers: Record<Locale, Career> = { ko: career, en, ja, zh };

/** 제목과 단추 글 */
export const careerUi = {
  /** 맡은 일과 기간 사이의 쉼표 */
  comma: { ko: ", ", en: ", ", ja: "、", zh: "，" },
  /** 문장과 문장 사이의 빈칸 */
  gap: { ko: " ", en: " ", ja: "", zh: "" },
  mail: { ko: "메일 보내기", en: "Send an email", ja: "メールを送る", zh: "发送邮件" },
  pdf: { ko: "1장 PDF로 저장", en: "Save as one-page PDF", ja: "1枚のPDFで保存", zh: "保存为一页 PDF" },
  experience: { ko: "일해 본 곳", en: "Where I have worked", ja: "働いた場所", zh: "工作过的地方" },
  cases: { ko: "대표 경험 세 가지", en: "Three key experiences", ja: "代表的な三つの経験", zh: "三段代表经历" },
  ways: { ko: "일하는 방식", en: "How I work", ja: "仕事の進め方", zh: "做事方式" },
  projects: { ko: "직접 해 본 프로젝트", en: "My own projects", ja: "自分で手がけたプロジェクト", zh: "亲自做过的项目" },
  background: { ko: "학력과 자격", en: "Education and certificates", ja: "学歴と資格", zh: "学历与资格" },
  closing: { ko: "함께 일할 이야기를 기다려요", en: "I'd love to hear about working together", ja: "一緒に働くお話をお待ちしています", zh: "期待与您聊聊合作" },
  open: { ko: "{name} 열어 보기", en: "Open {name}", ja: "{name}を開く", zh: "打开{name}" },
  newTab: { ko: "(새 창)", en: "(opens in a new tab)", ja: "(新しいタブ)", zh: "（新标签页）" },
  story: { ko: "만든 이야기 보기", en: "Read how it was made", ja: "制作の話を見る", zh: "查看制作故事" },
  all: { ko: "만든 작품 모두 보기", en: "See all projects", ja: "作品をすべて見る", zh: "查看全部作品" },
  // 인쇄용 1장에서만 쓰는 제목
  sheetStrengths: { ko: "할 수 있는 일", en: "What I can do", ja: "できること", zh: "我能做的事" },
  sheetExperience: { ko: "경험", en: "Experience", ja: "経験", zh: "经历" },
} satisfies Record<string, L>;
