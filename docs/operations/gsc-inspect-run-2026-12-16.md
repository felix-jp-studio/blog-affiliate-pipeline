# GSC 検査バッチ実行ログ（2026-12-16）

> 自動生成 — `scripts/gsc/inspect-batch.mjs`

| 項目           | 値                              |
| -------------- | ------------------------------- |
| モード         | api+api-only                    |
| プロパティ     | `https://sim-hikari-guide.com/` |
| キュー合計     | 260                             |
| pending        | 33                              |
| indexed        | 227                             |
| 今回バッチ     | 10 / 35                         |
| 生成日時 (UTC) | 2026-12-16T10:28:00.786Z        |

## 結果

|   # | slug                              | UI       | API verdict | indexed | 備考 |
| --: | --------------------------------- | -------- | ----------- | :-----: | ---- |
|   1 | docomo-hikari-norikae-tejun       | api-only | PASS        |   ✅    |      |
|   2 | sim-fukukaisen-osusume            | api-only | NEUTRAL     |   ⏳    |      |
|   3 | iijmio-kaituu-dekinai-fix         | api-only | NEUTRAL     |   ⏳    |      |
|   4 | rakuten-mobile-esim-settei-tejun  | api-only | NEUTRAL     |   ⏳    |      |
|   5 | sim-apn-settei-tejun              | api-only | NEUTRAL     |   ⏳    |      |
|   6 | ahamo-oomori-option-fuyou         | api-only | NEUTRAL     |   ⏳    |      |
|   7 | senior-smartphone-sim-hikaku-2026 | api-only | NEUTRAL     |   ⏳    |      |
|   8 | hikari-router-henkou-houhou       | api-only | NEUTRAL     |   ⏳    |      |
|   9 | au-tsushin-denki-set              | api-only | NEUTRAL     |   ⏳    |      |
|  10 | 60-sim-osusume-hikaku             | api-only | PASS        |   ✅    |      |

## コマンド

```bash
npm run gsc:inspect-batch -- --week-first --limit=10
npm run gsc:auth:login
```
