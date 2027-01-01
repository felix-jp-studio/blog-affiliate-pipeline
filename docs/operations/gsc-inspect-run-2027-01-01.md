# GSC 検査バッチ実行ログ（2027-01-01）

> 自動生成 — `scripts/gsc/inspect-batch.mjs`

| 項目           | 値                              |
| -------------- | ------------------------------- |
| モード         | api+api-only                    |
| プロパティ     | `https://sim-hikari-guide.com/` |
| キュー合計     | 273                             |
| pending        | 9                               |
| indexed        | 264                             |
| 今回バッチ     | 10 / 10                         |
| 生成日時 (UTC) | 2027-01-01T04:21:12.326Z        |

## 結果

|   # | slug                              | UI       | API verdict | indexed | 備考 |
| --: | --------------------------------- | -------- | ----------- | :-----: | ---- |
|   1 | wimax-keiyaku-error-fix           | api-only | NEUTRAL     |   ⏳    |      |
|   2 | sim-mnp-campaign-hikaku-2026      | api-only | NEUTRAL     |   ⏳    |      |
|   3 | iijmio-kaituu-dekinai-fix         | api-only | NEUTRAL     |   ⏳    |      |
|   4 | ahamo-oomori-option-fuyou         | api-only | NEUTRAL     |   ⏳    |      |
|   5 | senior-smartphone-sim-hikaku-2026 | api-only | NEUTRAL     |   ⏳    |      |
|   6 | hikari-router-henkou-houhou       | api-only | NEUTRAL     |   ⏳    |      |
|   7 | au-tsushin-denki-set              | api-only | NEUTRAL     |   ⏳    |      |
|   8 | wimax-norikae-tejun               | api-only | NEUTRAL     |   ⏳    |      |
|   9 | nuro-hikari-au-denki-setwari      | api-only | NEUTRAL     |   ⏳    |      |
|  10 | ahamo-linemo-uq-hikaku            | api-only | PASS        |   ✅    |      |

## コマンド

```bash
npm run gsc:inspect-batch -- --week-first --limit=10
npm run gsc:auth:login
```
