import { pledgePolicyIds } from "./pledgePolicies";
import { policyOverviews } from "./policyOverviews";
import { policyShortNames } from "./policyShortNames";
import { policySearchKeywords } from "./policySearchKeywords";

/**
 * 公約17本の必須データ検証（ビルド時に呼ぶ）。
 *
 * 概要版表示は「概要データがある場合のみ概要版」という条件だったため、
 * 概要を1本消すと詳細の一部が無言で公開される事故が起き得た。
 * 公約17本すべてに概要・短い名前・検索キーワードが揃っていることを
 * ここで強制し、欠けていればビルドを止めて気付けるようにする。
 */
export function assertPledgePolicyData(): void {
  const problems: string[] = [];
  for (const id of pledgePolicyIds) {
    const overview = policyOverviews[id];
    if (!overview) {
      problems.push(`${id}: 概要（policyOverviews）がありません`);
    } else {
      if (!overview.scene?.trim()) problems.push(`${id}: 概要の scene が空です`);
      if (!overview.now?.trim()) problems.push(`${id}: 概要の now が空です`);
      if (!overview.proposals?.length) problems.push(`${id}: 概要の proposals が空です`);
      if (!overview.change?.trim()) problems.push(`${id}: 概要の change が空です`);
    }
    if (!policyShortNames[id]?.trim()) {
      problems.push(`${id}: 短い名前（policyShortNames）がありません`);
    }
    if (!policySearchKeywords[id]?.length) {
      problems.push(`${id}: 検索キーワード（policySearchKeywords）がありません`);
    }
  }
  if (problems.length > 0) {
    throw new Error(
      `公約17本の必須データが不足しています。詳細の無言公開を防ぐためビルドを止めます:\n- ${problems.join("\n- ")}`
    );
  }
}
