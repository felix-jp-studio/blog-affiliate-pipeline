# GSC 検査バッチ実行ログ（2026-12-26）

> 自動生成 — `scripts/gsc/inspect-batch.mjs`

| 項目           | 値                              |
| -------------- | ------------------------------- |
| モード         | api+api-only                    |
| プロパティ     | `https://sim-hikari-guide.com/` |
| キュー合計     | 268                             |
| pending        | 23                              |
| indexed        | 245                             |
| 今回バッチ     | 10 / 27                         |
| 生成日時 (UTC) | 2026-12-26T03:37:31.662Z        |

## 結果

|   # | slug                              | UI       | API verdict | indexed | 備考 |
| --: | --------------------------------- | -------- | ----------- | :-----: | ---- |
|   1 | uq-mobile-norikae-tejun           | api-only | PASS        |   ✅    |      |
|   2 | iijmio-kaituu-dekinai-fix         | api-only | NEUTRAL     |   ⏳    |      |
|   3 | ahamo-oomori-option-fuyou         | api-only | NEUTRAL     |   ⏳    |      |
|   4 | senior-smartphone-sim-hikaku-2026 | api-only | NEUTRAL     |   ⏳    |      |
|   5 | hikari-router-henkou-houhou       | api-only | NEUTRAL     |   ⏳    |      |
|   6 | au-tsushin-denki-set              | api-only | NEUTRAL     |   ⏳    |      |
|   7 | wimax-norikae-tejun               | api-only | NEUTRAL     |   ⏳    |      |
|   8 | kodomo-sim-family-hikaku          | api-only | PASS        |   ✅    |      |
|   9 | ahamo-tsunagaranai-fix            | api-only | PASS        |   ✅    |      |
|  10 | fukukaisen-esim-sim-hikaku        | api-only | PASS        |   ✅    |      |

## コマンド

```bash
npm run gsc:inspect-batch -- --week-first --limit=10
npm run gsc:auth:login
```
