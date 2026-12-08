import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { WORKS, findWorkBySlug } from "lib/works";
import { getTranslations } from "lib/i18n";
import { URL as SITE_URL, MY_NAME } from "lib/constants";
import WorksItemNormal from "components/WorksItemNormal";
import WorksItemSpec from "components/WorksItemSpec";
import WorksItemTitle from "components/WorksItemTitle";
import WorksItemMainImage from "components/WorksItemMainImage";
import WorksItemOtherImage from "components/WorksItemOtherImage";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];

  for (const post of WORKS) {
    params.push({ locale: "ja", slug: post.slug });
    params.push({ locale: "en", slug: post.slug });
  }

  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = findWorkBySlug(slug);

  if (!post) {
    return { title: "Not Found" };
  }

  return {
    title: post.title,
    description: post.overView.join(" "),
    openGraph: {
      title: post.title,
      description: post.overView.join(" "),
      type: "article",
      publishedTime: new Date(post.date).toISOString(),
      images: [
        {
          url: `${SITE_URL}/images/works/${slug}-main.png`,
          width: 896,
          height: 504,
          alt: post.title
        }
      ]
    },
    alternates: {
      canonical: `${SITE_URL}/${locale}/works/${slug}`,
      languages: {
        ja: `${SITE_URL}/ja/works/${slug}`,
        en: `${SITE_URL}/en/works/${slug}`
      }
    }
  };
}

export default async function WorksDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  const post = findWorkBySlug(slug);
  const t = getTranslations(locale);

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.overView.join(" "),
    datePublished: new Date(post.date).toISOString(),
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: MY_NAME
    },
    image: `${SITE_URL}/images/works/${slug}-main.png`
  };

  return (
    <article className="flex flex-col items-start justify-center w-full max-w-2xl mx-auto mb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <WorksItemTitle title={post.title} date={post.date} />
      <div className="prose dark:prose-dark leading-6">
        <Suspense fallback={null}>
          <WorksItemMainImage
            title={post.title}
            slug={post.slug}
            launch={post.launch}
            source={post.source}
          />
        </Suspense>

        <WorksItemNormal
          title={t.WORKS.CONTENTS.OVERVIEW}
          sentences={locale === "en" ? post.overViewEn : post.overView}
          isList={false}
        />

        {post.chronology && locale === "ja" && (
          <WorksItemNormal
            title={t.WORKS.CONTENTS.CHRONOLOGY}
            sentences={post.chronology}
            isList={true}
          />
        )}

        <WorksItemSpec title={t.WORKS.CONTENTS.SPEC} spec={post.spec} />

        {post.otherImage && (
          <Suspense fallback={null}>
            <WorksItemOtherImage title={post.title} slug={post.slug} />
          </Suspense>
        )}

        {post.others && locale === "ja" && (
          <WorksItemNormal title={t.WORKS.CONTENTS.OTHERS} sentences={post.others} isList={true} />
        )}
      </div>
    </article>
  );
}
