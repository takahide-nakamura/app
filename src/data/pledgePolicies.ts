/**
 * 公約として前面に出す17本。2026-12-22 決定。
 * 政策一覧ではこの17本を分野ごとに表示し、残りは「その他の提案」に格下げして残す
 * （公開済みページは消さず、先行公開の証拠と検索流入を保つ）。
 * 上下水道は未公開の下書きのため、公開されるまでは一覧に16本が表示される。
 */
export const pledgePolicyIds = [
  // 🏥 医療・介護
  "care-certification",
  "elderly-without-family-support",
  "heatstroke-prevention-elderly",
  "vaccine-subsidy-gaps",
  "child-medical-expenses-policy",
  // 👨‍👩‍👧 子育て
  "childcare-work-support",
  "medical-care-children-gakudo",
  "futoko-learning-support",
  "elementary-school-student-guidance",
  // 🏙️ 暮らし
  "support-access-and-community",
  "tonda-railway-crossing",
  "city-bus-south-frequency",
  "cost-of-living-support",
  "vacant-house-ordinance",
  "large-cultural-project-verification",
  // 🛡️ 防災
  "welfare-evacuation-shelter",
  "water-sewer-infrastructure",
] as const;

export const isPledgePolicy = (id: string): boolean =>
  (pledgePolicyIds as readonly string[]).includes(id);

/**
 * 公約17本に統合した政策と、その統合先（公約）。
 * 統合元のページは消さず、統合の案内と要点だけを示す簡素な表示にする
 * （note からのリンクと先行公開の証拠を保つため）。
 */
export const integratedInto: Record<string, string> = {
  "care-welfare-document-burden": "care-certification",
  "childcare-mismatch-resolution": "childcare-work-support",
  "ijime": "elementary-school-student-guidance",
  "insurance-premium-transparency": "large-cultural-project-verification",
  "foreign-residents-support": "support-access-and-community",
  "akiya-vacant-houses": "vacant-house-ordinance",
};
