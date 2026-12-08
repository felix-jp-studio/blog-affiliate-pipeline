# GSC 検査バッチ実行ログ（2026-12-08）

> 自動生成 — `scripts/gsc/inspect-batch.mjs`

| 項目           | 値                              |
| -------------- | ------------------------------- |
| モード         | api+api-only                    |
| プロパティ     | `https://sim-hikari-guide.com/` |
| キュー合計     | 253                             |
| pending        | 36                              |
| indexed        | 217                             |
| 今回バッチ     | 10 / 37                         |
| 生成日時 (UTC) | 2026-12-08T08:50:59.114Z        |

## 結果

|   # | slug                              | UI       | API verdict | indexed | 備考 |
| --: | --------------------------------- | -------- | ----------- | :-----: | ---- |
|   1 | ahamo-linemo-uq-hikaku            | api-only | NEUTRAL     |   ⏳    |      |
|   2 | hikari-kouji-nagare-junbi         | api-only | PASS        |   ✅    |      |
|   3 | sim-10gb-yasui-hikaku             | api-only | NEUTRAL     |   ⏳    |      |
|   4 | sim-fukukaisen-osusume            | api-only | NEUTRAL     |   ⏳    |      |
|   5 | iijmio-kaituu-dekinai-fix         | api-only | NEUTRAL     |   ⏳    |      |
|   6 | rakuten-mobile-esim-settei-tejun  | api-only | NEUTRAL     |   ⏳    |      |
|   7 | tsushin-koteihi-minaoshi          | api-only | NEUTRAL     |   ⏳    |      |
|   8 | sim-apn-settei-tejun              | api-only | NEUTRAL     |   ⏳    |      |
|   9 | ahamo-oomori-option-fuyou         | api-only | NEUTRAL     |   ⏳    |      |
|  10 | senior-smartphone-sim-hikaku-2026 | api-only | NEUTRAL     |   ⏳    |      |

## コマンド

```bash
npm run gsc:inspect-batch -- --week-first --limit=10
npm run gsc:auth:login
```
