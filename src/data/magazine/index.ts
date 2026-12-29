import { ARTICLES_01_02 } from "./articles-01-02";
import { ARTICLES_03_04 } from "./articles-03-04";
import { ARTICLES_05_06 } from "./articles-05-06";
import { ARTICLES_07_08 } from "./articles-07-08";
import { ARTICLES_09_10 } from "./articles-09-10";
import { ARTICLES_11_13 } from "./articles-11-13";
import type { MagazineArticle, MagazineCategory } from "./types";

export * from "./types";

export const MAGAZINE_CATEGORIES: { id: string; label: MagazineCategory; accent: string }[] = [
  { id: "locomotion-hardware", label: "Locomotion & Hardware", accent: "#00E5FF" },
  { id: "dexterous-manipulation", label: "Dexterous Manipulation", accent: "#FF6B1A" },
  { id: "foundation-models-rl", label: "Foundation Models & RL", accent: "#C6FF3D" },
  { id: "safety-systems", label: "Safety & Systems", accent: "#FF2E88" },
];

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  ...ARTICLES_01_02,
  ...ARTICLES_03_04,
  ...ARTICLES_05_06,
  ...ARTICLES_07_08,
  ...ARTICLES_09_10,
  ...ARTICLES_11_13,
];

export function getArticleBySlug(slug: string): MagazineArticle | undefined {
  return MAGAZINE_ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(article: MagazineArticle): MagazineArticle[] {
  return article.relatedSlugs
    .map((s) => MAGAZINE_ARTICLES.find((a) => a.slug === s))
    .filter((a): a is MagazineArticle => Boolean(a));
}

export function computeWordCount(article: MagazineArticle): number {
  const parts: string[] = [
    article.title,
    article.deck,
    article.heroCaption,
    ...article.keyTakeaways,
    ...article.openProblems,
    ...article.whatToBuildNext,
  ];
  for (const s of article.sections) {
    parts.push(s.heading);
    for (const b of s.blocks) {
      if (b.type === "paragraph") parts.push(b.text);
      else if (b.type === "bullets") parts.push(...b.items.flatMap((i) => [i.lead, i.text]));
      else if (b.type === "equation") parts.push(b.title, b.ariaLabel, b.variables);
      else if (b.type === "table") parts.push(b.caption, ...b.headers, ...b.rows.flat());
      else if (b.type === "worked-example") parts.push(b.title, b.setup, ...b.steps, b.result);
      else if (b.type === "figure") parts.push(b.caption);
      else if (b.type === "diagram") parts.push(b.caption);
      else if (b.type === "callout") parts.push(b.title, b.body, ...(b.points ?? []));
    }
  }
  return parts
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function comicPanelHref(issue: 1 | 2 | 3, panelSlug: string): string {
  return `/issue-${issue}/${panelSlug}/`;
}
