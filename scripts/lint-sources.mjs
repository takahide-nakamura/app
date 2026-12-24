// 出典（src/content/sources/*.md）のメタデータを軽量チェックする。
// 外部URLの死活監視はしない（相手先都合で失敗させないため）。内部整合のみ。
// 使い方: npm run lint:sources
// 終了コード: 形式エラーがあれば1、警告のみなら0。
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = new URL("../src/content/sources/", import.meta.url).pathname;
const TYPES = ["official", "statistics", "law", "research", "meeting", "other"];
const STATUSES = ["current", "historical", "archived"];

const errors = [];
const warnings = [];
const byUrl = new Map();
let missingType = 0;
let missingChecked = 0;
let missingStatus = 0;
let missingYear = 0;

const files = readdirSync(dir).filter((f) => f.endsWith(".md")).sort();

for (const file of files) {
  const text = readFileSync(join(dir, file), "utf8");
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  if (!match) {
    errors.push(`${file}: frontmatterがありません`);
    continue;
  }
  const fields = {};
  for (const line of match[1].split("\n")) {
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (m) fields[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
  }

  for (const required of ["title", "publisher", "url"]) {
    if (!fields[required]) errors.push(`${file}: ${required} が欠落しています`);
  }
  if (fields.url) {
    try {
      new URL(fields.url);
    } catch {
      errors.push(`${file}: urlの形式が不正です (${fields.url})`);
    }
    const list = byUrl.get(fields.url) ?? [];
    list.push(file);
    byUrl.set(fields.url, list);
  }
  if (fields.year === undefined || fields.year === "") {
    missingYear++;
    if (fields.year === "") warnings.push(`${file}: yearが空文字です（省略するか年を入れてください）`);
  } else if (!/^\d{4}$/.test(fields.year)) {
    errors.push(`${file}: yearの形式が不正です (${fields.year})`);
  }
  if (!fields.type) missingType++;
  else if (!TYPES.includes(fields.type))
    errors.push(`${file}: typeが不正です (${fields.type})`);
  if (!fields.status) missingStatus++;
  else if (!STATUSES.includes(fields.status))
    errors.push(`${file}: statusが不正です (${fields.status})`);
  if (!fields.checked) missingChecked++;
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(fields.checked) || Number.isNaN(Date.parse(fields.checked)))
    errors.push(`${file}: checkedの形式が不正です (${fields.checked})`);
}

// URL重複は警告のみ。議会会議録ページ等、意図的に同じURLを共有する出典があるため。
for (const [url, list] of byUrl) {
  if (list.length > 1)
    warnings.push(`URL重複 ${list.length}件: ${url} (${list.join(", ")})`);
}

console.log(`出典 ${files.length}件をチェックしました`);
console.log(
  `任意項目の欠落: type ${missingType}件 / status ${missingStatus}件 / checked ${missingChecked}件 / year ${missingYear}件`,
);
for (const w of warnings) console.log(`警告: ${w}`);
for (const e of errors) console.log(`エラー: ${e}`);
console.log(`警告 ${warnings.length}件 / エラー ${errors.length}件`);
process.exit(errors.length > 0 ? 1 : 0);
