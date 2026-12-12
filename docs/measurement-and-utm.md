# 計測とUTMの運用メモ

## 計測の目的
表示回数を増やすこと自体が目的ではない。流入元、関心（どの政策が読まれたか）、
公式LINE・フォーム・問い合わせへの移行を測り、発信と活動の改善に使う。

## 印刷物とQRコード
- 印刷済みのチラシ・名刺のQRコードは変更できない。差し替え前提の運用はしない。
- 既存印刷物の効果は、配布記録（いつ・どこで・何枚）、サイトのアクセス時刻、
  公式LINE友だち数の増減から推定する。
- 次回印刷分からは、媒体・号・配布場所別にUTM付きQRコードを使う。
  例：`?utm_source=flyer&utm_medium=print&utm_campaign=flyer_2027-01&utm_content=station`

## デジタルリンクのUTM命名規則
SNS、note、公式LINEなど変更できるリンクにはUTMを付ける。
個人が特定できる情報はUTMに入れない。

| 項目 | 例 |
|---|---|
| `utm_source` | `line`, `x`, `instagram`, `threads`, `note`, `youtube`, `facebook` |
| `utm_medium` | `message`, `social`, `video`, `referral` |
| `utm_campaign` | `weekly_2026-12-14`, `policy_care`, `profile` |
| `utm_content` | `morning`, `reel_27`, `article_051` |

## GA4イベント一覧
| イベント名 | 発生条件 | 主なパラメータ |
|---|---|---|
| `view_policy` | 個別政策ページを表示した | `policy_slug`, `policy_category`, `page_path` |
| `click_policy` | 政策カードから個別政策へ進んだ | `link_location`, `policy_slug`, `policy_category` |
| `click_line` | 公式LINEリンクを押した | `link_location`, `destination`, `destination_type` |
| `click_social` | SNS・note・YouTubeリンクを押した | `link_location`, `destination`, `destination_type` |
| `click_opinion_rules` | 暮らしの声の運用ルールへ進んだ | `link_location`, `destination`, `destination_type` |
| `click_opinion_form` | 実際の暮らしの声フォームを開いた | `link_location`, `destination`, `destination_type` |
| `click_contact_page` | 問い合わせページへ進んだ | `link_location`, `destination`, `destination_type` |
| `click_contact_form` | 実際のお問い合わせフォームを開いた | `link_location`, `destination`, `destination_type` |

リンク先URLは丸ごと送らない。個人情報や不要なクエリパラメータを含めない。

## 直接測れないもの
- Googleフォームの送信完了と公式LINEの友だち追加完了は、サイトのGA4では直接測れない。
- フォーム回答件数と公式LINE友だち数を週次で記録し、イベント数と合わせて見る。

## 内部アクセス識別
- 本人・関係者の確認アクセスを市民の反応と分けるため、関係者の端末で一度
  `https://takahide-nakamura.github.io/app/?internal=1` を開く。
  そのブラウザに識別子が保存され、GA4に `traffic_type: internal` が付く。
- 解除は `?internal=0` を一度開く。
- GA4管理画面側で内部トラフィック定義とデータフィルタの設定が別途必要。
