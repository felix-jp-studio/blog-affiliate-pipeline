# GSC 検査バッチ実行ログ（2026-12-22）

> 自動生成 — `scripts/gsc/inspect-batch.mjs`

| 項目           | 値                              |
| -------------- | ------------------------------- |
| モード         | api+api-only                    |
| プロパティ     | `https://sim-hikari-guide.com/` |
| キュー合計     | 264                             |
| pending        | 34                              |
| indexed        | 230                             |
| 今回バッチ     | 10 / 34                         |
| 生成日時 (UTC) | 2026-12-22T04:38:31.861Z        |

## 結果

|   # | slug                              | UI       | API verdict | indexed | 備考 |
| --: | --------------------------------- | -------- | ----------- | :-----: | ---- |
|   1 | mnp-towa-wakariyasuku-tejun       | api-only | NEUTRAL     |   ⏳    |      |
|   2 | sim-keiyaku-fee-hikaku            | api-only | NEUTRAL     |   ⏳    |      |
|   3 | sim-fukukaisen-osusume            | api-only | NEUTRAL     |   ⏳    |      |
|   4 | iijmio-kaituu-dekinai-fix         | api-only | NEUTRAL     |   ⏳    |      |
|   5 | rakuten-mobile-esim-settei-tejun  | api-only | NEUTRAL     |   ⏳    |      |
|   6 | sim-apn-settei-tejun              | api-only | NEUTRAL     |   ⏳    |      |
|   7 | ahamo-oomori-option-fuyou         | api-only | NEUTRAL     |   ⏳    |      |
|   8 | senior-smartphone-sim-hikaku-2026 | api-only | NEUTRAL     |   ⏳    |      |
|   9 | hikari-router-henkou-houhou       | api-only | NEUTRAL     |   ⏳    |      |
|  10 | au-tsushin-denki-set              | api-only | NEUTRAL     |   ⏳    |      |

## コマンド

```bash
npm run gsc:inspect-batch -- --week-first --limit=10
npm run gsc:auth:login
```
