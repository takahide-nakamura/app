/**
 * 政策の短い名前（カードと詳細ページのラベル用）。
 * タイトルは文章型のため、一見で何の政策か分かる短名をここで一元管理する。
 */
export const policyShortNames: Record<string, string> = {
  "care-certification": "介護認定",
  "elderly-without-family-support": "入院・その後の手続き",
  "heatstroke-prevention-elderly": "熱中症・エアコン",
  "vaccine-subsidy-gaps": "ワクチン助成",
  "child-medical-expenses-policy": "子ども医療費",
  "care-welfare-document-burden": "書類負担",
  "insurance-premium-transparency": "保険料の見える化",
  "childcare-work-support": "子育てと仕事",
  "medical-care-children-gakudo": "医療的ケア児・学童",
  "futoko-learning-support": "不登校",
  "elementary-school-student-guidance": "生徒指導専任",
  "childcare-mismatch-resolution": "保育の利用保留",
  "ijime": "いじめ対応",
  "school-club-activities": "部活動の地域展開",
  "support-access-and-community": "支援の窓口",
  "tonda-railway-crossing": "富田西踏切",
  "city-bus-south-frequency": "市バス",
  "cost-of-living-support": "物価高対策",
  "vacant-house-ordinance": "空家等対策条例",
  "large-cultural-project-verification": "大型事業の検証",
  "akiya-vacant-houses": "空き家活用",
  "condominium-management-support": "マンション管理",
  "community-new-residents": "新住民・地域",
  "sme-promotion-ordinance": "中小企業条例",
  "forest-management-and-pollen": "森林・花粉",
  "foreign-residents-support": "外国人住民支援",
  "garbage": "ごみ出し支援",
  "welfare-evacuation-shelter": "福祉避難所",
  "water-sewer-infrastructure": "上下水道",
};

export const policyShortName = (id: string): string | undefined =>
  policyShortNames[id];
