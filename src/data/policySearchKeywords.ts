/**
 * 政策検索用の同義語・関連語（表示用タグとは別）。
 * 市民が日常の言葉で探したときに公約へ届くよう、必要最小限だけ登録する。
 * 大量登録は保守性を下げるため、1政策あたり数語までに留める。
 * 漢字の語は、ひらがなで打たれた場合にも届くよう読みも登録する
 * （カタカナ→ひらがな変換は検索側で行うため、カタカナ語の読みは不要）。
 */
export const policySearchKeywords: Record<string, string[]> = {
  // 🏥 医療・介護
  "care-certification": ["親の介護", "認定が遅い", "主治医の書類", "介護申請", "認知症", "にんちしょう"],
  "elderly-without-family-support": ["身寄り", "ひとり暮らし", "終活", "成年後見", "認知症", "にんちしょう"],
  "heatstroke-prevention-elderly": ["暑さ", "エアコン", "救急搬送"],
  "vaccine-subsidy-gaps": ["予防接種", "帯状疱疹", "肺炎球菌"],
  "child-medical-expenses-policy": ["子どもの医療費", "小児科", "病院代"],
  // 👨‍👩‍👧 子育て
  "childcare-work-support": ["保育園に入れない", "病児保育", "仕事を辞める", "利用保留", "ほいく"],
  "medical-care-children-gakudo": ["学童", "放課後", "看護師", "がくどう"],
  "futoko-learning-support": ["学校に行けない", "登校できない", "フリースクール", "ふとうこう"],
  "elementary-school-student-guidance": ["いじめ", "学級崩壊", "担任"],
  // 🏙️ 暮らし
  "support-access-and-community": ["相談先", "制度が分からない", "手続き"],
  "tonda-railway-crossing": ["踏切渋滞", "富田", "開かずの踏切", "ふみきり"],
  "city-bus-south-frequency": ["バスが少ない", "待ち時間", "通院"],
  "cost-of-living-support": ["物価", "商品券", "水道料金", "生活費"],
  "vacant-house-ordinance": ["空き家", "近所の空き家", "倒壊", "あきや"],
  "large-cultural-project-verification": ["税金の使い方", "事業費", "芥川城跡"],
  // 🛡️ 防災
  "welfare-evacuation-shelter": ["避難所", "避難できない", "災害"],
  "water-sewer-infrastructure": ["水道管", "下水道", "耐震化"],
  // その他の提案（公約17本以外）にも日常語を登録する
  "care-welfare-document-burden": ["書類が多い", "記録の負担", "手続きの負担"],
  "childcare-mismatch-resolution": ["保育園に入れない", "利用保留", "待機児童", "ほいく"],
  "ijime": ["いじめ相談", "学校のいじめ", "いじめ対応"],
  "insurance-premium-transparency": ["国保が高い", "介護保険料", "保険料の決まり方"],
  "foreign-residents-support": ["外国人", "多言語", "言葉の壁"],
  "akiya-vacant-houses": ["空き家", "空き家の活用", "近所の空き家", "あきや"],
  "community-new-residents": ["自治会", "引っ越してきた", "地域活動"],
  "condominium-management-support": ["マンション管理", "管理組合", "マンションの老朽化"],
  "forest-management-and-pollen": ["花粉症", "スギ", "森林"],
  "school-club-activities": ["部活動", "部活", "地域移行", "ぶかつ"],
  "sme-promotion-ordinance": ["中小企業", "事業承継", "創業支援"],
};
