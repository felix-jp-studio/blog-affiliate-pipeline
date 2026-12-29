# GSC 検査バッチ実行ログ（2026-12-29）

> 自動生成 — `scripts/gsc/inspect-batch.mjs`

| 項目           | 値                              |
| -------------- | ------------------------------- |
| モード         | api+api-only                    |
| プロパティ     | `https://sim-hikari-guide.com/` |
| キュー合計     | 270                             |
| pending        | 13                              |
| indexed        | 257                             |
| 今回バッチ     | 10 / 17                         |
| 生成日時 (UTC) | 2026-12-29T05:07:20.095Z        |

## 結果

|   # | slug                              | UI       | API verdict | indexed | 備考 |
| --: | --------------------------------- | -------- | ----------- | :-----: | ---- |
|   1 | rakuten-mobile-sim-hikaku         | api-only | PASS        |   ✅    |      |
|   2 | iijmio-kaituu-dekinai-fix         | api-only | NEUTRAL     |   ⏳    |      |
|   3 | ahamo-oomori-option-fuyou         | api-only | NEUTRAL     |   ⏳    |      |
|   4 | senior-smartphone-sim-hikaku-2026 | api-only | NEUTRAL     |   ⏳    |      |
|   5 | hikari-router-henkou-houhou       | api-only | NEUTRAL     |   ⏳    |      |
|   6 | au-tsushin-denki-set              | api-only | NEUTRAL     |   ⏳    |      |
|   7 | wimax-norikae-tejun               | api-only | NEUTRAL     |   ⏳    |      |
|   8 | wimax-moushikomi-tejun            | api-only | PASS        |   ✅    |      |
|   9 | sim-kaiyaku-ato-tsukaenai-fix     | api-only | PASS        |   ✅    |      |
|  10 | sim-kaiyaku-iyakukin-hikaku       | api-only | PASS        |   ✅    |      |

## コマンド

```bash
npm run gsc:inspect-batch -- --week-first --limit=10
npm run gsc:auth:login
```
