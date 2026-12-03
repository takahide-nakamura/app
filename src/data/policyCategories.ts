export const policyCategories = [
  "🏥 医療・介護",
  "👨‍👩‍👧 子育て",
  "🏙️ 暮らし",
  "🛡️ 防災",
] as const;

export type PolicyCategory = (typeof policyCategories)[number];