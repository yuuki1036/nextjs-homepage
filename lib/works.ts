import type { TSpec } from "./types";

// Works のデータ。トップの注目 Works・/works 一覧・/works/[slug] 詳細・sitemap・見た目の比較が使う。
// 画像は public/images/works/{slug}-main.png と {slug}-preview.png（otherImage が true なら {slug}-add.png も）

export type TWorks = {
  // /works/[slug] の識別子
  slug: string;
  title: string;
  excerpt: string;
  excerptEn: string;
  otherImage: boolean;
  date: string;
  launch?: string;
  source?: string;
  tag: string[];
  overView: string[];
  overViewEn: string[];
  chronology?: string[];
  spec: TSpec;
  others?: string[];
  // トップの注目 Works に出す作品だけが持つ
  feature?: {
    title: string;
    gradient: string;
  };
};

// 日付の新しい順に並べる（/works 一覧はこの順で出す）
export const WORKS: readonly TWorks[] = [
  {
    slug: "hitokoto",
    title: "ひとこと",
    excerpt: "つぶやきSNS",
    excerptEn: "Tweet social networking",
    otherImage: true,
    date: "2023-01-31",
    launch: "https://hitokoto-eosin.vercel.app",
    source: "https://github.com/yuuki1036/nextjs-twitter",
    tag: ["Next.js", "TypeScript", "Sanity"],
    overView: [
      "React Twitterクローンアプリ。フレームワークはNext.jsを使用しています。ヘッドレスCMSのSanityにデータを保存します。認証はnext-Authを採用、本家Twitterからソーシャルログインできます。ログインしていなくても投稿やアクションが行えるように設計しました。リプライ・リツイート・いいねアクションをそれぞれの投稿に対して行えます。"
    ],
    overViewEn: [
      "React Twitter clone app. The framework is Next.js. Data is stored in Sanity, a headless CMS. Authentication uses next-Auth, allowing social login from the original Twitter. Designed so that posts and actions can be performed even if you are not logged in. Replies, retweets, and likes can be performed for each post."
    ],
    chronology: ["Twitterを作ってみたい", "ReactによるSPAを学ぶ", "非同期通信を学ぶ"],
    spec: {
      Platform: "web browser",
      Language: "TypeScript",
      FrontEnd: "React",
      BackEnd: "Node.js",
      AppFrameWork: "Next.js",
      Styling: "Tailwind CSS",
      DB: "PostgreSQL",
      CMS: "Sanity",
      Authentication: "next-auth",
      Pass: "Vercel"
    },
    others: [
      "ツイートはスクロールをトリガーにして非同期で読み込む（無限スクロール）",
      "レスポンシブデザイン"
    ],
    feature: { title: "Twitter clone App.", gradient: "from-[#D8B4FE] to-[#818CF8]" }
  },
  {
    slug: "53st",
    title: "53ST",
    excerpt: "ごみ捨て支援LINEボット",
    excerptEn: "Refuse disposal support Line Bot",
    otherImage: true,
    date: "2021-12-13",
    launch: "",
    source: "https://github.com/yuuki1036/trash-disposal-notification",
    tag: ["Python3", "AWS", "LINE"],
    overView: [
      "LINEとAWS Lambda（サーバーレスコンピューティングサービス）を連携させたごみ捨てサポートボットです。曜日ごとに設定した内容を毎朝にLINEにてお知らせします。"
    ],
    overViewEn: [
      "Garbage disposal support bot that links LINE and AWS Lambda. Set contents for each day of the week are notified on LINE every morning."
    ],
    chronology: [
      "LINEボットを作りたい",
      "AWSを用いたサーバレスアーキテクチャを学ぶ",
      "NoSQLを学ぶ"
    ],
    spec: {
      Platform: "LINE",
      Language: "Python3",
      "AWS Archtect": "Lambda, API Gateway",
      DB: "DynamoDB"
    },
    others: ["LINEの友だち追加で手軽に利用できる", "全ての操作はLINEトーク画面上で完結する"],
    feature: {
      title: "Refuse disposal support Line Bot.",
      gradient: "from-[#FDE68A] via-[#FCA5A5] to-[#FECACA]"
    }
  },
  {
    slug: "netfjix",
    title: "Netfjix",
    excerpt: "映画情報サイト",
    excerptEn: "Movie information site",
    otherImage: true,
    date: "2021-08-18",
    launch: "https://nextjs-netflix-clone-ten.vercel.app/",
    source: "https://github.com/yuuki1036/nextjs-netflix-clone",
    tag: ["Next.js", "TypeScript", "Vercel"],
    overView: [
      "Netflixを模したNext.js製映画情報サイト。映画情報API TMDb からジャンルごとの人気作を取得しジャケット画像を一覧で表示します。画像をクリックすると映画のあらすじが表示され、予告動画が存在する場合は自動再生されます。ページ上部のヒーローイメージは現在の人気作からランダムで選ばれます。"
    ],
    overViewEn: [
      "Next.js movie information site modeled after Netflix. It retrieves popular movies by genre from the movie information API TMDb and displays a list of jacket images. Clicking on the image displays a synopsis of the movie and automatically plays the trailer if it exists. The hero image at the top of the page is randomly selected from the current popular movies."
    ],
    chronology: [
      "Netflixのようなアプリライクなサイトを作ってみたい",
      "画像や動画のfetchを学ぶ",
      "React x TypeScriptを学ぶ",
      "Next.jsを学ぶ"
    ],
    spec: {
      Platform: "web browser",
      Language: "TypeScript",
      FrontEnd: "React",
      AppFrameWork: "Next.js",
      Styling: "Tailwind CSS",
      WebAPI: "TMDb",
      Pass: "Vercel"
    },
    others: [
      "映画情報は自動で更新される",
      "全ての画像はNext.jsのImageコンポーネントにより最適化され高速で表示される",
      "レスポンシブデザイン"
    ],
    feature: { title: "Netflix clone App.", gradient: "from-[#6EE7B7] via-[#3B82F6] to-[#9333EA]" }
  },
  {
    slug: "inorganiclikes",
    title: "InorganicLikes",
    excerpt: "SNS自動化アプリ",
    excerptEn: "SNS automation App",
    otherImage: false,
    date: "2019-03-24",
    launch: "",
    source: "https://github.com/yuuki1036/inorganiclikes",
    tag: ["Python3", "Tkinter"],
    overView: [
      "Python製ネイティブアプリ。MacOS上で動作します。ブラウザテストツールを使ってSNSにログインします。タイムラインやタグ検索による投稿に対して「いいね」をします。また、ユーザーのフォローなどのアクションを自動で実行します。"
    ],
    overViewEn: [
      "Python desktop app, runs on MacOS. Log in to social networking services using the browser testing tool. Likes posts by timeline or tag search. It also automatically performs actions such as following users."
    ],
    chronology: [
      "友人がSNSを仕事で使っていて、毎日「いいね」をするのが大変と言っていた",
      "ブラウザテストツールを使ってみたい",
      "GUIの設計・実装を学ぶ"
    ],
    spec: {
      Platform: "MacOS X",
      Language: "Python3",
      GUI: "Tkinter",
      DB: "SQLite3",
      BrowserTest: "Selenium",
      BinaryTool: "py2app"
    },
    others: [
      "全てのタスク実行時に作業ブラウザをチェックし、復旧が可能な場合は復旧してからタスクに移行する",
      "全てのタスクは停止ボタンで処理を停止できる",
      "メイン画面のステータスはアプリケーション待機時に自動更新",
      "メディア読込みエラーなどでタスクが継続できない場合、タスクをリトライする",
      "DBは256bit AESで暗号化"
    ]
  },
  {
    slug: "vegetalism",
    title: "VEGETALISM",
    excerpt: "野菜ショップサイト",
    excerptEn: "Vegetable store site",
    otherImage: true,
    date: "2019-02-02",
    launch: "",
    source: "https://github.com/yuuki1036/vegetalism",
    tag: ["PHP"],
    overView: [
      "野菜販売ECサイトです。商品をカートに保存して注文すると入力したメールアドレスに注文完了メールが送信されます。条件検索、フリーワード検索、料理から野菜を絞り込む機能など、実際に想定されるような機能を実装しました。"
    ],
    overViewEn: [
      "Vegetable sales e-commerce site. When a product is saved in the cart and an order is placed, an order completion email is sent to the email address entered. Functions such as conditional search, free word search, and the ability to narrow down vegetables by cuisine were implemented as would be expected in the real world."
    ],
    chronology: [
      "ECサイトを作ってみたい",
      "PHPを学ぶ",
      "ECサイトの構造とCRUD処理を学ぶ",
      "LAMPスタックを学ぶ"
    ],
    spec: {
      Platform: "web browser",
      Language: "PHP, JavaScript, HTML",
      FrontEnd: "JavaScript, HTML",
      BackEnd: "PHP",
      Styling: "Bootstrap",
      WebServer: "Apache",
      DB: "MySQL"
    },
    others: [
      "管理画面から商品の登録・編集・削除ができる",
      "閲覧時の季節に応じた旬の野菜をピックアップ表示",
      "毎週特売商品が入れ替わる"
    ]
  },
  {
    slug: "reversi",
    title: "reversi!",
    excerpt: "リバーシゲームアプリ",
    excerptEn: "Reversi game App",
    otherImage: true,
    date: "2018-12-08",
    launch: "",
    source: "https://github.com/yuuki1036/reversi",
    tag: ["Python3", "Django", "heroku"],
    overView: [
      "Python製リバーシゲームアプリです。レスポンシブデザインなWEBアプリなのでPC, タブレット, スマートフォンに対応しています。対戦相手の強さを選択したり、ランキングでスコアを他ユーザーと競うことができます。"
    ],
    overViewEn: [
      "Reversi game application made in Python. It is a web app with responsive design, so it is compatible with PC, tablet, and smart phone. You can choose the strength of your opponent and compete with other users in the ranking."
    ],
    chronology: [
      "ゲームアプリを作ってみたい",
      "フレームワークを用いたWEBアプリの開発を学ぶ",
      "非同期通信を学ぶ"
    ],
    spec: {
      Platform: "web browser",
      Language: "Python3, JavaScript",
      Flamework: "Django",
      Styling: "Bootstrap",
      Paas: "Heroku"
    },
    others: [
      "アカウントを作成できる。もちろんゲストでもプレイ可",
      "過去の対戦成績を確認できる",
      "ヒントをONにするとコマを置ける場所が分かる",
      "良い成績を残すとランキングに掲載される"
    ]
  }
];

// トップの注目 Works の並び順（日付順ではない）
export const FEATURED_WORK_SLUGS = ["hitokoto", "netfjix", "53st"] as const;

// 一覧と完全一致する slug だけを返す（.. や .json 付きの slug は undefined）
export const findWorkBySlug = (slug: string): TWorks | undefined =>
  WORKS.find((work) => work.slug === slug);

export const getFeaturedWorks = () =>
  FEATURED_WORK_SLUGS.map((slug) => {
    const work = findWorkBySlug(slug);
    if (!work?.feature) throw new Error(`注目 Works の ${slug} に feature が無い`);
    return { ...work, feature: work.feature };
  });
