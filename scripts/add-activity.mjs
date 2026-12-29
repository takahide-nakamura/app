// 公式LINE週次活動画像「たかひで通信」をサイト掲載用に変換し、記事の雛形を作る。
//
// 使い方:
//   node scripts/add-activity.mjs <画像パス> --from 2026-12-27 --to 2027-01-02 [--strip-support-box] [--force]
//   node scripts/add-activity.mjs <画像パス> --from 2026-12-06 --to 2026-12-12 --ogp-only
//
// 生成物:
//   public/images/activity/<from>-<to>.webp           本体（横1080px）
//   public/images/activity/<from>-<to>_preview.webp   一覧用（横540px）
//   public/images/activity/<from>-<to>_ogp.jpg        OGP用（1200x630、上部クロップ）
//   src/content/activities/<to>-takahide-tsushin.md   記事の雛形（既存なら触らない）
//
// --strip-support-box: 画像下部の「応援のお願い」ボックス（LINE専用文言入り）を
//   除去してから変換する。黄色い「いつも応援ありがとうございます」フッターは残す。
//   ボックスの位置は自動検出するが、除去対象が本当にそのボックスかは
//   実行前に目視で確認すること（最後の白いボックスを消すため）。
// --ogp-only: OGP画像だけを生成する（既存記事への後付け用）。
// --force: 既存の画像・記事を上書きする。
//
// 記事の雛形は draft: true で作る。「今週の主な活動」と summary を
// 画像の記載から埋めてから draft: false にすること。
//
// 画像処理には sharp を使う（Astro の任意依存として通常は入っている。
// 見つからない場合は npm install を実行する）。

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const imageDir = join(root, "public/images/activity");
const articleDir = join(root, "src/content/activities");

function fail(message) {
  console.error(`エラー: ${message}`);
  process.exit(1);
}

// ---- 引数 ----
const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith("--"));
const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const flag = (name) => args.includes(`--${name}`);

const sourcePath = positional[0];
const from = opt("from");
const to = opt("to");
if (!sourcePath || !from || !to) {
  fail("使い方: node scripts/add-activity.mjs <画像パス> --from YYYY-MM-DD --to YYYY-MM-DD [--strip-support-box] [--ogp-only] [--force]");
}
for (const [label, value] of [["--from", from], ["--to", to]]) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(value))) {
    fail(`${label} は YYYY-MM-DD 形式で指定してください: ${value}`);
  }
}
if (from > to) fail("--from が --to より後になっています");
if (!existsSync(sourcePath)) fail(`画像が見つかりません: ${sourcePath}`);

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  fail("sharp が見つかりません。npm install を実行してから再試行してください");
}

const base = `${from}-${to}`;
const mainPath = join(imageDir, `${base}.webp`);
const previewPath = join(imageDir, `${base}_preview.webp`);
const ogpPath = join(imageDir, `${base}_ogp.jpg`);
const articlePath = join(articleDir, `${to}-takahide-tsushin.md`);

// ---- 「応援のお願い」ボックスの検出と除去 ----
// フッター（黄色帯）の直上にある最後の白いボックスを探し、
// その部分を切り取って上下をつなぐ。余白（クリーム色）は残す。
async function stripSupportBox(buffer) {
  const { data, info } = await sharp(buffer)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: c } = info;
  const px = (x, y) => {
    const i = (y * w + x) * c;
    return [data[i], data[i + 1], data[i + 2]];
  };

  // 黄色フッターの開始行（左端が黄色になる最初の行、下部400px以内で探す）
  let footerTop = -1;
  for (let y = h - 400; y < h; y++) {
    const [r, g, b] = px(10, y);
    if (r > 200 && g > 130 && g < 200 && b < 90) {
      footerTop = y;
      break;
    }
  }
  if (footerTop < 0) fail("黄色いフッターが見つかりません。除去せずに手作業で確認してください");

  // 白いボックスの行かどうか（横方向の中央部で白いピクセルが過半数）
  const isWhiteRow = (y) => {
    let white = 0;
    let total = 0;
    for (let x = Math.floor(w * 0.06); x < w * 0.94; x += 10) {
      const [r, g, b] = px(x, y);
      if (r > 248 && g > 248 && b > 240) white++;
      total++;
    }
    return white / total > 0.5;
  };

  // フッターから上へ: クリーム色の余白を飛ばし、最後の白ボックスの範囲を求める。
  // ボックス内の文字行は白の割合が下がるため、25行までの非白行は
  // ボックス内として読み飛ばす（ボックス間の余白は約43行あるので区別できる）。
  let y = footerTop - 1;
  while (y > 0 && !isWhiteRow(y)) y--;
  const boxBottom = y;
  let boxTop = y;
  let nonWhiteRun = 0;
  while (y > 0) {
    if (isWhiteRow(y)) {
      boxTop = y;
      nonWhiteRun = 0;
    } else {
      nonWhiteRun++;
      if (nonWhiteRun > 25) break;
    }
    y--;
  }

  const boxHeight = boxBottom - boxTop + 1;
  if (boxHeight < 120 || boxHeight > 500 || boxTop < h * 0.5) {
    fail(
      `除去対象のボックスを特定できませんでした（検出: y=${boxTop}〜${boxBottom}, 高さ${boxHeight}px）。` +
        "構図が通常と違う可能性があるため、手作業で確認してください"
    );
  }

  // ボックス直上の余白を約40px残して切り、フッターから下をつなぐ
  const cutTop = boxTop - 3;
  const top = await sharp(buffer)
    .extract({ left: 0, top: 0, width: w, height: cutTop })
    .png()
    .toBuffer();
  const bottom = await sharp(buffer)
    .extract({ left: 0, top: footerTop, width: w, height: h - footerTop })
    .png()
    .toBuffer();
  const joined = await sharp({
    create: {
      width: w,
      height: cutTop + (h - footerTop),
      channels: 3,
      background: { r: 251, g: 245, b: 229 },
    },
  })
    .composite([
      { input: top, top: 0, left: 0 },
      { input: bottom, top: cutTop, left: 0 },
    ])
    .png()
    .toBuffer();
  console.log(`「応援のお願い」ボックスを除去しました（y=${boxTop}〜${boxBottom}）`);
  return joined;
}

