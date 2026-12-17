# GSC 検査バッチ実行ログ（2026-12-17）

> 自動生成 — `scripts/gsc/inspect-batch.mjs`

| 項目           | 値                              |
| -------------- | ------------------------------- |
| モード         | api+api-only                    |
| プロパティ     | `https://sim-hikari-guide.com/` |
| キュー合計     | 260                             |
| pending        | 32                              |
| indexed        | 228                             |
| 今回バッチ     | 10 / 33                         |
| 生成日時 (UTC) | 2026-12-17T03:45:02.346Z        |

## 結果

|   # | slug                              | UI       | API verdict | indexed | 備考 |
| --: | --------------------------------- | -------- | ----------- | :-----: | ---- |
|   1 | sim-fukukaisen-osusume            | api-only | NEUTRAL     |   ⏳    |      |
|   2 | iijmio-kaituu-dekinai-fix         | api-only | NEUTRAL     |   ⏳    |      |
|   3 | rakuten-mobile-esim-settei-tejun  | api-only | NEUTRAL     |   ⏳    |      |
|   4 | sim-apn-settei-tejun              | api-only | NEUTRAL     |   ⏳    |      |
|   5 | ahamo-oomori-option-fuyou         | api-only | NEUTRAL     |   ⏳    |      |
|   6 | senior-smartphone-sim-hikaku-2026 | api-only | NEUTRAL     |   ⏳    |      |
|   7 | hikari-router-henkou-houhou       | api-only | NEUTRAL     |   ⏳    |      |
|   8 | au-tsushin-denki-set              | api-only | NEUTRAL     |   ⏳    |      |
|   9 | wimax-norikae-tejun               | api-only | NEUTRAL     |   ⏳    |      |
|  10 | sim-kakehoudai-kaiyaku-houhou     | api-only | PASS        |   ✅    |      |

## コマンド

```bash
npm run gsc:inspect-batch -- --week-first --limit=10
npm run gsc:auth:login
```
