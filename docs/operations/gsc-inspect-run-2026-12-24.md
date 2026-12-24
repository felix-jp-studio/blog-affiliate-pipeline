# GSC 検査バッチ実行ログ（2026-12-24）

> 自動生成 — `scripts/gsc/inspect-batch.mjs`

| 項目           | 値                              |
| -------------- | ------------------------------- |
| モード         | api+api-only                    |
| プロパティ     | `https://sim-hikari-guide.com/` |
| キュー合計     | 266                             |
| pending        | 29                              |
| indexed        | 237                             |
| 今回バッチ     | 10 / 35                         |
| 生成日時 (UTC) | 2026-12-24T03:54:28.553Z        |

## 結果

|   # | slug                              | UI       | API verdict | indexed | 備考 |
| --: | --------------------------------- | -------- | ----------- | :-----: | ---- |
|   1 | mnp-towa-wakariyasuku-tejun       | api-only | PASS        |   ✅    |      |
|   2 | sim-keiyaku-hitsuyo-shorui-junbi  | api-only | PASS        |   ✅    |      |
|   3 | hikari-aka-lamp-tenmetsu-genin    | api-only | PASS        |   ✅    |      |
|   4 | sim-fukukaisen-osusume            | api-only | PASS        |   ✅    |      |
|   5 | iijmio-kaituu-dekinai-fix         | api-only | NEUTRAL     |   ⏳    |      |
|   6 | rakuten-mobile-esim-settei-tejun  | api-only | PASS        |   ✅    |      |
|   7 | sim-apn-settei-tejun              | api-only | PASS        |   ✅    |      |
|   8 | ahamo-oomori-option-fuyou         | api-only | NEUTRAL     |   ⏳    |      |
|   9 | senior-smartphone-sim-hikaku-2026 | api-only | NEUTRAL     |   ⏳    |      |
|  10 | hikari-router-henkou-houhou       | api-only | NEUTRAL     |   ⏳    |      |

## コマンド

```bash
npm run gsc:inspect-batch -- --week-first --limit=10
npm run gsc:auth:login
```
