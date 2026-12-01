import type { Locale } from './locales';

const en = {
  nav: {
    work: 'Work',
    about: 'About',
    contact: 'Contact',
  },
  common: {
    email: 'Email',
    linkedin: 'LinkedIn',
    resume: 'CV PDF',
    seeWork: 'See work',
    contact: 'Contact',
    home: 'Home',
    allWork: 'All work →',
    work: 'Work',
    design: 'Design background',
    privacy: 'Privacy',
    language: 'Language',
    theme: 'Theme',
    themeLight: 'Light mode',
    themeDark: 'Dark mode',
  },
  home: {
    relocation: 'Japan 2027 · Visa sponsorship required',
    title: 'Engineering Lead / Lead Frontend',
    headline: 'Relocating to Japan in 2027. Looking for an engineering lead / lead frontend seat.',
    pitch:
      'I lead product UI end to end — architecture, delivery, hiring, and the people who ship it. Design-trained, TypeScript-fluent, ready for Tokyo.',
    featuredEyebrow: 'Selected work',
    featuredTitle: 'Recent proof',
  },
  about: {
    eyebrow: 'About',
    title: 'Engineering lead · Japan 2027',
    paragraphs: [
      'I am an engineering lead / lead frontend with a design career behind me. That mix shows up in how products feel and in how teams ship: clear interfaces, solid TypeScript, and standards that hold under pressure.',
      'At Securecell I operate as Software Lead + Scrum Master on the WALL-E bioreactor product UI — dense, high-stakes interfaces for cell cultivation — while line-managing two frontend engineers, running FE hiring, and facilitating a 13-person software team.',
    ],
    japanTitle: 'Japan move',
    japanIntro:
      'Target move 2027 — English-friendly product teams, employer visa sponsorship, Tokyo first.',
    japanFacts: [
      { label: 'Target role', value: 'Eng Lead / Lead Frontend' },
      { label: 'City', value: 'Tokyo preferred · Osaka OK' },
      { label: 'Visa', value: 'Sponsorship required' },
      { label: 'Notice', value: '1–2 months' },
      { label: 'Target start', value: '2027' },
      { label: 'Japanese', value: '~N5 · no JLPT yet' },
      { label: 'Work language', value: 'English native' },
    ],
    experienceTitle: 'Experience',
    skillsTitle: 'Skills',
    eduTitle: 'Education & awards',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Let’s talk Japan 2027 roles',
    lede:
      'Hiring for engineering lead or lead frontend in Tokyo or Osaka? Email is fastest. Employer sponsorship required. Available in 1–2 months. Target relocation 2027.',
  },
  work: {
    eyebrow: 'Work',
    title: 'Selected engineering',
    lede: 'Production UI across bioprocess SaaS, product web/mobile, and data-heavy interfaces.',
  },
  design: {
    eyebrow: 'Design',
    title: 'Design background',
    lede: 'Identity and product design work before engineering.',
  },
  privacy: {
    eyebrow: 'Privacy',
    title: 'What this site stores',
    lede: 'Short notice — no accounts, no marketing cookies.',
    items: [
      'Theme and language preferences stay in your browser (localStorage).',
      'An anonymous session id and normalized cursor position are sent to /api/presence so the shared minimap works. Peers expire after a few seconds.',
      'Your user agent is shown only in the on-page telemetry HUD. It is not sent to the presence API.',
      'If analytics is enabled on the host (Umami), page views are counted without cookies or personal identifiers.',
      'If error reporting is enabled, anonymous client error messages may be sent to a webhook (no cookies).',
    ],
    note: 'Questions: email m.n.cardoso@me.com.',
  },
  notFound: {
    eyebrow: '404',
    title: 'Page not found',
    lede: 'That route is gone or never existed. Try home, work, or contact.',
  },
  caseStudy: {
    engineering: 'Engineering',
    design: 'Design',
    story: 'Story',
    outcomes: 'Outcomes',
    stack: 'Stack',
    links: 'Links',
    visuals: 'Visuals',
    gallery: 'Gallery',
    allDesign: 'All design →',
    frame: 'frame',
    expand: 'Open larger',
    close: 'Close',
  },
} as const;

