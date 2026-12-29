/**
 * 政策別OGP画像（1200×630）を持つ政策の一覧。
 * 対象は重点政策3本＋介護認定＋書類負担の5本（改善提案7③、2026-12-30先行実施）。
 * 画像は scripts/make-policy-ogp.mjs で生成し、public/images/policy-ogp/ に置く。
 * ここにない政策は共通OGP画像（public/ogp.png）を使う。
 * 政策タイトルを変えたら、スクリプトの折り返しを直して再生成すること。
 */
export const policyOgpImages: Record<string, string> = {
  "elderly-without-family-support":
    "/images/policy-ogp/elderly-without-family-support.png",
  "childcare-work-support": "/images/policy-ogp/childcare-work-support.png",
  "welfare-evacuation-shelter":
    "/images/policy-ogp/welfare-evacuation-shelter.png",
  "care-certification": "/images/policy-ogp/care-certification.png",
  "care-welfare-document-burden":
    "/images/policy-ogp/care-welfare-document-burden.png",
};
