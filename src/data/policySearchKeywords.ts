/**
 * 政策検索用の同義語・関連語（表示用タグとは別）。
 * 市民が日常の言葉で探したときに公約へ届くよう、必要最小限だけ登録する。
 * 大量登録は保守性を下げるため、1政策あたり数語までに留める。
 */
export const policySearchKeywords: Record<string, string[]> = {
  // 🏥 医療・介護
  "care-certification": ["親の介護", "認定が遅い", "主治医の書類", "介護申請", "認知症"],
  "elderly-without-family-support": ["身寄り", "ひとり暮らし", "終活", "成年後見", "認知症"],
  "heatstroke-prevention-elderly": ["暑さ", "エアコン", "救急搬送"],
  "vaccine-subsidy-gaps": ["予防接種", "帯状疱疹", "肺炎球菌"],
  "child-medical-expenses-policy": ["子どもの医療費", "小児科", "病院代"],
  // 👨‍👩‍👧 子育て
  "childcare-work-support": ["保育園に入れない", "病児保育", "仕事を辞める", "利用保留"],
  "medical-care-children-gakudo": ["学童", "放課後", "看護師"],
  "futoko-learning-support": ["学校に行けない", "登校できない", "フリースクール"],
  "elementary-school-student-guidance": ["いじめ", "学級崩壊", "担任"],
  // 🏙️ 暮らし
  "support-access-and-community": ["相談先", "制度が分からない", "手続き"],
  "tonda-railway-crossing": ["踏切渋滞", "富田", "開かずの踏切"],
  "city-bus-south-frequency": ["バスが少ない", "待ち時間", "通院"],
  "cost-of-living-support": ["物価", "商品券", "水道料金", "生活費"],
  "vacant-house-ordinance": ["空き家", "近所の空き家", "倒壊"],
  "large-cultural-project-verification": ["税金の使い方", "事業費", "芥川城跡"],
  // 🛡️ 防災
  "welfare-evacuation-shelter": ["避難所", "避難できない", "災害"],
  "water-sewer-infrastructure": ["水道管", "下水道", "耐震化"],
};
