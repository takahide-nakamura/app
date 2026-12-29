import { defineCollection, reference } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import { policyCategories } from "./data/policyCategories";

/**
 * スキーマはすべて strictObject（未知キーはエラー）。
 * `draf: true` のようなキー名のタイプミスが黙って捨てられ、
 * 下書きが本番公開される事故を防ぐため。
 */

const dateSchema = z
  .string()
  .regex(
    /^\d{4}-\d{2}-\d{2}$/,
    "日付は YYYY-MM-DD 形式で指定してください"
  );

/**
 * 政策本文内の「段落」の共通構造
 */
const paragraphsSchema = z.strictObject({
  keyPoints: z.array(z.string().min(1)).optional(),
  paragraphs: z.array(z.string().min(1)).min(1),
});

/**
 * 評価セクション
 *
 * subjective:
 *   現場経験・主観的評価
 *
 * objective:
 *   公的資料・統計・制度等に基づく客観的評価
 */
const evaluationSchema = z.strictObject({
  subjective: z
    .strictObject({
      heading: z.string(),
      keyPoints: z.array(z.string().min(1)).optional(),
      paragraphs: z.array(z.string().min(1)).min(1),
    }),

  objective: z
    .strictObject({
      heading: z.string(),
      keyPoints: z.array(z.string().min(1)).optional(),
      paragraphs: z.array(z.string().min(1)).min(1),
    }),
});

/**
 * 課題1件の構造
 */
const issueSchema = z.strictObject({
  title: z.string().min(1),
  description: z.string().min(1),
});

/**
 * 政策提案1ブロックの構造
 */
const proposalSchema = z.strictObject({
  heading: z.string().min(1),
  items: z.array(z.string().min(1)).min(1),
});

/**
 * 制約・限界の構造
 */
const limitationsSchema = z.strictObject({
  keyPoints: z.array(z.string().min(1)).optional(),
  paragraphs: z.array(z.string().min(1)).min(1),
});


/* =========================================================
 * policies
 * ======================================================= */

const policies = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/policies",
  }),

  schema: z.strictObject({
    /**
     * 基本情報
     */
    title: z.string().min(1),

    description: z.string().min(1),

    /**
     * 詳細ページ冒頭の見出し（任意）
     *
     * title とほぼ同じ場合は書かない（表示側で title を使う）。
     * title より短い見出しや、日常の場面・対比を効かせた見出しに
     * する場合だけ書く。
     */
    heroTitle: z.string().min(1).optional(),

    /**
     * 旧・冒頭の説明文（任意、現在は表示しない）
     *
     * 冒頭の説明は conclusion（結論の一文）が担うため、原則書かない。
     * description は検索結果・一覧用として残す。
     */
    heroDescription: z.string().min(1).optional(),

    /**
     * 政策カテゴリー
     *
     * src/data/policyCategories.ts と同じ定義を使用する。
     */
    category: z.enum(policyCategories),

    /**
     * 検索・分類用タグ
     */
    tags: z.array(z.string().min(1)).min(1),

    /**
     * 下書きフラグ
     * true の場合は本番環境では非公開となる
     */
    draft: z.boolean().optional().default(false),

    /**
     * 詳細公開の制御（概要版／詳細版の切り替え）
     *
     * auto（既定）:
     *   src/data/policyDisplay.ts の全体設定に従う
     * summary:
     *   全体設定にかかわらず概要版のみ表示する
     * full:
     *   全体設定にかかわらず詳細まで表示する
     *
     * 開発環境（npm run dev）では、この設定にかかわらず
     * 常に詳細が表示される。
     */
    detailRelease: z
      .enum(["auto", "summary", "full"])
      .optional()
      .default("auto"),

    /**
     * 表示上の優先度（非公開の内部管理用）
     *
     * 1: 最も優先して見せたい政策
     * 2: 標準（既定）
     * 3: 補完的な政策
     *
     * 政策一覧ページで、カテゴリー内の表示順を決めるためだけに使う。
     * ページ上には表示しない。
     */
    priority: z
      .number()
      .int()
      .min(1)
      .max(3)
      .optional()
      .default(2),

    /**
     * 提案開始日（公開日）
     *
     * noteかサイトで最初に公開した日。一度決めたら変えない。
     * 公開済み（draftでない）政策では必須、下書きでは任意。
     * 必須チェックは下の superRefine で行う。
     * 将来の構造化データ（datePublished）にも使う。
     */
    published: dateSchema.optional(),

    /**
     * 最終更新日（必須）
     *
     * YYYY-MM-DD の形式に統一する。数字・提案・根拠など内容を
     * 実質的に変えたら必ず直す。誤字修正や見た目の調整では変えない。
     * 書き忘れをビルド日でごまかさないため、任意にはしない。
     * 将来の構造化データ（dateModified）にも使う。
     */
    updated: dateSchema,

    /**
     * 関連する活動
     *
     * Content Collection の reference を使用することで、
     * 存在しない活動IDを指定した場合にエラーにする。
     */
    relatedActivities: z.array(reference("activities")).default([]),

    /**
     * 参考資料
     *
     * Content Collection の reference を使用することで、
     * 存在しない出典IDを指定した場合にエラーにする。
     */
    references: z.array(reference("sources")).default([]),

    /**
     * YouTube動画
     */
    youtube: z
      .strictObject({
        title: z.string().min(1),
        url: z.url(),
      })
      .optional(),

    /**
     * 問題
     */
    problem: paragraphsSchema,

    /**
     * 評価
     */
    evaluation: evaluationSchema,

    /**
     * 課題
     */
    issues: z.array(issueSchema).min(1),

    /**
     * 政策提案
     */
    proposals: z.array(proposalSchema).min(1),

    /**
     * 制約・限界
     */
    limitations: limitationsSchema,

    /**
     * 結論の一文（見出しだけ拾って読む人向け）
     */
    conclusion: z.string().min(1),

    /**
     * 影響を受ける人
     */
    affectedPeople: z
      .array(
        z.strictObject({
          label: z.string().min(1),
          description: z.string().min(1),
        })
      )
      .min(1),

    /**
     * よくある質問
     */
    faq: z
      .array(
        z.strictObject({
          question: z.string().min(1),
          answer: z.string().min(1),
        })
      )
      .min(1),
  }).superRefine((data, ctx) => {
    // 公開済み政策には提案開始日（公開日）が必須
    if (!data.draft && !data.published) {
      ctx.addIssue({
        code: "custom",
        path: ["published"],
        message:
          "公開済みの政策には published（提案開始日＝最初に公開した日）が必要です",
      });
    }
    // 提案開始日が最終更新日より後になる矛盾を防ぐ
    if (data.published && data.published > data.updated) {
      ctx.addIssue({
        code: "custom",
        path: ["published"],
        message: `published（${data.published}）が updated（${data.updated}）より後になっています`,
      });
    }
  }),
});


