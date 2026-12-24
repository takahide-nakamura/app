import { getCollection, getEntries } from "astro:content";
import { getBaseUrl } from "./siteUrl";

export async function getPolicy(slug: string) {
  const allPolicies = await getCollection("policies", ({ data }) => {
    return import.meta.env.PROD ? !data.draft : true;
  });

  const entry = allPolicies.find(
    (p) => p.id === slug || p.id === `${slug}.md`
  );

  if (!entry) {
    throw new Error(`Policy content not found for slug: ${slug}`);
  }

  const content = entry.data;

  // 関連活動データを参照から取得
  const activityEntries = await getEntries(
    content.relatedActivities
  );

  // 本番では下書きの活動へのリンク（タイトル表示＋404）を出さない
  const relatedActivities = activityEntries
    .filter((activity) => !import.meta.env.PROD || !activity.data.draft)
    .map((activity) => ({
      title: activity.data.title,
      summary: activity.data.summary,
      href: `${getBaseUrl()}activity/${activity.id.replace(/\.md$/, "")}/`,
    }));

  // 参考資料データを参照から取得
  const sourceEntries = await getEntries(
    content.references
  );

  // 本番では下書きの出典を出さない
  const references = sourceEntries
    .filter((source) => !import.meta.env.PROD || !source.data.draft)
    .map((source) => ({
      title: source.data.title,
      publisher: source.data.publisher,
      year: source.data.year,
      url: source.data.url,
      type: source.data.type,
      status: source.data.status,
      checked: source.data.checked,
    }));

  return {
    content,
    relatedActivities,
    references,
  };
}