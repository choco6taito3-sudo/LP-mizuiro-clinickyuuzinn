export const site = {
  name: "みずいろクリニック",
  tagline: "チームで支える、やさしい医療の現場へ",
  description:
    "地域のかかりつけ医として、患者さまとスタッフの双方に寄り添う医療を大切にしています。看護師・介護士の仲間を募集しています。",
  email: "recruit@mizuiro-clinic.example",
  phone: "000-0000-0000",
  phoneHours: "受付 9:00–18:00（平日）",
  address: "〒000-0000 東京都○○区○○ 1-2-3",
  access: "最寄り: ○○駅 徒歩5分 / 駐車場あり"
} as const;

export const navItems = [
  { href: "#jobs", label: "募集職種" },
  { href: "#appeal", label: "働く魅力" },
  { href: "#flow", label: "1日の流れ" },
  { href: "#conditions", label: "募集要項" },
  { href: "#contact", label: "応募・問い合わせ" }
] as const;

export const jobTypes = [
  {
    id: "nurse",
    title: "看護師",
    subtitle: "正社員 / パート",
    duties: [
      "外来・在宅医療の看護業務",
      "バイタルチェック・採血・点滴管理",
      "患者さま・ご家族への説明とケア",
      "医師・他職種との連携"
    ],
    requirements: [
      "看護師免許をお持ちの方",
      "ブランクのある方も歓迎",
      "チームで協力しながら働ける方"
    ],
    personality: "患者さまの不安に寄り添い、丁寧なコミュニケーションができる方"
  },
  {
    id: "caregiver",
    title: "介護士",
    subtitle: "正社員 / パート",
    duties: [
      "訪問介護・通所介護の支援業務",
      "日常生活のサポート（入浴・食事・移動等）",
      "利用者さま・ご家族への声かけと記録",
      "看護師・ケアマネジャーとの情報共有"
    ],
    requirements: [
      "介護福祉士または初任者研修修了の方",
      "未経験の方も研修制度あり",
      "利用者さまの尊厳を大切にできる方"
    ],
    personality: "やさしさと責任感を持ち、地域の方々と長く関わりたい方"
  }
] as const;

export const appealPoints = [
  {
    title: "チーム医療",
    description:
      "医師・看護師・介護士が連携し、患者さま一人ひとりに合わせたケアを提供。孤立しにくい職場環境です。"
  },
  {
    title: "研修・スキルアップ",
    description:
      "院内研修や外部セミナーへの参加を支援。資格取得のためのサポート制度も整えています。"
  },
  {
    title: "ワークライフバランス",
    description:
      "週休2日制・有給取得の推奨。シフトの相談も柔軟に対応し、ライフステージの変化にも寄り添います。"
  },
  {
    title: "地域密着",
    description:
      "地元の方々と長く関われるクリニック。患者さま・利用者さまとの信頼関係を大切にしています。"
  }
] as const;

export const dailyFlows = [
  {
    jobId: "nurse",
    title: "看護師の1日（例）",
    steps: [
      { time: "8:30", label: "出勤・申し送り" },
      { time: "9:00", label: "外来診療の看護（バイタル・採血等）" },
      { time: "12:00", label: "昼休憩" },
      { time: "13:00", label: "在宅訪問・電話フォロー" },
      { time: "16:00", label: "記録・翌日準備" },
      { time: "17:30", label: "退勤" }
    ]
  },
  {
    jobId: "caregiver",
    title: "介護士の1日（例）",
    steps: [
      { time: "8:30", label: "出勤・当日スケジュール確認" },
      { time: "9:00", label: "訪問介護（入浴・食事支援等）" },
      { time: "12:00", label: "昼休憩" },
      { time: "13:00", label: "通所介護・デイサービス支援" },
      { time: "16:00", label: "記録・ケアプラン共有" },
      { time: "17:30", label: "退勤" }
    ]
  }
] as const;

export const conditions = {
  common: [
    { label: "勤務時間", value: "8:30〜17:30（休憩60分）/ シフト制" },
    { label: "年間休日", value: "125日（週休2日制、祝日、年末年始、夏季休暇）" },
    { label: "賞与", value: "年2回（業績・評価による）" },
    { label: "昇給", value: "年1回" },
    { label: "社会保険", value: "健康・厚生・雇用・労災" },
    { label: "試用期間", value: "3ヶ月" }
  ],
  salaries: [
    {
      jobTitle: "看護師",
      type: "月給制",
      range: "280,000円〜",
      note: "経験・資格により優遇"
    },
    {
      jobTitle: "介護士",
      type: "月給制",
      range: "220,000円〜",
      note: "経験・資格により優遇"
    }
  ],
  qualifications: [
    { jobTitle: "看護師", value: "看護師免許（ブランク可）" },
    { jobTitle: "介護士", value: "介護福祉士または初任者研修修了" }
  ]
} as const;

export function mailtoHref(email: string) {
  return `mailto:${email}?subject=${encodeURIComponent("【応募・問い合わせ】みずいろクリニック 求人")}`;
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/-/g, "")}`;
}

export function formatSalary(amount: string) {
  return amount;
}
