import type { Metadata } from "next";
import { SITE } from "@/data/curriculum";

export const DEFAULT_OG = {
  url: `${SITE}/og-cover.jpg`,
  width: 1200,
  height: 630,
  alt: "HUMANOID COMIC Issue #1 Cover: six-person robotics engineering team around humanoid prototype ORI on a gantry.",
};

export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  absoluteTitle?: boolean;
}): Metadata {
  const url = `${SITE}${opts.path}`;
  const image = opts.image
    ? { url: `${SITE}${opts.image}`, width: 1200, height: 630, alt: opts.imageAlt ?? opts.title }
    : DEFAULT_OG;
  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: {
      canonical: url,
      languages: { en: url, "x-default": url },
      types: {
        "application/rss+xml": `${SITE}/feed.xml`,
        "application/atom+xml": `${SITE}/atom.xml`,
        "application/feed+json": `${SITE}/feed.json`,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      type: opts.type ?? "website",
      url,
      siteName: "HUMANOID COMIC",
      locale: "en_GB",
      title: opts.title,
      description: opts.description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [image.url],
    },
  };
}

type Json = Record<string, unknown>;

export function breadcrumbLd(items: { name: string; path: string }[]): Json {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE}${item.path}`,
    })),
  };
}

export function imageLd(path: string, alt: string, width: number, height: number): Json {
  return {
    "@type": "ImageObject",
    url: `${SITE}${path}`,
    contentUrl: `${SITE}${path}`,
    caption: alt,
    width,
    height,
  };
}

export function graphLd(nodes: Json[]): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes });
}
