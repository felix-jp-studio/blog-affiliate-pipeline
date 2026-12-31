# GSC 検査バッチ実行ログ（2026-12-31）

> 自動生成 — `scripts/gsc/inspect-batch.mjs`

| 項目           | 値                              |
| -------------- | ------------------------------- |
| モード         | api+api-only                    |
| プロパティ     | `https://sim-hikari-guide.com/` |
| キュー合計     | 272                             |
| pending        | 9                               |
| indexed        | 263                             |
| 今回バッチ     | 10 / 11                         |
| 生成日時 (UTC) | 2026-12-31T04:04:41.103Z        |

## 結果

|   # | slug                              | UI       | API verdict | indexed | 備考 |
| --: | --------------------------------- | -------- | ----------- | :-----: | ---- |
|   1 | wimax-keiyaku-error-fix           | api-only | NEUTRAL     |   ⏳    |      |
|   2 | iijmio-kaituu-dekinai-fix         | api-only | NEUTRAL     |   ⏳    |      |
|   3 | ahamo-oomori-option-fuyou         | api-only | NEUTRAL     |   ⏳    |      |
|   4 | senior-smartphone-sim-hikaku-2026 | api-only | NEUTRAL     |   ⏳    |      |
|   5 | hikari-router-henkou-houhou       | api-only | NEUTRAL     |   ⏳    |      |
|   6 | au-tsushin-denki-set              | api-only | NEUTRAL     |   ⏳    |      |
|   7 | wimax-norikae-tejun               | api-only | NEUTRAL     |   ⏳    |      |
|   8 | ahamo-norikae-tejun               | api-only | PASS        |   ✅    |      |
|   9 | wimax-kouji-fuyou-hikaku          | api-only | PASS        |   ✅    |      |
|  10 | nuro-hikari-au-denki-setwari      | api-only | NEUTRAL     |   ⏳    |      |

## コマンド

```bash
npm run gsc:inspect-batch -- --week-first --limit=10
npm run gsc:auth:login
```
