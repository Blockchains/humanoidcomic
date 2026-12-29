import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs, ContentShell, JsonLd } from "@/components/ContentShell";
import { ArticleRenderer } from "@/components/magazine/ArticleRenderer";
import {
  MAGAZINE_ARTICLES,
  computeWordCount,
  getArticleBySlug,
} from "@/data/magazine";
import { breadcrumbLd, graphLd, imageLd, pageMetadata } from "@/lib/seo";

const SITE = "https://humanoidcomic.com";

export function generateStaticParams() {
  return MAGAZINE_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/magazine/${article.slug}/`,
    image: article.ogImage,
    imageAlt: article.ogAlt,
    type: "article",
  });
}

export default async function MagazineArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const url = `${SITE}/magazine/${article.slug}/`;
  const wordCount = computeWordCount(article);

  const json = graphLd([
    {
      "@type": "TechArticle",
      "@id": `${url}#article`,
      headline: article.title,
      alternativeHeadline: article.shortTitle,
      description: article.seoDescription,
      url,
      inLanguage: "en",
      datePublished: article.publishedAt,
      dateModified: article.publishedAt,
      wordCount,
      articleSection: article.category,
      keywords: article.tags.join(", "),
      author: {
        "@type": "Organization",
        "@id": `${SITE}/#organization`,
        name: "Humanoid Comic",
        url: SITE,
      },
      publisher: { "@id": `${SITE}/#organization` },
      isPartOf: {
        "@type": "Periodical",
        "@id": `${SITE}/magazine/#magazine`,
        name: "HUMANOID COMIC MAGAZINE",
        url: `${SITE}/magazine/`,
      },
      image: [
        imageLd(article.ogImage, article.ogAlt, 1200, 630),
        imageLd(`${article.heroImage}.jpg`, article.heroAlt, 1200, 900),
      ],
      citation: article.references.map((r) => ({
        "@type": "CreativeWork",
        name: r.title,
        author: r.authors,
        datePublished: String(r.year),
        url: r.url,
      })),
    },
    breadcrumbLd([
      { name: "Magazine", path: "/magazine/" },
      { name: article.shortTitle, path: `/magazine/${article.slug}/` },
    ]),
  ]);

  return (
    <ContentShell>
      <JsonLd json={json} />
      <div>
        <Breadcrumbs
          items={[
            { name: "Magazine", path: "/magazine/" },
            { name: article.shortTitle },
          ]}
        />
      </div>
      <ArticleRenderer article={article} />
    </ContentShell>
  );
}
