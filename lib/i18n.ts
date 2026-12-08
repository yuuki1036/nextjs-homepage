import en from "./locales/en";
import ja from "./locales/ja";

export const locales = ["ja", "en"] as const;
export type Locale = (typeof locales)[number];

// 翻訳の型は ja を基準にする。en は satisfies Messages で、キーの抜けと余りを定義側で弾く
export type Messages = typeof ja;
export const defaultLocale: Locale = "ja";

export function getTranslations(locale: string | undefined): Messages {
  return locale === "en" ? en : ja;
}

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}
