/**
 * 旗艦政策（重点政策）3本。2026-12-06 に案2「柱バランス」で決定。
 * 3本柱から1本ずつ：医療・介護（柱1）／子育て（柱2）／防災（柱3）。
 * 政策一覧の冒頭セクション、トップページ、個別政策ページのバッジで共用する。
 */
export const featuredPolicyIds = [
  "elderly-without-family-support",
  "childcare-work-support",
  "welfare-evacuation-shelter",
] as const;

export const isFeaturedPolicy = (id: string): boolean =>
  (featuredPolicyIds as readonly string[]).includes(id);
