import { WORKS } from "./works";

// サイトのページ一覧（locale を除いたパス。トップは ""）。
// sitemap（app/sitemap.ts）と見た目の比較（tests/visual/support/site.ts）が同じ一覧を使う
export const STATIC_PATHS = ["", "/about", "/contact", "/service", "/works"] as const;

export const WORK_PATHS = WORKS.map((work) => `/works/${work.slug}`);

export const SITE_PATHS: readonly string[] = [...STATIC_PATHS, ...WORK_PATHS];
