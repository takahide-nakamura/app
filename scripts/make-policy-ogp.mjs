// 政策別OGP画像（1200×630）を生成する。
// 対象は重点政策3本＋介護認定＋書類負担の5本（改善提案7③、2026-12-30先行実施）。
// 画像に入れるのは政策タイトル・短い名前・サイト名・氏名のみで、新しい主張・数字は入れない。
// タイトルは政策Markdownの title と一致することを生成時に検証する。
// 使い方: npm run ogp:policy
// 前提: 日本語フォント（Noto Sans CJK JP等）がfontconfigで使える環境。
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const root = new URL("..", import.meta.url).pathname;
const outDir = join(root, "public/images/policy-ogp");
mkdirSync(outDir, { recursive: true });

// 分野色は政策カードの短い名前ラベル（PolicyCard.astro）と同じ色分け
const FIELD_COLORS = {
  medical: { dark: "#0b5c53", light: "#e6f4f1" },
  childcare: { dark: "#9d174d", light: "#fdf2f8" },
  disaster: { dark: "#991b1b", light: "#fef2f2" },
  living: { dark: "#043e80", light: "#e8eef6" },
};
const PERSONAL = "#D0A632"; // 個人カラー
const TITLE_COLOR = "#1a2a44";

// lines はタイトルの折り返し指定。連結するとMarkdownのtitleと一致しなければならない
const TARGETS = [
  {
    slug: "elderly-without-family-support",
    shortName: "入院・その後の手続き",
    field: "medical",
    featured: true,
    lines: [
      "頼れる人が近くにいない高齢者が、",
      "救急も入院もその後の手続きも、",
      "一人で抱え込まなくてよい",
      "仕組みを提案します",
    ],
  },
  {
    slug: "childcare-work-support",
    shortName: "子育てと仕事",
    field: "childcare",
    featured: true,
    lines: ["子育てで仕事と収入を", "諦めなくてよい高槻へ"],
  },
  {
    slug: "welfare-evacuation-shelter",
    shortName: "福祉避難所",
    field: "disaster",
    featured: true,
    lines: [
      "個別避難計画の行き先を",
      "福祉避難所に。直接避難と",
      "受入人数の見える化を提案します",
    ],
  },
  {
    slug: "care-certification",
    shortName: "介護認定",
    field: "medical",
    featured: false,
    lines: ["介護保険手続きの", "迅速化を求めます"],
  },
  {
    slug: "care-welfare-document-burden",
    shortName: "書類負担",
    field: "medical",
    featured: false,
    lines: ["書類より、", "利用者と向き合う時間を。"],
  },
];

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// 全角文字の概算幅（font-sizeの1.0倍）でピルの幅を決める
const textWidth = (s, fontSize) => [...s].length * fontSize;

function readTitle(slug) {
  const md = readFileSync(join(root, `src/content/policies/${slug}.md`), "utf8");
  const m = md.match(/^title:\s*"?([^"\n]+)"?\s*$/m);
  if (!m) throw new Error(`${slug}: titleが見つかりません`);
  return m[1].trim();
}

function buildSvg({ shortName, field, featured, lines }) {
  const color = FIELD_COLORS[field];
  const fontSize = lines.length >= 4 ? 52 : lines.length === 3 ? 58 : 68;
  const lineHeight = Math.round(fontSize * 1.45);
  // ラベル（〜120）と下帯（520〜）の間でタイトル塊を縦中央に置く
  const blockHeight = lineHeight * (lines.length - 1) + fontSize;
  const titleY = Math.round(150 + (350 - blockHeight) / 2 + fontSize * 0.85);
  const labelFont = 30;
  const labelW = textWidth(shortName, labelFont) + 48;
  const featuredW = featured ? textWidth("重点政策", labelFont) + 48 : 0;

  const titleText = lines
    .map(
      (line, i) =>
        `<text x="90" y="${titleY + i * lineHeight}" font-size="${fontSize}" font-weight="bold" fill="${TITLE_COLOR}">${esc(line)}</text>`,
    )
    .join("\n    ");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" font-family="'Noto Sans CJK JP', sans-serif">
  <rect width="1200" height="630" fill="#ffffff"/>
  <rect width="24" height="630" fill="${color.dark}"/>
  <rect x="90" y="64" width="${labelW}" height="56" rx="28" fill="${color.light}"/>
  <text x="${90 + labelW / 2}" y="103" font-size="${labelFont}" font-weight="bold" fill="${color.dark}" text-anchor="middle">${esc(shortName)}</text>
  ${
    featured
      ? `<rect x="${90 + labelW + 20}" y="64" width="${featuredW}" height="56" rx="28" fill="${PERSONAL}"/>
  <text x="${90 + labelW + 20 + featuredW / 2}" y="103" font-size="${labelFont}" font-weight="bold" fill="#ffffff" text-anchor="middle">重点政策</text>`
      : ""
  }
    ${titleText}
  <rect y="520" width="1200" height="110" fill="${PERSONAL}"/>
  <text x="90" y="590" font-size="42" font-weight="bold" fill="#ffffff">もっと住みやすい高槻へ</text>
  <text x="1110" y="590" font-size="42" font-weight="bold" fill="#ffffff" text-anchor="end">中村たかひで</text>
</svg>`;
}

for (const target of TARGETS) {
  const title = readTitle(target.slug);
  if (target.lines.join("") !== title) {
    throw new Error(
      `${target.slug}: 折り返し連結「${target.lines.join("")}」がtitle「${title}」と一致しません`,
    );
  }
  const out = join(outDir, `${target.slug}.png`);
  await sharp(Buffer.from(buildSvg(target))).png().toFile(out);
  console.log(`生成: public/images/policy-ogp/${target.slug}.png`);
}