// ---- OGP画像（1200x630）----
// 画像上部（題名・期間・見出し）を切り取り、横1200pxに合わせて
// 下にクリーム色の余白を足して 1200x630 にする。
async function makeOgp(buffer, outPath) {
  const meta = await sharp(buffer).metadata();
  const cropHeight = Math.round(meta.width * 0.43);
  const head = await sharp(buffer)
    .extract({ left: 0, top: 0, width: meta.width, height: Math.min(cropHeight, meta.height) })
    .resize({ width: 1200 })
    .png()
    .toBuffer();
  const headMeta = await sharp(head).metadata();
  await sharp({
    create: {
      width: 1200,
      height: 630,
      channels: 3,
      background: { r: 251, g: 245, b: 229 },
    },
  })
    .composite([{ input: head, top: 0, left: 0 }])
    .jpeg({ quality: 88 })
    .toFile(outPath);
  console.log(`OGP: ${outPath}（上部${headMeta.height}px＋余白）`);
}

mkdirSync(imageDir, { recursive: true });

if (flag("ogp-only")) {
  if (existsSync(ogpPath) && !flag("force")) fail(`既にあります: ${ogpPath}（上書きは --force）`);
  const { readFileSync } = await import("node:fs");
  await makeOgp(readFileSync(sourcePath), ogpPath);
  process.exit(0);
}

for (const p of [mainPath, previewPath, ogpPath]) {
  if (existsSync(p) && !flag("force")) fail(`既にあります: ${p}（上書きは --force）`);
}

const { readFileSync } = await import("node:fs");
let buffer = readFileSync(sourcePath);
if (flag("strip-support-box")) {
  buffer = await stripSupportBox(buffer);
}

// 本体: 横1080px WebP
const main = await sharp(buffer)
  .resize({ width: 1080 })
  .webp({ quality: 82 })
  .toBuffer({ resolveWithObject: true });
await sharp(main.data).toFile(mainPath);
console.log(`本体: ${mainPath}（${main.info.width}x${main.info.height}, ${Math.round(main.info.size / 1024)}KB）`);

// 一覧用preview: 横540px
const preview = await sharp(main.data)
  .resize({ width: 540 })
  .webp({ quality: 80 })
  .toFile(previewPath);
console.log(`preview: ${previewPath}（${preview.width}x${preview.height}, ${Math.round(preview.size / 1024)}KB）`);

await makeOgp(main.data, ogpPath);

// ---- 記事の雛形 ----
if (existsSync(articlePath) && !flag("force")) {
  console.log(`記事は既にあるため触りません: ${articlePath}`);
} else {
  const md = (d) => {
    const [, m, day] = d.split("-").map(Number);
    return `${m}月${day}日`;
  };
  const article = `---
draft: true
title: "たかひで通信（${md(from)}〜${md(to)}）"
summary: "（TODO: 活動内容が分かる要約に書き換える）"
date: "${to}"
periodStart: "${from}"
periodEnd: "${to}"
thumbnail: "images/activity/${base}.webp"
thumbnailWidth: ${main.info.width}
thumbnailHeight: ${main.info.height}
ogImage: "images/activity/${base}_ogp.jpg"
relatedPolicies: []
---

## 今週の主な活動

- （TODO: 画像の記載から3〜5行で抽出する。画像にないことは書かない）

## お手伝いしてくださる方を募集しています

ボランティアでお手伝いをしてくださる方を募集しています。駅でのご挨拶や、地域へのご挨拶まわりのお手伝いです。1日だけでも、短時間でも大丈夫です。応援していただける方は、[お問い合わせページ](../../contact/)もしくは[公式LINE](https://lin.ee/SCWJGnV)からご連絡をお願いします。
`;
  mkdirSync(articleDir, { recursive: true });
  writeFileSync(articlePath, article);
  console.log(`記事の雛形: ${articlePath}（draft: true。TODOを埋めてから draft: false に）`);
}