const ja = {
  nav: {
    work: '実績',
    about: 'プロフィール',
    contact: '連絡先',
  },
  common: {
    email: 'メール',
    linkedin: 'LinkedIn',
    resume: '履歴書 PDF',
    seeWork: '実績を見る',
    contact: '連絡する',
    home: 'ホーム',
    allWork: '実績一覧 →',
    work: '実績',
    design: 'デザイン背景',
    privacy: 'プライバシー',
    language: '言語',
    theme: 'テーマ',
    themeLight: 'ライトモード',
    themeDark: 'ダークモード',
  },
  home: {
    relocation: '2027年日本就業希望 · 就労ビザ要スポンサー',
    title: 'エンジニアリングリード / リードフロントエンド',
    headline: '2027年に日本へ移住予定。エンジニアリングリード／リードフロントエンドの席を探しています。',
    pitch:
      'プロダクトUIを設計からデリバリー、採用、チームまで一気通貫でリードします。デザイン出身、TypeScriptに強く、東京での就業に向けて準備中です。',
    featuredEyebrow: 'セレクトワーク',
    featuredTitle: '最近の実績',
  },
  about: {
    eyebrow: 'プロフィール',
    title: 'エンジニアリングリード · 2027年日本移住',
    paragraphs: [
      'エンジニアリングリード／リードフロントエンドで、その前はデザインのキャリアがあります。プロダクトの手触りと、チームの出し方の両方にその経験が出ます。明快なUI、堅実なTypeScript、プレッシャー下でも崩さない基準。',
      'SecurecellではWALL-Eバイオリアクター製品でSoftware Lead＋スクラムマスターとして動いています。直属FE2名のライン管理、FE採用、13名ソフトウェアチームのファシリテーションを担っています。',
    ],
    japanTitle: '日本への移住',
    japanIntro:
      '2027年の転居を目標。英語で動けるプロダクトチーム、就労ビザスポンサー、東京優先。',
    japanFacts: [
      { label: '希望ポジション', value: 'Eng Lead / リードFE' },
      { label: '勤務地', value: '東京優先 · 大阪可' },
      { label: 'ビザ', value: '企業スポンサー必須' },
      { label: '入社可能', value: '1〜2ヶ月' },
      { label: '目標時期', value: '2027年' },
      { label: '日本語', value: 'N5相当 · 未受験' },
      { label: '開発言語', value: '英語（ネイティブ）' },
    ],
    experienceTitle: '経歴',
    skillsTitle: 'スキル',
    eduTitle: '学歴・受賞',
  },
  contact: {
    eyebrow: '連絡先',
    title: '2027年の日本ポジションについて話しましょう',
    lede:
      '東京・大阪でエンジニアリングリード / リードフロントエンドを募集中ですか？メールが一番早いです。就労ビザスポンサー必須。入社可能時期は1〜2ヶ月。転居目標は2027年です。',
  },
  work: {
    eyebrow: '実績',
    title: 'エンジニアリング実績',
    lede: 'バイオプロセスSaaS、プロダクトWeb/モバイル、データ量の多いUIなど。',
  },
  design: {
    eyebrow: 'デザイン',
    title: 'デザイン背景',
    lede: 'エンジニアになる前のブランド・プロダクトデザイン。',
  },
  privacy: {
    eyebrow: 'プライバシー',
    title: 'このサイトが保存するもの',
    lede: '短い説明です。アカウントやマーケティング用Cookieはありません。',
    items: [
      'テーマと言語の設定はブラウザ内（localStorage）に保存されます。',
      '共有ミニマップのため、匿名のセッションIDと正規化したカーソル位置を /api/presence に送ります。ピアは数秒で期限切れになります。',
      'ユーザーエージェントは画面上のテレメトリHUDにのみ表示され、プレゼンスAPIには送られません。',
      'ホストで解析（Umami）が有効な場合、Cookieや個人識別子なしでページビューを集計します。',
      'エラー報告が有効な場合、匿名のクライアントエラーメッセージがWebhookへ送られることがあります（Cookieなし）。',
    ],
    note: '質問は m.n.cardoso@me.com まで。',
  },
  notFound: {
    eyebrow: '404',
    title: 'ページが見つかりません',
    lede: 'そのURLは削除されたか、存在しません。ホーム・実績・連絡先からどうぞ。',
  },
  caseStudy: {
    engineering: 'エンジニアリング',
    design: 'デザイン',
    story: 'ストーリー',
    outcomes: '成果',
    stack: 'スタック',
    links: 'リンク',
    visuals: 'ビジュアル',
    gallery: 'ギャラリー',
    allDesign: 'デザイン一覧 →',
    frame: 'フレーム',
    expand: '拡大表示',
    close: '閉じる',
  },
} as const;

export type Dictionary = {
  nav: { work: string; about: string; contact: string };
  common: {
    email: string;
    linkedin: string;
    resume: string;
    seeWork: string;
    contact: string;
    home: string;
    allWork: string;
    work: string;
    design: string;
    privacy: string;
    language: string;
    theme: string;
    themeLight: string;
    themeDark: string;
  };
  home: {
    relocation: string;
    title: string;
    headline: string;
    pitch: string;
    featuredEyebrow: string;
    featuredTitle: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: readonly string[];
    japanTitle: string;
    japanIntro: string;
    japanFacts: readonly { label: string; value: string }[];
    experienceTitle: string;
    skillsTitle: string;
    eduTitle: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    lede: string;
  };
  work: {
    eyebrow: string;
    title: string;
    lede: string;
  };
  design: {
    eyebrow: string;
    title: string;
    lede: string;
  };
  privacy: {
    eyebrow: string;
    title: string;
    lede: string;
    items: readonly string[];
    note: string;
  };
  notFound: {
    eyebrow: string;
    title: string;
    lede: string;
  };
  caseStudy: {
    engineering: string;
    design: string;
    story: string;
    outcomes: string;
    stack: string;
    links: string;
    visuals: string;
    gallery: string;
    allDesign: string;
    frame: string;
    expand: string;
    close: string;
  };
};

const dictionaries: Record<Locale, Dictionary> = {
  en,
  ja,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
