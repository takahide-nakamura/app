/**
 * 暮らしの声のステータス定義（一元管理）
 *
 * 正本はこのファイル。運用ルール（opinions-rules.md §12）と
 * 表示側（opinions.astro）はここの表記に合わせる。
 * 公開データ（スプレッドシート）の「対応状況」列には、
 * ここのキーまたは別名（aliases）のいずれかを書く。
 */
export interface OpinionStatusDef {
  /** 公開データに書く正式なステータス名 */
  status: string;
  /** 画面に表示する名前 */
  label: string;
  icon: string;
  /** CSSクラス（status- の後ろ） */
  className: string;
  /** 解決済みとして強調表示するか */
  resolved?: boolean;
  /** 旧表記など、同じ状態として扱う別名 */
  aliases?: string[];
}

export const opinionStatuses: OpinionStatusDef[] = [
  { status: "受付済み", label: "受付済み", icon: "📩", className: "received" },
  {
    status: "内容確認中",
    label: "内容確認中",
    icon: "🔎",
    className: "checking",
    aliases: ["確認中"],
  },
  {
    status: "政策検討",
    label: "政策検討",
    icon: "📝",
    className: "considering",
    aliases: ["調査・検討中"],
  },
  {
    status: "政策対応",
    label: "政策対応",
    icon: "🔧",
    className: "in-progress",
    aliases: ["対応中"],
  },
  { status: "市に確認済み", label: "市に確認済み", icon: "🏛️", className: "city-checked" },
  { status: "市が対応予定", label: "市が対応予定", icon: "🗓️", className: "city-planned" },
  {
    status: "対応済み",
    label: "解決済み",
    icon: "✅",
    className: "resolved",
    resolved: true,
    aliases: ["対応完了"],
  },
  { status: "継続検討", label: "継続検討", icon: "🔁", className: "continued" },
  { status: "対応困難", label: "対応困難", icon: "⚠️", className: "difficult" },
  { status: "その他", label: "その他", icon: "📌", className: "other" },
];

const statusMap = new Map<string, OpinionStatusDef>();
for (const def of opinionStatuses) {
  statusMap.set(def.status, def);
  for (const alias of def.aliases ?? []) {
    statusMap.set(alias, def);
  }
}

/** 未知のステータスでも表示が壊れないよう、そのままの名前で返す */
export function resolveOpinionStatus(status: string): OpinionStatusDef {
  return (
    statusMap.get(status) ?? {
      status,
      label: status || "その他",
      icon: "📌",
      className: "other",
    }
  );
}
