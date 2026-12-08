import type { Metadata } from "next";
import { WORKS } from "lib/works";
import { getTranslations } from "lib/i18n";
import { URL as SITE_URL } from "lib/constants";
import WorksCard from "components/WorksCard";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = getTranslations(locale);

  return {
    title: "Works",
    description: t.WORKS.SUMMARY,
    alternates: {
      canonical: `${SITE_URL}/${locale}/works`,
      languages: {
        ja: `${SITE_URL}/ja/works`,
        en: `${SITE_URL}/en/works`
      }
    }
  };
}

export default async function WorksPage({ params }: Props) {
  const { locale } = await params;
  const t = getTranslations(locale);

  return (
    <div className="flex flex-col items-start justify-center w-full max-w-2xl mx-auto mb-16">
      <h1 className="mb-4 text-3xl font-bold tracking-tight text-black md:text-5xl dark:text-white">
        Works
      </h1>
      <p className="mb-16 text-gray-600 dark:text-gray-400">{t.WORKS.SUMMARY}</p>
      {WORKS.map((post) => (
        <WorksCard
          key={post.title}
          slug={post.slug}
          title={post.title}
          excerpt={locale === "en" ? post.excerptEn : post.excerpt}
          tag={post.tag}
          locale={locale}
        />
      ))}
    </div>
  );
}
