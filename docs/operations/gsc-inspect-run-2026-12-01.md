# GSC 検査バッチ実行ログ（2026-12-01）

> 自動生成 — `scripts/gsc/inspect-batch.mjs`

| 項目           | 値                              |
| -------------- | ------------------------------- |
| モード         | api+api-only                    |
| プロパティ     | `https://sim-hikari-guide.com/` |
| キュー合計     | 248                             |
| pending        | 34                              |
| indexed        | 214                             |
| 今回バッチ     | 10 / 36                         |
| 生成日時 (UTC) | 2026-12-01T12:38:38.205Z        |

## 結果

|   # | slug                              | UI       | API verdict | indexed | 備考 |
| --: | --------------------------------- | -------- | ----------- | :-----: | ---- |
|   1 | home-router-speed-slow-kaizen     | api-only | PASS        |   ✅    |      |
|   2 | uq-mobile-povo-hikaku             | api-only | PASS        |   ✅    |      |
|   3 | sim-fukukaisen-osusume            | api-only | NEUTRAL     |   ⏳    |      |
|   4 | iijmio-kaituu-dekinai-fix         | api-only | NEUTRAL     |   ⏳    |      |
|   5 | rakuten-mobile-esim-settei-tejun  | api-only | NEUTRAL     |   ⏳    |      |
|   6 | tsushin-koteihi-minaoshi          | api-only | NEUTRAL     |   ⏳    |      |
|   7 | sim-apn-settei-tejun              | api-only | NEUTRAL     |   ⏳    |      |
|   8 | ahamo-oomori-option-fuyou         | api-only | NEUTRAL     |   ⏳    |      |
|   9 | senior-smartphone-sim-hikaku-2026 | api-only | NEUTRAL     |   ⏳    |      |
|  10 | hikari-router-henkou-houhou       | api-only | NEUTRAL     |   ⏳    |      |

## コマンド

```bash
npm run gsc:inspect-batch -- --week-first --limit=10
npm run gsc:auth:login
```
