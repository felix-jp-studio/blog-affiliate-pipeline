import type { CategorySlug } from "./category-meta";
import { homeFeaturedSlugs } from "./home-featured.ts";

export type HubFeaturedArticle = {
  slug: string;
  label: string;
};

export type HubArticleMesh = {
  hubLabel: string;
  hubHref: string;
  intro: string;
  featured: HubFeaturedArticle[];
};

/** Fixed Hub ↔ article link mesh for primary category hubs. */
export const hubArticleMesh: Partial<Record<CategorySlug, HubArticleMesh>> = {
  sim: {
    hubLabel: "格安SIM",
    hubHref: "/sim",
    intro:
      "格安SIMカテゴリの代表的な比較・乗り換え・用途別おすすめ記事です。まずは総合比較かキャリア比較から確認してください。",
    featured: [
      {
        slug: "sim-osusume-hikaku-2026",
        label: "2026年版 格安SIM比較",
      },
      {
        slug: "sim-carrier-hikaku",
        label: "キャリア vs MVNO 比較",
      },
      {
        slug: "sim-norikae-osusume",
        label: "格安SIM 乗り換えおすすめ",
      },
      {
        slug: "sim-5g-taiou-hikaku",
        label: "5G対応 格安SIM比較",
      },
      {
        slug: "sim-senior-osusume",
        label: "シニア向け格安SIM",
      },
      {
        slug: "sim-20gb-osusume",
        label: "20GBプランの選び方",
      },
      {
        slug: "sim-20gb-hikaku-2026",
        label: "格安SIM 20GB 比較 2026",
      },
      {
        slug: "sim-unlimited-data",
        label: "データ無制限 格安SIM",
      },
      {
        slug: "sim-museigen-hikaku-osusume",
        label: "格安SIM 無制限 比較",
      },
      {
        slug: "povo-fee-hikaku-2026",
        label: "povo 料金 比較 2026",
      },
      {
        slug: "sim-1gb-fee-hikaku",
        label: "格安SIM 1GB 料金比較",
      },
      {
        slug: "shinseikatsu-sim-hikaku",
        label: "新生活 格安SIM 比較",
      },
      {
        slug: "sim-norikae-campaign-hikaku",
        label: "格安SIM 乗換キャンペーン",
      },
      {
        slug: "3-hikkoshi-sim-campaign",
        label: "3月 引っ越し 格安SIM",
      },
      {
        slug: "sim-gakusei-osusume",
        label: "学生向け 格安SIM",
      },
      {
        slug: "sim-kodomo-osusume",
        label: "子供向け 格安SIM",
      },
      {
        slug: "sim-houjin-osusume",
        label: "法人向け 格安SIM",
      },
      {
        slug: "sim-fukukaisen-osusume",
        label: "格安SIM 副回線",
      },
      {
        slug: "sim-tethering-osusume",
        label: "テザリング 格安SIM",
      },
      {
        slug: "sim-kakehoudai-yasui",
        label: "通話かけ放題 安い比較",
      },
      {
        slug: "sim-tuuwa-teigaku-hikaku",
        label: "通話定額 比較",
      },
      {
        slug: "smartphone-setwari-hikaku",
        label: "スマホ セット割 比較",
      },
      {
        slug: "mnp-reservation-number",
        label: "MNP予約番号 取得方法",
      },
      {
        slug: "sim-mnp-tejun",
        label: "格安SIM MNP 手順",
      },
      {
        slug: "mnp-norikae-osusume-2026",
        label: "MNP 乗り換え 2026",
      },
      {
        slug: "rakuten-mobile-switch",
        label: "楽天モバイル 乗り換え",
      },
      {
        slug: "esim-norikae-sokujitsu",
        label: "eSIM 乗り換え 即日",
      },
      {
        slug: "ahamo-kaiyaku-tejun",
        label: "ahamo 解約手順",
      },
      {
        slug: "uq-mobile-kaiyaku-tejun",
        label: "UQモバイル 解約手順",
      },
      {
        slug: "ymobile-kaiyaku-tejun",
        label: "ワイモバイル 解約手順",
      },
      {
        slug: "esim-kishu-henkou-tejun",
        label: "eSIM 機種変更手順",
      },
      {
        slug: "esim-saihakko-tejun",
        label: "eSIM 再発行手順",
      },
      {
        slug: "sim-tethering-settei-houhou",
        label: "格安SIM テザリング設定",
      },
      {
        slug: "rakuten-mobile-mnp-tejun",
        label: "楽天モバイル MNP手順",
      },
      {
        slug: "rakuten-mobile-kaiyaku-tejun",
        label: "楽天モバイル 解約手順",
      },
      {
        slug: "linemo-kaiyaku-tejun",
        label: "LINEMO 解約手順",
      },
      {
        slug: "linemo-kishu-henkou-tejun",
        label: "LINEMO 機種変更手順",
      },
      {
        slug: "sim-kishu-henkou-tejun",
        label: "格安SIM 機種変更",
      },
      {
        slug: "ahamo-esim-settei-tejun",
        label: "ahamo eSIM 設定",
      },
      {
        slug: "uq-mobile-esim-settei-tejun",
        label: "UQモバイル eSIM 設定",
      },
      {
        slug: "sim-apn-settei-tejun",
        label: "格安SIM APN 設定手順",
      },
      {
        slug: "povo-esim-settei-tejun",
        label: "povo eSIM 設定",
      },
      {
        slug: "mineo-esim-settei-tejun",
        label: "mineo eSIM 設定",
      },
      {
        slug: "linemo-esim-settei-tejun",
        label: "LINEMO eSIM 設定",
      },
      {
        slug: "povo-kaiyaku-tejun",
        label: "povo 解約手順",
      },
      {
        slug: "mineo-kaiyaku-tejun",
        label: "mineo 解約手順",
      },
      {
        slug: "rakuten-mobile-esim-settei-tejun",
        label: "楽天モバイル eSIM 設定",
      },
      {
        slug: "iijmio-esim-settei-tejun",
        label: "IIJmio eSIM 設定",
      },
      {
        slug: "iijmio-kaiyaku-tejun",
        label: "IIJmio 解約手順",
      },
      {
        slug: "uq-mobile-kishu-henkou-tejun",
        label: "UQモバイル 機種変更",
      },
      {
        slug: "iphone-sono-mama-sim",
        label: "iPhone そのまま 格安SIM",
      },
      {
        slug: "ahamo-povo-hikaku",
        label: "ahamo vs povo 比較",
      },
      {
        slug: "linemo-ahamo-hikaku",
        label: "LINEMO vs ahamo 比較",
      },
      {
        slug: "rakuten-mobile-uq-mobile-hikaku",
        label: "楽天モバイル vs UQ",
      },
      {
        slug: "ymobile-uq-mobile-hikaku",
        label: "ワイモバイル vs UQモバイル",
      },
      {
        slug: "mineo-hyoban-demerit",
        label: "mineo 評判・デメリット",
      },
      {
        slug: "linemo-hyoban-demerit",
        label: "LINEMO 評判・デメリット",
      },
      {
        slug: "iijmio-hyoban-fee",
        label: "IIJmio 評判・料金",
      },
      {
        slug: "nihon-tsushin-sim-hyoban",
        label: "日本通信SIM 評判",
      },
      {
        slug: "povo-data-yoryou-tsuika-houhou",
        label: "povo データ容量追加",
      },
      {
        slug: "ahamo-oomori-option-moushikomi-tejun",
        label: "ahamo 大盛りオプション手順",
      },
      {
        slug: "home-router-hikari-hikaku",
        label: "ホームルーター vs 光回線",
      },
      {
        slug: "home-router-hitorigurashi",
        label: "一人暮らし ホームルーター",
      },
      {
        slug: "uq-mobile-esim-settei-houhou",
        label: "UQモバイル eSIM 設定 方法の手順",
      },
      {
        slug: "family-2-lines-cheap",
        label: "家族 2 回線 安い",
      },
      {
        slug: "ymobile-esim-settei-houhou",
        label: "ワイモバイル eSIM 設定 方法の手順",
      },
      {
        slug: "linemo-esim-settei-houhou",
        label: "LINEMO eSIM 設定 方法の手順",
      },
      {
        slug: "5g-sim-speed-hikaku",
        label: "5G 格安SIM 速度 比較",
      },
      {
        slug: "mineo-esim-settei-houhou",
        label: "mineo eSIM 設定 方法の手順",
      },
      {
        slug: "5g-taiou-smartphone-sim-hikaku",
        label: "5G 対応 スマホ 格安SIM 比較",
      },
      {
        slug: "iijmio-esim-settei-houhou",
        label: "IIJmio eSIM 設定 方法の手順",
      },
      {
        slug: "docomo-5g-ahamo-uq-hikaku",
        label: "docomo 5G ahamo UQ 比較",
      },
      {
        slug: "povo-topping-kaiyaku-houhou",
        label: "povo トッピング 解約 方法の手順",
      },
      {
        slug: "senior-smartphone-sim-hikaku-2026",
        label: "シニア スマホ 格安SIM 比較 2026",
      },
      {
        slug: "60-sim-osusume-hikaku",
        label: "60代 格安SIM おすすめ 比較",
      },
      {
        slug: "senior-sim-kakehoudai-hikaku",
        label: "シニア 格安SIM かけ放題 比較",
      },
      {
        slug: "kodomo-sim-keiyaku-hikaku",
        label: "子供 格安SIM 契約 比較",
      },
      {
        slug: "sim-kakehoudai-kaiyaku-houhou",
        label: "格安SIM かけ放題 解約 方法の手順",
      },
      {
        slug: "sim-gakusei-20gb-hikaku",
        label: "格安SIM 学生 20GB 比較",
      },
      {
        slug: "povo-2-0-tsukaikata",
        label: "povo 2.0 使い方の手順",
      },
      {
        slug: "kodomo-sim-family-hikaku",
        label: "子供 格安SIM 家族 比較",
      },
      {
        slug: "rakuten-mobile-esim-settei-houhou",
        label: "楽天モバイル eSIM 設定 方法の手順",
      },
      {
        slug: "fukukaisen-esim-sim-hikaku",
        label: "副回線 eSIM 格安SIM 比較",
      },
      {
        slug: "mnp-norikae-tejun-shoshinsha",
        label: "MNP 乗り換え 手順 初心者の手順",
      },
      {
        slug: "sim-fukukaisen-osusume-hikaku",
        label: "デュアルSIM 副回線 おすすめ 比較",
      },
      {
        slug: "sim-kaituu-tejun",
        label: "格安SIM 開通 手順の手順",
      },
      {
        slug: "docomo-fukukaisen-sim-hikaku",
        label: "ドコモ 副回線 格安SIM 比較",
      },
      {
        slug: "sim-sashikae-houhou-iphone",
        label: "SIM 差し替え 方法 iPhoneの手順",
      },
      {
        slug: "mnp-norikae-campaign-hikaku-2026",
        label: "MNP 乗り換え キャンペーン 比較 2026",
      },
      {
        slug: "android-sim-settei-houhou",
        label: "Android 格安SIM 設定 方法の手順",
      },
      {
        slug: "sim-norikae-carrier-hikaku",
        label: "格安SIM 乗り換え キャリア 比較",
      },
      {
        slug: "mnp-one-stop-tejun",
        label: "MNP ワンストップ 手順の手順",
      },
      {
        slug: "sim-norikae-mnp-hikaku",
        label: "格安SIM 乗り換え MNP 比較",
      },
      {
        slug: "mnp-yoyaku-bangou-yukokigen-kakunin",
        label: "MNP 予約番号 有効期限 確認の手順",
      },
      {
        slug: "sim-kakehoudai-tsuika-houhou",
        label: "格安SIM かけ放題 追加 方法の手順",
      },
      {
        slug: "au-smart-value-setwari-hikaku",
        label: "au スマートバリュー セット割 比較",
      },
      {
        slug: "sim-kaiyaku-iyakukin-hikaku",
        label: "格安SIM 解約 違約金 比較",
      },
      {
        slug: "rakuten-mobile-kazokuwari-kanyuu-houhou",
        label: "楽天モバイル 家族割 加入 方法の手順",
      },
      {
        slug: "linemo-norikae-tejun",
        label: "LINEMO 乗り換え 手順の手順",
      },
      {
        slug: "ahamo-norikae-tejun",
        label: "ahamo 乗り換え 手順の手順",
      },
      {
        slug: "mineo-norikae-tejun",
        label: "mineo 乗り換え 手順の手順",
      },
      {
        slug: "ahamo-uq-mobile-hikaku-2026",
        label: "ahamo UQモバイル 比較 2026",
      },
      {
        slug: "iijmio-norikae-tejun",
        label: "IIJmio 乗り換え 手順の手順",
      },
      {
        slug: "ahamo-oomori-option-hikaku",
        label: "ahamo 大盛り オプション 比較",
      },
      {
        slug: "tethering-settei-houhou-sim",
        label: "テザリング 設定 方法 格安SIMの手順",
      },
      {
        slug: "uq-mobile-povo-hikaku",
        label: "UQモバイル povo 比較",
      },
      {
        slug: "esim-profile-sakujo-houhou",
        label: "eSIM プロファイル 削除 方法の手順",
      },
      {
        slug: "ahamo-linemo-uq-hikaku",
        label: "ahamo LINEMO UQ 比較",
      },
      {
        slug: "sim-10gb-yasui-hikaku",
        label: "格安SIM 10GB 安い 比較",
      },
      {
        slug: "sim-30gb-osusume-hikaku",
        label: "格安SIM 30GB おすすめ 比較",
      },
      {
        slug: "sim-100gb-hikaku",
        label: "格安SIM 100GB 比較",
      },
      {
        slug: "esim-sim-osusume-hikaku-2026",
        label: "eSIM 格安SIM おすすめ 比較 2026",
      },
      {
        slug: "mnp-towa-wakariyasuku-tejun",
        label: "MNP とは わかりやすく 手順の手順",
      },
      {
        slug: "sim-keiyaku-fee-hikaku",
        label: "格安SIM 契約 料金 比較",
      },
      {
        slug: "sim-keiyaku-hitsuyo-shorui-junbi",
        label: "格安SIM 契約 必要書類 準備の手順",
      },
      {
        slug: "sim-iphone-sono-mama-hikaku",
        label: "格安SIM iPhone そのまま 比較",
      },
      {
        slug: "uq-mobile-norikae-tejun",
        label: "UQモバイル 乗り換え 手順の手順",
      },
      {
        slug: "rakuten-mobile-sim-hikaku",
        label: "楽天モバイル 格安SIM 比較",
      },
      {
        slug: "ymobile-norikae-tejun",
        label: "ワイモバイル 乗り換え 手順の手順",
      },
      {
        slug: "sim-mnp-campaign-hikaku-2026",
        label: "格安SIM MNP キャンペーン 比較 2026",
      },
    ],
  },
  hikari: {
    hubLabel: "光回線",
    hubHref: "/hikari",
    intro:
      "光回線カテゴリの代表的な比較・乗り換え・戸建て/マンション別記事です。エリアと工事条件を確認してから比較表をご覧ください。",
    featured: [
      {
        slug: "hikari-switch-osusume",
        label: "光回線の乗り換えおすすめ",
      },
      {
        slug: "shinseikatsu-hikari-hikaku",
        label: "新生活 光回線 比較",
      },
      {
        slug: "2-hikkoshi-hikari-campaign",
        label: "2月 引っ越し 光回線",
      },
      {
        slug: "nuro-hikari-campaign",
        label: "NURO光 料金・キャンペーン",
      },
      {
        slug: "nuro-hikari-hyoban-demerit-2026",
        label: "NURO光 評判 2026",
      },
      {
        slug: "nuro-hikari-mansion-hyoban",
        label: "NURO光 マンション 評判",
      },
      {
        slug: "hikari-mansion-osusume",
        label: "マンション向け光回線",
      },
      {
        slug: "hikari-kodate-osusume",
        label: "戸建て向け光回線",
      },
      {
        slug: "nuro-hikari-au-hikari-hikaku",
        label: "NURO光 vs auひかり",
      },
      {
        slug: "hikari-1gbps-yasui",
        label: "1Gbps 安い光回線",
      },
      {
        slug: "hikari-10g-hikaku-osusume",
        label: "光回線 10G 比較",
      },
      {
        slug: "hikari-provider-chigai",
        label: "プロバイダの違い",
      },
      {
        slug: "kouji-fuyou-hikari",
        label: "工事不要 光回線",
      },
      {
        slug: "hikkoshi-hikari-tetsuzuki",
        label: "引っ越し 光回線手続き",
      },
      {
        slug: "hikkoshi-wimax-osusume",
        label: "引っ越し WiMAX おすすめ",
      },
      {
        slug: "family-hikkoshi-hikari-hikaku",
        label: "家族 引っ越し 光回線",
      },
      {
        slug: "hikari-kaituu-junbi-tejun",
        label: "光回線 開通準備",
      },
      {
        slug: "au-hikari-kaiyaku-houhou",
        label: "auひかり 解約方法",
      },
      {
        slug: "docomo-kaiyaku-tejun",
        label: "docomo光 解約手順",
      },
      {
        slug: "biglobe-hikari-kaiyaku-tejun",
        label: "ビッグローブ光 解約手順",
      },
      {
        slug: "nuro-hikari-kaiyaku-tejun",
        label: "NURO光 解約手順",
      },
      {
        slug: "nuro-hikari-kaiyaku-kin-iyakukin",
        label: "NURO光 解約金 違約金",
      },
      {
        slug: "softbank-hikari-kaiyaku-tejun",
        label: "ソフトバンク光 解約手順",
      },
      {
        slug: "hikari-provider-henkou-tejun",
        label: "光回線 プロバイダ変更",
      },
      {
        slug: "docomo-hikari-hikari-collab-hikaku",
        label: "ドコモ光 vs 光コラボ",
      },
      {
        slug: "softbank-hikari-biglobe-hikari-hikaku",
        label: "SB光 vs ビッグローブ光",
      },
      {
        slug: "wimax-fee-hikaku-2026",
        label: "WiMAX 料金比較 2026",
      },
      {
        slug: "wimax-kaiyaku-tejun",
        label: "WiMAX 解約手順",
      },
      {
        slug: "mobareco-air-wimax-hikaku",
        label: "モバレコAir vs WiMAX",
      },
      {
        slug: "hikari-setwari-fee-hikaku",
        label: "光回線 セット割 料金 比較",
      },
      {
        slug: "nuro-hikari-kaiyaku-kin-hikaku",
        label: "NURO 光 解約金 比較",
      },
      {
        slug: "wimax-home-router-osusume",
        label: "WiMAX ホームルーター おすすめ",
      },
      {
        slug: "hikari-router-henkou-houhou",
        label: "光回線 ルーター 変更 方法の手順",
      },
      {
        slug: "wimax-norikae-tejun",
        label: "WiMAX 乗り換え 手順の手順",
      },
      {
        slug: "home-router-norikae-tejun",
        label: "ホームルーター 乗り換え 手順の手順",
      },
      {
        slug: "au-setwari-hikari-sim-hikaku",
        label: "au セット割 光回線 格安SIM 比較",
      },
      {
        slug: "nuro-hikari-moushikomi-tejun",
        label: "NURO 光 申し込み 手順の手順",
      },
      {
        slug: "docomo-setwari-hikari-fee-hikaku",
        label: "ドコモ セット割 光回線 料金 比較",
      },
      {
        slug: "au-hikari-norikae-tejun",
        label: "au ひかり 乗り換え 手順の手順",
      },
      {
        slug: "hikari-kaiyaku-kin-hikaku-2026",
        label: "光回線 解約金 比較 2026",
      },
      {
        slug: "hikari-provider-henkou-houhou",
        label: "光回線 プロバイダ 変更 方法の手順",
      },
      {
        slug: "au-hikari-kaiyaku-kin-iyakukin-hikaku",
        label: "au ひかり 解約金 違約金 比較",
      },
      {
        slug: "hikari-hikkoshi-norikae-tejun",
        label: "光回線 引っ越し 乗り換え 手順の手順",
      },
      {
        slug: "softbank-hikari-kaiyaku-kin-hikaku",
        label: "ソフトバンク光 解約金 比較",
      },
      {
        slug: "wimax-moushikomi-tejun",
        label: "WiMAX 申し込み 手順の手順",
      },
      {
        slug: "home-router-settei-houhou",
        label: "ホームルーター 設定 方法の手順",
      },
      {
        slug: "wimax-5g-home-router-hikaku-2026",
        label: "WiMAX 5G ホームルーター 比較 2026",
      },
      {
        slug: "wimax-tethering-hikaku-2026",
        label: "WiMAX テザリング 比較 2026",
      },
      {
        slug: "uq-wimax-wimax-hikaku",
        label: "UQ WiMAX カシモWiMAX 比較",
      },
      {
        slug: "wimax-kouji-fuyou-hikaku",
        label: "WiMAX 工事 不要 比較",
      },
      {
        slug: "hikari-kouji-nagare-junbi",
        label: "光回線 工事 流れ 準備の手順",
      },
      {
        slug: "softbank-hikari-moushikomi-tejun",
        label: "ソフトバンク光 申し込み 手順の手順",
      },
      {
        slug: "biglobe-hikari-norikae-tejun",
        label: "ビッグローブ光 乗り換え 手順の手順",
      },
      {
        slug: "docomo-hikari-norikae-tejun",
        label: "ドコモ光 乗り換え 手順の手順",
      },
    ],
  },
  trouble: {
    hubLabel: "お困り系",
    hubHref: "/trouble",
    intro:
      "速度低下・開通遅延・障害確認など、よくあるトラブルへの対処記事です。症状に近い記事から確認してください。",
    featured: [
      {
        slug: "sim-speed-slow-fix",
        label: "格安SIM 速度が遅いとき",
      },
      {
        slug: "povo-speed-slow-fix",
        label: "povo 速度が遅いとき",
      },
      {
        slug: "iijmio-speed-slow-fix",
        label: "IIJmio 速度が遅いとき",
      },
      {
        slug: "wifi-speed-slow-kaizen",
        label: "Wi-Fi速度の改善",
      },
      {
        slug: "hikari-kaituu-itsu",
        label: "光回線 開通までの日数",
      },
      {
        slug: "softbank-hikari-shogai-kakunin",
        label: "ソフトバンク光 障害確認",
      },
      {
        slug: "ahamo-moushikomi-error-fix",
        label: "ahamo 申し込みエラー",
      },
      {
        slug: "povo-seikyu-kingaku-awanai-fix",
        label: "povo 請求金額不一致",
      },
      {
        slug: "wimax-kaiyaku-dekinai-fix",
        label: "WiMAX 解約できない",
      },
      {
        slug: "sim-tsunagaranai-fix",
        label: "格安SIM 繋がらない",
      },
      {
        slug: "hikari-kaituu-slow-fix",
        label: "光回線 開通遅い",
      },
      {
        slug: "iijmio-kaituu-dekinai-fix",
        label: "IIJmio 開通できない",
      },
      {
        slug: "tethering-dekinai-fix",
        label: "テザリング できない",
      },
      {
        slug: "mnp-error-fix",
        label: "MNP エラー 対処",
      },
      {
        slug: "ahamo-speed-slow-fix",
        label: "ahamo 速度 遅い",
      },
      {
        slug: "nuro-hikari-tsunagaranai-fix",
        label: "NURO光 繋がらない",
      },
      {
        slug: "biglobe-hikari-tsunagaranai-fix",
        label: "ビッグローブ光 繋がらない",
      },
      {
        slug: "sim-kengai-hyoji-fix",
        label: "格安SIM 圏外表示",
      },
      {
        slug: "hikari-wifi-tsunagaranai-fix",
        label: "光回線 WiFi 繋がらない",
      },
      {
        slug: "docomo-hikari-tsunagaranai-fix",
        label: "ドコモ光 繋がらない",
      },
      {
        slug: "linemo-kaituu-dekinai-fix",
        label: "LINEMO 開通できない",
      },
      {
        slug: "mineo-kaituu-dekinai-fix",
        label: "mineo 開通できない",
      },
      {
        slug: "ahamo-kaituu-dekinai-fix",
        label: "ahamo 開通できない",
      },
      {
        slug: "uq-mobile-kaituu-dekinai-fix",
        label: "UQモバイル 開通できない",
      },
      {
        slug: "povo-kaituu-dekinai-fix",
        label: "povo 開通できない",
      },
      {
        slug: "wimax-speed-slow-fix",
        label: "WiMAX 速度 遅い",
      },
      {
        slug: "home-router-speed-slow-fix",
        label: "ホームルーター 速度 遅い",
      },
      {
        slug: "esim-profile-sakujo-dekinai-fix",
        label: "eSIM プロファイル削除",
      },
      {
        slug: "mnp-yoyaku-bangou-shutoku-dekinai-fix",
        label: "MNP予約番号 取得できない",
      },
      {
        slug: "mineo-speed-slow-fix",
        label: "mineo 速度 遅い",
      },
      {
        slug: "sim-norikae-demerit",
        label: "格安SIM 乗換デメリット",
      },
      {
        slug: "rakuten-mobile-speed-slow-fix",
        label: "楽天モバイル 速度 遅い",
      },
      {
        slug: "linemo-speed-slow-fix",
        label: "LINEMO 速度 遅い",
      },
      {
        slug: "uq-mobile-speed-slow-fix",
        label: "UQモバイル 速度 遅い",
      },
      {
        slug: "mansion-hikari-slow-fix",
        label: "マンション 光回線 遅い",
      },
      {
        slug: "au-hikari-tsunagaranai-fix",
        label: "au ひかり 繋がらない 対処の原因と7つの…",
      },
      {
        slug: "softbank-hikari-speed-slow-fix",
        label: "ソフトバンク光 速度 遅い 対処の原因と7つ…",
      },
      {
        slug: "docomo-hikari-speed-slow-fix",
        label: "ドコモ光 速度 遅い 対処の原因と7つの対処法",
      },
      {
        slug: "rakuten-mobile-kengai-daigae",
        label: "楽天モバイル 圏外 代替の原因と7つの対処法",
      },
      {
        slug: "ahamo-oomori-option-fuyou",
        label: "ahamo 大盛り オプション 不要の原因と…",
      },
      {
        slug: "wimax-kaiyaku-iyakukin",
        label: "WiMAX 解約 違約金の原因と7つの対処法",
      },
      {
        slug: "sim-onsei-tuwa-dekinai-genin",
        label: "格安SIM 音声通話 できない 原因の原因と…",
      },
      {
        slug: "mnp-yoyaku-bangou-error-fix",
        label: "MNP 予約番号 エラー 対処の原因と7つの…",
      },
      {
        slug: "esim-kaituu-dekinai-fix",
        label: "eSIM 開通 できない 対処の原因と7つの…",
      },
      {
        slug: "ahamo-tsunagaranai-fix",
        label: "ahamo 繋がらない 対処の原因と7つの対処法",
      },
      {
        slug: "hikari-slow-genin-fix",
        label: "光回線 遅い 原因 対処の原因と7つの対処法",
      },
      {
        slug: "hikari-tsunagaranai-fix",
        label: "光回線 繋がらない 対処の原因と7つの対処法",
      },
      {
        slug: "nuro-hikari-kaituu-slow-genin",
        label: "NURO 光 開通 遅い 原因の原因と7つの…",
      },
      {
        slug: "au-hikari-kouji-chien-kakunin",
        label: "au ひかり 工事 遅延 確認の原因と7つの…",
      },
      {
        slug: "wimax-speed-slow-kaizen",
        label: "WiMAX 速度 遅い 改善の原因と7つの対処法",
      },
      {
        slug: "home-router-tsunagaranai-fix",
        label: "ホームルーター 繋がらない 対処の原因と7つ…",
      },
      {
        slug: "tethering-dekinai-sim",
        label: "テザリング できない 格安SIMの原因と7つ…",
      },
      {
        slug: "sim-chakushin-dekinai-fix",
        label: "格安SIM 着信 できない 対処の原因と7つ…",
      },
      {
        slug: "hikari-ipv6-taiou-kakunin-houhou",
        label: "光回線 IPv6 対応 確認 方法の原因と7…",
      },
      {
        slug: "smartphone-setwari-hanei-sarenai",
        label: "スマホ セット割 反映 されないの原因と7つ…",
      },
      {
        slug: "sim-kaiyaku-ato-tsukaenai-fix",
        label: "格安SIM 解約 後 使えない 対処の原因と…",
      },
      {
        slug: "uq-mobile-tsunagaranai-fix",
        label: "UQモバイル 繋がらない 対処の原因と7つの…",
      },
      {
        slug: "iijmio-tsunagaranai-fix",
        label: "IIJmio 繋がらない 対処の原因と7つの…",
      },
      {
        slug: "docomo-hikari-speed-slow-kaizen",
        label: "ドコモ光 速度 遅い 改善の原因と7つの対処法",
      },
      {
        slug: "wimax-kaituu-dekinai-fix",
        label: "WiMAX 開通 できない 対処の原因と7つ…",
      },
      {
        slug: "sim-esim-settei-dekinai",
        label: "格安SIM eSIM 設定 できないの原因と…",
      },
      {
        slug: "mnp-one-stop-error-fix",
        label: "MNP ワンストップ エラー 対処の原因と7…",
      },
      {
        slug: "home-router-speed-slow-kaizen",
        label: "ホームルーター 速度 遅い 改善の原因と7つ…",
      },
      {
        slug: "sim-data-tsushin-dekinai-fix",
        label: "格安SIM データ通信 できない 対処の原因…",
      },
      {
        slug: "sim-sms-okurenai-fix",
        label: "格安SIM SMS 送れない 対処の原因と7…",
      },
      {
        slug: "sim-roaming-tsukaenai-fix",
        label: "格安SIM ローミング 使えない 対処の原因…",
      },
      {
        slug: "hikari-router-tsunagaranai-fix",
        label: "光回線 ルーター 繋がらない 対処の原因と7…",
      },
      {
        slug: "hikari-aka-lamp-tenmetsu-genin",
        label: "光回線 赤ランプ 点滅 原因の原因と7つの対処法",
      },
      {
        slug: "wimax-kengai-fix",
        label: "WiMAX 圏外 対処の原因と7つの対処法",
      },
      {
        slug: "wimax-keiyaku-error-fix",
        label: "WiMAX 契約 エラー 対処の原因と7つの…",
      },
    ],
  },
  cost: {
    hubLabel: "固定費・ライフイベント",
    hubHref: "/cost",
    intro:
      "通信×固定費セット見直しの代表記事です。電気料金と通信料をセットで比較する前に、対象回線と適用条件を確認してください。",
    featured: [
      {
        slug: "au-denki-setwari",
        label: "auでんき セット割",
      },
      {
        slug: "au-smart-value-denki",
        label: "auスマートバリュー でんき",
      },
      {
        slug: "rakuten-denki-rakuten-mobile",
        label: "楽天でんき × 楽天モバイル",
      },
      {
        slug: "au-denki-fee-hikaku",
        label: "auでんき 料金比較",
      },
      {
        slug: "rakuten-denki-fee",
        label: "楽天でんき 料金",
      },
      {
        slug: "hikkoshi-tsushin-osusume",
        label: "引越し 通信 おすすめ",
      },
      {
        slug: "koteihi-tsushin-setsuyaku",
        label: "固定費 通信 節約",
      },
      {
        slug: "povo-koteihi-minaoshi",
        label: "povo 固定費 見直し",
      },
      {
        slug: "hikari-denki-matomete-setsuyaku",
        label: "光回線 電気 まとめて節約",
      },
      {
        slug: "tsushin-koteihi-minaoshi",
        label: "通信費 固定費 見直し",
      },
      {
        slug: "shinseikatsu-tsushin-koteihi",
        label: "新生活 通信 固定費",
      },
      {
        slug: "smartphone-denki-matomete",
        label: "スマホ 電気 まとめて",
      },
      {
        slug: "sim-hikari-koteihi-setsuyaku",
        label: "格安SIM 光回線 固定費節約",
      },
      {
        slug: "family-2-lines-cheap",
        label: "家族2回線を安くする",
      },
      {
        slug: "rakuten-keizai-koteihi",
        label: "楽天経済圏 固定費 見直し",
      },
      {
        slug: "hikkoshi-hikari-denki-set",
        label: "引越し 光回線 電気 セットで固定費を見直す",
      },
      {
        slug: "softbank-denki",
        label: "ソフトバンク でんきで固定費を見直す",
      },
      {
        slug: "hikari-denki-setwari",
        label: "光回線 電気 セット割で固定費を見直す",
      },
      {
        slug: "au-tsushin-denki-set",
        label: "au 通信 電気 セットで固定費を見直す",
      },
      {
        slug: "hikkoshi-internet-denki",
        label: "引越し インターネット 電気で固定費を見直す",
      },
      {
        slug: "nuro-hikari-rakuten-denki",
        label: "NURO光 楽天でんきで固定費を見直す",
      },
      {
        slug: "docomo-denki-set",
        label: "ドコモ 電気 セットで固定費を見直す",
      },
      {
        slug: "ahamo-setwari-hikari-kakunin",
        label: "ahamo セット割 光回線 確認で固定費を…",
      },
      {
        slug: "wimax-hikari-norikae-koteihi",
        label: "WiMAX 光回線 乗り換え 固定費で固定費…",
      },
      {
        slug: "rakuten-mobile-hikari-setwari-kakunin",
        label: "楽天モバイル 光回線 セット割 確認で固定費…",
      },
      {
        slug: "uq-mobile-au-denki-setwari",
        label: "UQモバイル auでんき セット割で固定費を…",
      },
      {
        slug: "iijmio-hikari-koteihi-minaoshi",
        label: "IIJmio 光回線 固定費 見直しで固定費…",
      },
      {
        slug: "hikkoshi-sim-hikari-setwari",
        label: "引越し 格安SIM 光回線 セット割で固定費…",
      },
      {
        slug: "linemo-softbank-hikari-setwari",
        label: "LINEMO ソフトバンク光 セット割で固定…",
      },
      {
        slug: "nuro-hikari-au-denki-setwari",
        label: "NURO 光 auでんき セット割で固定費を…",
      },
    ],
  },
};

export function getHubArticleMesh(
  category: CategorySlug,
): HubArticleMesh | undefined {
  return hubArticleMesh[category];
}

/** Two featured articles per category for the homepage (8 total). */
export function getHomeFeaturedArticles(): Array<
  HubFeaturedArticle & { category: CategorySlug }
> {
  const categories: CategorySlug[] = ["sim", "hikari", "trouble", "cost"];
  const featured: Array<HubFeaturedArticle & { category: CategorySlug }> = [];

  for (const category of categories) {
    const mesh = hubArticleMesh[category];
    if (!mesh) {
      continue;
    }

    const slugIndex = new Map(
      mesh.featured.map((item) => [item.slug, item] as const),
    );
    const picks =
      homeFeaturedSlugs[category] ??
      mesh.featured.slice(0, 2).map((item) => item.slug);

    for (const slug of picks) {
      const item = slugIndex.get(slug);
      if (item) {
        featured.push({ ...item, category });
      }
    }
  }

  return featured;
}
