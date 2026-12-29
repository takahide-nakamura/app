// public/ 配下のSVGがブラウザで画像として読める形式かを確認する。
// 背景: LINEアイコンはXML宣言の version="1.0" が軽量化で version="1" に
// 書き換えられ、ビルドは成功するのに画像が表示されない事故が2回起きた。
// 使い方: npm run check:assets（CIでも実行）
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../public/", import.meta.url).pathname;
const errors = [];

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (entry.name.endsWith(".svg")) check(path);
  }
}

function check(path) {
  const text = readFileSync(path, "utf8");
  const rel = path.slice(root.length);
  const decl = text.match(/^<\?xml\s+version="([^"]*)"/);
  if (decl && decl[1] !== "1.0" && decl[1] !== "1.1") {
    errors.push(`${rel}: XML宣言のversion="${decl[1]}"は不正です（1.0か1.1、または宣言自体を削除）`);
  }
  if (!/<svg[\s>]/.test(text)) {
    errors.push(`${rel}: <svg>タグがありません`);
  }
  if (!/viewBox="[^"]+"/.test(text)) {
    errors.push(`${rel}: viewBoxがありません（表示サイズが崩れる原因になります）`);
  }
}

walk(root);

if (errors.length > 0) {
  console.error("SVGチェックで問題が見つかりました:");
  for (const e of errors) console.error(`- ${e}`);
  process.exit(1);
}
console.log("SVGチェック: 問題なし");
