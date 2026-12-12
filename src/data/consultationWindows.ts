// 「困ったら、まずここへ」公式相談窓口データ
// 高槻市などの公式ページで確認した窓口のみを掲載する（自前の制度解説は持たない）。
// 窓口情報は変更されることがあるため、確認日を明示し、定期的に見直すこと。

export interface ConsultationWindow {
  /** 窓口の正式名称 */
  name: string;
  /** 何の相談ができるか（一言） */
  note: string;
  /** 電話番号（単一番号がない窓口は省略） */
  phone?: string;
  /** 受付時間（公式ページに明記がある窓口のみ。市役所共通の執務時間は一括注記で扱う） */
  hours?: string;
  /** 公式ページURL */
  url: string;
}

/** 窓口情報を公式ページで確認した日 */
export const consultationCheckedDate = "2026年12月12日";

/** 政策カテゴリ（policyCategories.ts の表記と一致させる）ごとの公式相談窓口 */
export const consultationWindowsByCategory: Record<string, ConsultationWindow[]> = {
  "🏥 医療・介護": [
    {
      name: "地域包括支援センター（市内12か所）",
      note: "高齢者の介護・福祉・医療の総合相談。お住まいの地区を担当するセンターへ（電話番号は地区ごとに異なります）",
      url: "https://www.city.takatsuki.osaka.jp/site/koreisha-ikiiki/2471.html",
    },
    {
      name: "長寿介護課",
      note: "介護保険の申請・要介護認定・高齢者支援の相談",
      phone: "072-674-7166",
      url: "https://www.city.takatsuki.osaka.jp/site/koreisha-ikiiki/5699.html",
    },
    {
      name: "障がい福祉課",
      note: "障がい者手帳の申請、障がい福祉サービスの利用相談",
      phone: "072-674-7164",
      url: "https://www.city.takatsuki.osaka.jp/soshiki/36/2508.html",
    },
    {
      name: "福祉相談支援課",
      note: "高齢者・障がい者・生活困窮の生活相談、成年後見・虐待の相談",
      phone: "072-674-7171",
      url: "https://www.city.takatsuki.osaka.jp/soshiki/36/2508.html",
    },
    {
      name: "健康づくり推進課（保健センター）",
      note: "健診・健康相談会など、体と健康の相談",
      phone: "072-674-8800",
      hours: "平日 8:45〜17:15",
      url: "https://www.city.takatsuki.osaka.jp/soshiki/41/5452.html",
    },
    {
      name: "高槻市社会福祉協議会「福祉のなんでも相談」",
      note: "年齢・内容を問わない福祉の困りごとの相談",
      phone: "072-674-7494",
      hours: "月〜金 8:45〜17:15",
      url: "https://takatsukishi.com/csw.html",
    },
  ],
  "👨‍👩‍👧 子育て": [
    {
      name: "子育て総合支援センター「カンガルーの森」",
      note: "就学前の子育て相談",
      phone: "072-686-3030",
      hours: "月〜土 9:00〜17:15",
      url: "https://www.city.takatsuki.osaka.jp/site/waiwai/3654.html",
    },
    {
      name: "子育てスマイル相談室",
      note: "妊娠中〜就学前の子育ての不安・預け先・園情報の相談",
      phone: "072-686-5055",
      hours: "月〜金 9:00〜17:00（面談予約は16:00まで）",
      url: "https://www.city.takatsuki.osaka.jp/site/waiwai/3502.html",
    },
    {
      name: "保育幼稚園事業課",
      note: "保育所・認定こども園の入所申請・入退園の相談",
      phone: "072-674-7692",
      url: "https://www.city.takatsuki.osaka.jp/site/waiwai/5303.html",
    },
    {
      name: "児童虐待の相談・通報（子育て支援課）",
      note: "虐待が疑われる子どもを見たら。夜間・休日は189（24時間・無料）へ",
      phone: "072-686-5363",
      hours: "月〜金 9:00〜17:15",
      url: "https://www.city.takatsuki.osaka.jp/site/waiwai/3569.html",
    },
    {
      name: "教育センター（電話教育相談）",
      note: "3〜18歳の子どもと保護者の不安・不登校・発達の相談（面接予約は072-668-5855）",
      phone: "072-673-0783",
      hours: "月〜金 12:30〜16:30",
      url: "https://www.city.takatsuki.osaka.jp/soshiki/71/160567.html",
    },
  ],
  "🏙️ 暮らし": [
    {
      name: "市民生活相談課",
      note: "弁護士の法律相談、税務・登記など無料専門相談の案内・予約",
      phone: "072-674-7130",
      hours: "専門相談は種類ごとに日時が異なります",
      url: "https://www.city.takatsuki.osaka.jp/soshiki/21/1862.html",
    },
    {
      name: "消費生活センター",
      note: "契約トラブル・悪質商法・ネットトラブルの相談",
      phone: "072-682-0999",
      hours: "月〜金 9:00〜12:00・13:00〜17:00",
      url: "https://www.city.takatsuki.osaka.jp/soshiki/21/5199.html",
    },
    {
      name: "くらしごとセンター（福祉相談支援課）",
      note: "生活・仕事・借金・滞納で困っている人の相談（無料）",
      phone: "072-674-7767",
      hours: "月〜金 8:45〜17:15",
      url: "https://www.city.takatsuki.osaka.jp/soshiki/35/145003.html",
    },
    {
      name: "生活福祉支援課",
      note: "生活保護の相談・申請",
      phone: "072-674-7175",
      url: "https://www.city.takatsuki.osaka.jp/soshiki/34/2452.html",
    },
    {
      name: "清掃業務課",
      note: "ごみの収集、分別、高齢者等ごみ出し支援の相談",
      phone: "072-669-1153",
      url: "https://www.city.takatsuki.osaka.jp/site/waiwai/166846.html",
    },
  ],
  "🛡️ 防災": [
    {
      name: "危機管理室",
      note: "防災全般、風水害時の市の窓口案内",
      phone: "072-674-7314",
      url: "https://www.city.takatsuki.osaka.jp/site/bousai/1112.html",
    },
    {
      name: "高槻市水害・土砂災害ハザードマップ",
      note: "自宅周辺の浸水・土砂災害リスクと避難場所の確認",
      phone: "072-674-7432",
      url: "https://www.city.takatsuki.osaka.jp/soshiki/55/4004.html",
    },
    {
      name: "防災行政無線 電話サービス",
      note: "聞き漏らした防災放送を電話で確認できます",
      phone: "072-674-7476",
      hours: "放送終了後48時間以内",
      url: "https://www.city.takatsuki.osaka.jp/site/bousai/1138.html",
    },
    {
      name: "救急安心センターおおさか",
      note: "急な病気・けがで救急車を呼ぶか迷ったとき。つながらない場合は06-6582-7119へ",
      phone: "#7119",
      hours: "24時間・365日",
      url: "https://www.city.osaka.lg.jp/shobo/page/0000052526.html",
    },
  ],
};

/** 分野が分からないときの総合窓口 */
export const generalConsultationWindows: ConsultationWindow[] = [
  {
    name: "高槻市コールセンター（市役所代表）",
    note: "市の手続き・制度・施設の問い合わせ",
    phone: "072-674-7111",
    hours: "年中無休 平日8:00〜19:00／土日祝・年末年始9:00〜17:00",
    url: "https://www.city.takatsuki.osaka.jp/soshiki/21/1859.html",
  },
];
