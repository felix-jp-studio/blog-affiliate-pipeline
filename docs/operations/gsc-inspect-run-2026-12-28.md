# GSC 検査バッチ実行ログ（2026-12-28）

> 自動生成 — `scripts/gsc/inspect-batch.mjs`

| 項目           | 値                              |
| -------------- | ------------------------------- |
| モード         | api+api-only                    |
| プロパティ     | `https://sim-hikari-guide.com/` |
| キュー合計     | 269                             |
| pending        | 16                              |
| indexed        | 253                             |
| 今回バッチ     | 10 / 20                         |
| 生成日時 (UTC) | 2026-12-28T03:40:31.887Z        |

## 結果

|   # | slug                                | UI       | API verdict | indexed | 備考 |
| --: | ----------------------------------- | -------- | ----------- | :-----: | ---- |
|   1 | iijmio-kaituu-dekinai-fix           | api-only | NEUTRAL     |   ⏳    |      |
|   2 | ahamo-oomori-option-fuyou           | api-only | NEUTRAL     |   ⏳    |      |
|   3 | senior-smartphone-sim-hikaku-2026   | api-only | NEUTRAL     |   ⏳    |      |
|   4 | hikari-router-henkou-houhou         | api-only | NEUTRAL     |   ⏳    |      |
|   5 | au-tsushin-denki-set                | api-only | NEUTRAL     |   ⏳    |      |
|   6 | wimax-norikae-tejun                 | api-only | NEUTRAL     |   ⏳    |      |
|   7 | sim-norikae-carrier-hikaku          | api-only | PASS        |   ✅    |      |
|   8 | mnp-one-stop-tejun                  | api-only | PASS        |   ✅    |      |
|   9 | wimax-speed-slow-kaizen             | api-only | PASS        |   ✅    |      |
|  10 | mnp-yoyaku-bangou-yukokigen-kakunin | api-only | PASS        |   ✅    |      |

## コマンド

```bash
npm run gsc:inspect-batch -- --week-first --limit=10
npm run gsc:auth:login
```