/* =========================================================
 * activities
 * ======================================================= */

const activities = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/activities",
  }),
  schema: z.strictObject({
    title: z.string().min(1),
    summary: z.string().min(1),
    date: dateSchema,
    draft: z.boolean().optional().default(false),
    relatedPolicies: z.array(reference("policies")).default([]),
    thumbnail: z.string().optional(),
    thumbnailWidth: z.number().int().positive().optional(),
    thumbnailHeight: z.number().int().positive().optional(),
    /** OGP用画像（1200x630）。週次活動は scripts/add-activity.mjs が生成する */
    ogImage: z.string().optional(),
    photos: z.array(z.string()).default([]),
    periodStart: dateSchema.optional(),
    periodEnd: dateSchema.optional(),
    xUrl: z.url().optional(),
    threadsUrl: z.url().optional(),
    instagramUrl: z.url().optional(),
    youtubeUrl: z.url().optional(),
  }),
});


/* =========================================================
 * sources
 * ======================================================= */

const sources = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/sources",
  }),

  schema: z.strictObject({
    /**
     * 資料タイトル
     */
    title: z.string().min(1),

    /**
     * 発行元
     */
    publisher: z.string().min(1),

    /**
     * 発行年
     *
     * 制度ページ・法令・継続更新ページなど、
     * 特定の発行年を持たない資料では省略する。
     */
    year: z.string().optional(),

    /**
     * 資料URL
     */
    url: z.url(),

    /**
     * 資料の種類
     *
     * official:
     *   行政機関等が公表する公式資料・制度ページ
     *
     * statistics:
     *   統計・調査結果・数値資料
     *
     * law:
     *   法令・条例・制度上の根拠
     *
     * research:
     *   論文・研究・研究機関等の資料
     *
     * meeting:
     *   審議会・委員会等の会議資料・議事録
     *
     * other:
     *   上記に分類しにくい資料
     */
    type: z
      .enum([
        "official",
        "statistics",
        "law",
        "research",
        "meeting",
        "other",
      ])
      .optional(),

    /**
     * 資料の現在性
     *
     * current:
     *   現在の制度・状況を確認するための資料
     *
     * historical:
     *   過去の制度・状況・経緯を確認するために残す資料
     *
     * archived:
     *   現在は通常の根拠として使用しない資料
     */
    status: z
      .enum(["current", "historical", "archived"])
      .optional()
      .default("current"),

    /**
     * 資料・URLを最後に確認した日
     *
     * 資料の「発行日」ではなく、
     * このサイト側で内容・URLを確認した日を記録する。
     */
    checked: dateSchema.optional(),

    /**
     * 下書きフラグ
     */
    draft: z.boolean().optional().default(false),
  }),
});



/* =========================================================
 * pages
 * ======================================================= */

const pages = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/pages",
  }),
  schema: z.strictObject({
    title: z.string(),
    draft: z.boolean().optional().default(false),
    updated: dateSchema.optional(),
  }),
});


/* =========================================================
 * Export
 * ======================================================= */

export const collections = {
  policies,
  activities,
  sources,
  pages,
};