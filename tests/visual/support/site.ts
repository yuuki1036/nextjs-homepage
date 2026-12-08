// スクリーンショット比較とコンソール検査で回すページの目録。
// サイトについての知識（どこを待つか・どこを隠すか）はここにだけ置く。

import { SITE_PATHS } from "../../../lib/site-pages";

export const LOCALES = ["ja", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const COLOR_SCHEMES = ["light", "dark"] as const;

export type SitePage = {
  id: string;
  path: string;
  status: 200 | 404;
  // 表示されるまで待つ要素（ハイドレーション済みの目印）
  ready: readonly string[];
  // 撮るたびに変わるので隠す領域
  masks: readonly MaskedRegion[];
};

// 隠す領域と、その中身が出たことの目印を 1 組で持つ。
// 固定高のコンテナは空でも表示されるので、region の表示だけでは待ちにならない
export type MaskedRegion = {
  region: string;
  drawn: string;
};

// components/Image.tsx が読み込み完了まで付けるクラス（opacity 0）
export const IMAGE_PENDING_CLASS = "onload";

// テーマ切替のアイコンは mount の後に描画される
const THEME_ICON = 'button[aria-label="Toggle Dark Mode"] svg';
// amCharts の ForceDirected は配置が毎回変わるので隠す。
// SkillMap が mount したかは canvas で待つ（canvas は描画の前に作られる）
const SKILL_MAP: MaskedRegion = { region: "#chartdiv", drawn: "#chartdiv canvas" };

// ページの一覧は sitemap と同じもの（lib/site-pages.ts）を使う。
// 隠す領域はパスごとにここで決める
const MASKS_BY_PATH: Readonly<Record<string, readonly MaskedRegion[]>> = {
  "/about": [SKILL_MAP]
};

// トップは "home"、ほかはパスの / を - にした名前（基準画像のファイル名になる）
const pageId = (path: string): string =>
  path === "" ? "home" : path.slice(1).replaceAll("/", "-");

const localePage = (path: string): SitePage => ({
  id: pageId(path),
  path: path === "" ? "/" : path,
  status: 200,
  ready: [THEME_ICON],
  masks: MASKS_BY_PATH[path] ?? []
});

export const PAGES: readonly SitePage[] = [
  ...SITE_PATHS.map(localePage),
  // . を含むパスは proxy の matcher から外れて CSP が付かないので使わない
  { id: "not-found", path: "/not-found-check", status: 404, ready: [], masks: [] },
  // 存在しない slug が 500 ではなく 404 を返すかを見張る（Works データの移行で崩れやすい）
  { id: "works-not-found", path: "/works/no-such-work", status: 404, ready: [], masks: [] }
];

// locale は URL のパスだけで決まる（proxy.ts）
export const urlFor = (page: SitePage, locale: Locale): string =>
  page.path === "/" ? `/${locale}` : `/${locale}${page.path}`;
