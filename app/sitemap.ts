import type { MetadataRoute } from "next";
import { locales } from "lib/i18n";
import { URL as SITE_URL } from "lib/constants";
import { SITE_PATHS } from "lib/site-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_PATHS.flatMap((path) => {
    const languages = Object.fromEntries(
      locales.map((locale) => [locale, `${SITE_URL}/${locale}${path}`])
    );
    return locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      alternates: { languages }
    }));
  });
}
