import type { Metadata } from "next";
import { IssueReaderClient } from "@/components/IssueReaderClient";

export const metadata: Metadata = {
  title: "Issue #3: Two Speeds — Humanoid Foundation Models and Whole-Body Control",
  description:
    "Read Issue #3 of HUMANOID COMIC: a 12-panel lesson in humanoid robot foundation models and whole-body control, from vision-language-action models, dual-system designs and action chunking to flow matching, FAST tokens, the data pyramid, parallel RL and retargeting.",
  alternates: {
    canonical: "https://humanoidcomic.com/issue-3/",
    types: { "application/rss+xml": "https://humanoidcomic.com/feed.xml" },
  },
  openGraph: {
    type: "article",
    url: "https://humanoidcomic.com/issue-3/",
    siteName: "HUMANOID COMIC",
    title: "Issue #3: Two Speeds — Humanoid Foundation Models and Whole-Body Control",
    description:
      "Slow plan, fast body. A 12-panel lesson in humanoid foundation models: VLA policies, System 2 and System 1, action chunks, flow matching, robot data and whole-body control.",
    images: [
      {
        url: "https://humanoidcomic.com/art/i3-panel-12-bowl-delivered.jpg",
        width: 864,
        height: 1152,
        alt: "ORI walks across the robotics lab carrying a bowl with the egg inside while the engineering crew cheers.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Issue #3: Two Speeds — Humanoid Foundation Models and Whole-Body Control",
    description:
      "Slow plan, fast body. VLA models, dual systems, action chunks, flow matching and whole-body control in 12 panels.",
    images: ["https://humanoidcomic.com/art/i3-panel-12-bowl-delivered.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ComicIssue",
  issueNumber: "3",
  name: "Two Speeds",
  url: "https://humanoidcomic.com/issue-3/",
  datePublished: "2026-12-29",
  image: "https://humanoidcomic.com/art/i3-panel-12-bowl-delivered.jpg",
  isPartOf: { "@type": "ComicSeries", "@id": "https://humanoidcomic.com/#series", name: "HUMANOID COMIC" },
  publisher: { "@id": "https://humanoidcomic.com/#organization" },
  about: [
    "Humanoid robot foundation models",
    "Vision-language-action models",
    "Action chunking and flow matching",
    "Whole-body control",
  ],
};

export default function Issue3Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <IssueReaderClient issueNumber={3} />
    </>
  );
}
