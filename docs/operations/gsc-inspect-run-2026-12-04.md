# GSC 検査バッチ実行ログ（2026-12-04）

> 自動生成 — `scripts/gsc/inspect-batch.mjs`

| 項目           | 値                              |
| -------------- | ------------------------------- |
| モード         | api+api-only                    |
| プロパティ     | `https://sim-hikari-guide.com/` |
| キュー合計     | 250                             |
| pending        | 35                              |
| indexed        | 215                             |
| 今回バッチ     | 10 / 35                         |
| 生成日時 (UTC) | 2026-12-03T22:33:30.964Z        |

## 結果

|   # | slug                              | UI       | API verdict | indexed | 備考 |
| --: | --------------------------------- | -------- | ----------- | :-----: | ---- |
|   1 | sim-data-tsushin-dekinai-fix      | api-only | NEUTRAL     |   ⏳    |      |
|   2 | sim-fukukaisen-osusume            | api-only | NEUTRAL     |   ⏳    |      |
|   3 | iijmio-kaituu-dekinai-fix         | api-only | NEUTRAL     |   ⏳    |      |
|   4 | rakuten-mobile-esim-settei-tejun  | api-only | NEUTRAL     |   ⏳    |      |
|   5 | tsushin-koteihi-minaoshi          | api-only | NEUTRAL     |   ⏳    |      |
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
