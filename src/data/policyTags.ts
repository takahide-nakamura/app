import type { PolicyCategory } from "./policyCategories";

export interface PolicyTagMeta {
  reading: string;
  category: PolicyCategory | "all"; // "all" は全カテゴリー共通（重点政策など）
  label?: string;
  featured?: boolean; // 真っ先に着目させる注目タグフラグ
}

/**
 * 政策タグ辞書
 *
 * Markdown側ではタグ名（文字列）のみを記述し、
 * 読み仮名、所属カテゴリー、表示補助情報はこの辞書で一元管理します。
 */
export const policyTags: Record<string, PolicyTagMeta> = {
  // ===== 🌟 全カテゴリー共通・注目タグ =====
  "重点政策": {
    reading: "じゅうてんせいさく",
    category: "all",
    featured: true,
  },

  // ===== 🏥 医療・介護 =====
  "医療": {
    reading: "いりょう",
    category: "🏥 医療・介護",
  },
  "医療・介護": {
    reading: "いりょうかいご",
    category: "🏥 医療・介護",
  },
  "医療費": {
    reading: "いりょうひ",
    category: "🏥 医療・介護",
  },
  "介護予防": {
    reading: "かいごよぼう",
    category: "🏥 医療・介護",
  },
  "国保": {
    reading: "こくほ",
    category: "🏥 医療・介護",
  },
  "介護保険料": {
    reading: "かいごほけんりょう",
    category: "🏥 医療・介護",
  },
  "国民健康保険": {
    reading: "こくみんけんこうほけん",
    category: "🏥 医療・介護",
  },
  "高齢者": {
    reading: "こうれいしゃ",
    category: "🏥 医療・介護",
  },
  "末期がん": {
    reading: "まっきがん",
    category: "🏥 医療・介護",
  },
  "社会保障": {
    reading: "しゃかいほしょう",
    category: "🏥 医療・介護",
  },
  "特定健診": {
    reading: "とくていけんしん",
    category: "🏥 医療・介護",
  },
  "認知症支援": {
    reading: "にんちしょうしえん",
    category: "🏥 医療・介護",
  },
  "子ども医療費": {
    reading: "こどもいりょうひ",
    category: "🏥 医療・介護",
  },
  "小児医療": {
    reading: "しょうにいりょう",
    category: "🏥 医療・介護",
  },
  "小児救急": {
    reading: "しょうにきゅうきゅう",
    category: "🏥 医療・介護",
  },
  "医療費助成": {
    reading: "いりょうひじょせい",
    category: "🏥 医療・介護",
  },
  "無償化": {
    reading: "むしょうか",
    category: "🏥 医療・介護",
  },
  "障がい福祉": {
  reading: "しょうがいふくし",
  category: "🏥 医療・介護",
 },
  "ローカルルール": {
  reading: "ろーかるるーる",
  category: "🏥 医療・介護",
  },
  "健康寿命": {
   reading: "けんこうじゅみょう",
   category: "🏥 医療・介護",
  },
  "身体活動": {
   reading: "しんたいかつどう",
   category: "🏥 医療・介護",
  },
  "運動習慣": {
   reading: "うんどうしゅうかん",
   category: "🏥 医療・介護",
  },
  "高血圧": {
   reading: "こうけつあつ",
   category: "🏥 医療・介護",
  },
  "心疾患": {
   reading: "しんしっかん",
   category: "🏥 医療・介護",
  },
  "健幸ポイント": {
   reading: "けんこうぽいんと",
   category: "🏥 医療・介護",
  },
  "行動変容": {
   reading: "こうどうへんよう",
   category: "🏥 医療・介護",
  },
  "終活": {
  reading: "しゅうかつ",
  category: "🏥 医療・介護",
  },
  "成年後見": {
  reading: "せいねんこうけん",
  category: "🏥 医療・介護",
  },
  "熱中症": {
    reading: "ねっちゅうしょう",
    category: "🏥 医療・介護",
  },
  "予防接種": {
  reading: "よぼうせっしゅ",
  category: "🏥 医療・介護",
  },

  // ===== 👨‍👩‍👧 子育て =====
  "いじめ": {
    reading: "いじめ",
    category: "👨‍👩‍👧 子育て",
  },
  "大雨": {
    reading: "おおあめ",
    category: "👨‍👩‍👧 子育て",
  },
  "臨時休校": {
    reading: "りんじきゅうこう",
    category: "👨‍👩‍👧 子育て",
  },
  "部活動": {
    reading: "ぶかつどう",
    category: "👨‍👩‍👧 子育て",
  },
  "学校教育": {
    reading: "がっこうきょういく",
    category: "👨‍👩‍👧 子育て",
  },
  "学校防災": {
    reading: "がっこうぼうさい",
    category: "👨‍👩‍👧 子育て",
  },
  "子ども": {
    reading: "こども",
    category: "👨‍👩‍👧 子育て",
  },
  "子育て": {
    reading: "こそだて",
    category: "👨‍👩‍👧 子育て",
  },
  "待機児童": {
    reading: "たいきじどう",
    category: "👨‍👩‍👧 子育て",
  },
  "利用保留児": {
    reading: "りようほりゅうじ",
    category: "👨‍👩‍👧 子育て",
  },
  "保育園": {
    reading: "ほいくえん",
    category: "👨‍👩‍👧 子育て",
  },
  "こども園": {
    reading: "こどもえん",
    category: "👨‍👩‍👧 子育て",
  },
  "病児送迎": {
    reading: "びょうじそうげい",
    category: "👨‍👩‍👧 子育て",
  },
  "病児保育": {
    reading: "びょうじほいく",
    category: "👨‍👩‍👧 子育て",
  },
  "訪問支援": {
    reading: "ほうもんしえん",
    category: "👨‍👩‍👧 子育て",
  },
  "共働き": {
    reading: "ともばたらき",
    category: "👨‍👩‍👧 子育て",
  },
    "不登校": {
    reading: "ふとうこう",
    category: "👨‍👩‍👧 子育て",
  },
  "フリースクール": {
    reading: "ふりーすくーる",
    category: "👨‍👩‍👧 子育て",
  },
  "学習支援": {
    reading: "がくしゅうしえん",
    category: "👨‍👩‍👧 子育て",
  },
  "教育機会": {
    reading: "きょういくきかい",
    category: "👨‍👩‍👧 子育て",
  },
  "経済的支援": {
    reading: "けいざいてきしえん",
    category: "👨‍👩‍👧 子育て",
  },
  "進路支援": {
    reading: "しんろしえん",
    category: "👨‍👩‍👧 子育て",
  },
  "教育相談": {
  reading: "きょういくそうだん",
  category: "👨‍👩‍👧 子育て",
  },
  "医療的ケア児": {
  reading: "いりょうてきけあじ",
  category: "👨‍👩‍👧 子育て",
  },
  "学童保育": {
  reading: "がくどうほいく",
  category: "👨‍👩‍👧 子育て",
  },
    "生徒指導": {
    reading: "せいとしどう",
    category: "👨‍👩‍👧 子育て",
  },


  // ===== 🏙️ 暮らし =====
  "暮らし": {
    reading: "くらし",
    category: "🏙️ 暮らし",
  },
  "花粉症": {
    reading: "かふんしょう",
    category: "🏙️ 暮らし",
  },
  "林業": {
    reading: "りんぎょう",
    category: "🏙️ 暮らし",
  },
  "森林": {
    reading: "しんりん",
    category: "🏙️ 暮らし",
  },
  "財政": {
    reading: "ざいせい",
    category: "🏙️ 暮らし",
  },
  "文化財": {
    reading: "ぶんかざい",
    category: "🏙️ 暮らし",
  },
  "自治会": {
    reading: "じちかい",
    category: "🏙️ 暮らし",
  },
  "ごみ問題": {
    reading: "ごみもんだい",
    category: "🏙️ 暮らし",
  },
  "ゴミ出し支援": {
    reading: "ごみだししえん",
    category: "🏙️ 暮らし",
  },
  "市営バス": {
    reading: "しえいばす",
    category: "🏙️ 暮らし",
  },
  "デマンド交通": {
    reading: "でまんどこうつう",
    category: "🏙️ 暮らし",
  },
  "オンデマンド": {
    reading: "おんでまんど",
    category: "🏙️ 暮らし",
  },
  "福祉": {
    reading: "ふくし",
    category: "🏙️ 暮らし",
  },
  "無料乗車制度": {
    reading: "むりょうじょうしゃせいど",
    category: "🏙️ 暮らし",
  },
  "生活騒音": {
    reading: "せいかつそうおん",
    category: "🏙️ 暮らし",
  },
  "騒音": {
    reading: "そうおん",
    category: "🏙️ 暮らし",
  },
  "生活道路": {
   reading: "せいかつどうろ",
   category: "🏙️ 暮らし",
  },
  "夜間騒音": {
    reading: "やかんそうおん",
    category: "🏙️ 暮らし",
  },
  "行政サービス": {
    reading: "ぎょうせいさーびす",
    category: "🏙️ 暮らし",
  },
  "富田": {
    reading: "とんだ",
    category: "🏙️ 暮らし",
  },

  "踏切": {
    reading: "ふみきり",
    category: "🏙️ 暮らし",
  },

  "渋滞": {
    reading: "じゅうたい",
    category: "🏙️ 暮らし",
  },

  "阪急京都線": {
    reading: "はんきゅうきょうとせん",
    category: "🏙️ 暮らし",
  },
  "交通渋滞": {
    reading: "こうつうじゅうたい",
    category: "🏙️ 暮らし",
  },
  "信号機": {
    reading: "しんごうき",
    category: "🏙️ 暮らし",
  },
  "交通安全": {
    reading: "こうつうあんぜん",
    category: "🏙️ 暮らし",
  },
  "道路": {
    reading: "どうろ",
    category: "🏙️ 暮らし",
  },
  "移動時間": {
    reading: "いどうじかん",
    category: "🏙️ 暮らし",
  },
  "大阪府警": {
    reading: "おおさかふけい",
    category: "🏙️ 暮らし",
  },
  "道路交通": {
    reading: "どうろこうつう",
    category: "🏙️ 暮らし",
  },

  "デジタル行政": {
    reading: "でじたるぎょうせい",
    category: "🏙️ 暮らし" 
  },
  "行政手続き": {
    reading: "ぎょうせいてつづき",
    category: "🏙️ 暮らし",
  },
  "情報アクセシビリティ": {
    reading: "じょうほうあくせしびりてぃ",
    category: "🏙️ 暮らし"
  },
  "オンライン手続き": {
    reading: "おんらいんてつづき",
    category: "🏙️ 暮らし" 
  },
  "オープンデータ": { 
    reading: "おーぷんでーた", 
    category: "🏙️ 暮らし" 
  },
  "市民協働": { 
    reading: "しみんきょうどう", 
    category: "🏙️ 暮らし" 
  },
  "転入者": { 
    reading: "てんにゅうしゃ", 
    category: "🏙️ 暮らし" 
  },
  "地域コミュニティ": { 
    reading: "ちいきこみゅにてぃ", 
    category: "🏙️ 暮らし" 
  },
  "相談支援": { 
    reading: "そうだんしえん", 
    category: "🏙️ 暮らし" 
  },
  "情報発信": { 
    reading: "じょうほうはっしん", 
    category: "🏙️ 暮らし" 
  },
  "住民自治": { 
    reading: "じゅうみんじち", 
    category: "🏙️ 暮らし" 
  },
  "上下水道": {
    reading: "じょうげすいどう",
    category: "🏙️ 暮らし",
  },
  "物価高対策": {
    reading: "ぶっかだかたいさく",
    category: "🏙️ 暮らし",
  },
  "地域経済": {
    reading: "ちいきけいざい",
    category: "🏙️ 暮らし",
  },
  "生活インフラ": {
    reading: "せいかつインフラ",
    category: "🏙️ 暮らし",
  },
  "耐震化": {
    reading: "たいしんか",
    category: "🏙️ 暮らし",
  },
  "マンション": {
    reading: "まんしょん",
    category: "🏙️ 暮らし",
  },
  "空き家": {
    reading: "あきや",
    category: "🏙️ 暮らし",
  },
  "住まい": {
    reading: "すまい",
    category: "🏙️ 暮らし",
  },
  "福祉避難所": {
  reading: "ふくしひなんじょ",
  category: "🛡️ 防災",
  },

  "多文化共生": {
    reading: "たぶんかきょうせい",
    category: "🏙️ 暮らし",
  },
  "外国人住民": {
    reading: "がいこくじんじゅうみん",
    category: "🏙️ 暮らし",
  },

  // ===== 将来用・基本タグ（現時点で使用されていないタグはUIに非表示） =====
  "介護": {
    reading: "かいご",
    category: "🏥 医療・介護",
  },
  "認知症": {
    reading: "にんちしょう",
    category: "🏥 医療・介護",
  },
  "要介護認定": {
    reading: "ようかいごにんてい",
    category: "🏥 医療・介護",
  },
  "介護保険": {
    reading: "かいごほけん",
    category: "🏥 医療・介護",
  },
  "介護サービス": {
    reading: "かいごさーびす",
    category: "🏥 医療・介護",
  },
  "訪問介護": {
    reading: "ほうもんかいご",
    category: "🏥 医療・介護",
  },
  "教育": {
    reading: "きょういく",
    category: "👨‍👩‍👧 子育て",
  },
  "保育": {
    reading: "ほいく",
    category: "👨‍👩‍👧 子育て",
  },
  "避難": {
    reading: "ひなん",
    category: "🛡️ 防災",
  },
  "交通": {
    reading: "こうつう",
    category: "🏙️ 暮らし",
  },

  // ===== 🛡️ 防災 =====
  "国民保護": {
    reading: "こくみんほご",
    category: "🛡️ 防災",
  },
  "市民保護": {
    reading: "しみんほご",
    category: "🛡️ 防災",
  },
  "有事": {
    reading: "ゆうじ",
    category: "🛡️ 防災",
  },
  "防災": {
    reading: "ぼうさい",
    category: "🛡️ 防災",
  },
};

/**
 * タグのメタデータを取得
 *
 * 辞書に未登録のタグがある場合はフォールバックで握り潰さず、
 * 明示的にビルドエラー（例外）を発生させて辞書への登録を強制します。
 */
export function getPolicyTagMeta(
  tagName: string,
  _fallbackCategory?: PolicyCategory
): PolicyTagMeta {
  const meta = policyTags[tagName];
  if (!meta) {
    throw new Error(
      `[policyTags] 未登録の政策タグ "${tagName}" が使用されています。src/data/policyTags.ts の policyTags 辞書に定義を追加してください。`
    );
  }
  return meta;
}
