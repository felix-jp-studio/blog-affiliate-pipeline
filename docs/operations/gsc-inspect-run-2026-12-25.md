# GSC 検査バッチ実行ログ（2026-12-25）

> 自動生成 — `scripts/gsc/inspect-batch.mjs`

| 項目           | 値                              |
| -------------- | ------------------------------- |
| モード         | api+api-only                    |
| プロパティ     | `https://sim-hikari-guide.com/` |
| キュー合計     | 267                             |
| pending        | 26                              |
| indexed        | 241                             |
| 今回バッチ     | 10 / 30                         |
| 生成日時 (UTC) | 2026-12-25T03:40:19.444Z        |

## 結果

|   # | slug                              | UI       | API verdict | indexed | 備考 |
| --: | --------------------------------- | -------- | ----------- | :-----: | ---- |
|   1 | sim-iphone-sono-mama-hikaku       | api-only | PASS        |   ✅    |      |
|   2 | iijmio-kaituu-dekinai-fix         | api-only | NEUTRAL     |   ⏳    |      |
|   3 | ahamo-oomori-option-fuyou         | api-only | NEUTRAL     |   ⏳    |      |
|   4 | senior-smartphone-sim-hikaku-2026 | api-only | NEUTRAL     |   ⏳    |      |
|   5 | hikari-router-henkou-houhou       | api-only | NEUTRAL     |   ⏳    |      |
|   6 | au-tsushin-denki-set              | api-only | NEUTRAL     |   ⏳    |      |
|   7 | wimax-norikae-tejun               | api-only | NEUTRAL     |   ⏳    |      |
|   8 | mnp-yoyaku-bangou-error-fix       | api-only | PASS        |   ✅    |      |
|   9 | sim-gakusei-20gb-hikaku           | api-only | PASS        |   ✅    |      |
|  10 | povo-2-0-tsukaikata               | api-only | PASS        |   ✅    |      |

## コマンド

```bash
npm run gsc:inspect-batch -- --week-first --limit=10
npm run gsc:auth:login
```
