import type { Metadata } from "next";
import { IssueReaderClient } from "@/components/IssueReaderClient";

export const metadata: Metadata = {
  title: "Issue #2: Hands Down — The 22-DoF Tendon Hand and the Egg",
  description:
    "Read Issue #2 of HUMANOID COMIC: a 12-panel lesson in dexterous humanoid hand design, from degrees of freedom, tendon routing and the capstan equation to tactile slip detection and the grip force that lifts an egg.",
  alternates: {
    canonical: "https://humanoidcomic.com/issue-2/",
    types: { "application/rss+xml": "https://humanoidcomic.com/feed.xml" },
  },
  openGraph: {
    type: "article",
    url: "https://humanoidcomic.com/issue-2/",
    siteName: "HUMANOID COMIC",
    title: "Issue #2: Hands Down — The 22-DoF Tendon Hand and the Egg",
    description:
      "Twenty-two joints. One egg. Zero margin for error. A 12-panel lesson in tendon-driven humanoid hand design, tactile sensing and grip force control.",
    images: [
      {
        url: "https://humanoidcomic.com/art/i2-panel-12-egg-lifted.jpg",
        width: 864,
        height: 1152,
        alt: "ORI lifts a brown egg between its tendon-driven fingers while the engineering crew cheers.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Issue #2: Hands Down — The 22-DoF Tendon Hand and the Egg",
    description:
      "Twenty-two joints. One egg. Zero margin for error. Tendon routing, tactile sensing and grip force control in 12 panels.",
    images: ["https://humanoidcomic.com/art/i2-panel-12-egg-lifted.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ComicIssue",
  issueNumber: "2",
  name: "Hands Down",
  url: "https://humanoidcomic.com/issue-2/",
  datePublished: "2026-12-29",
  image: "https://humanoidcomic.com/art/i2-panel-12-egg-lifted.jpg",
  isPartOf: { "@type": "ComicSeries", "@id": "https://humanoidcomic.com/#series", name: "HUMANOID COMIC" },
  publisher: { "@id": "https://humanoidcomic.com/#organization" },
  about: [
    "Dexterous humanoid hands",
    "Tendon-driven actuation",
    "Tactile sensing",
    "Grip force control",
  ],
};

export default function Issue2Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <IssueReaderClient />
    </>
  );
}
