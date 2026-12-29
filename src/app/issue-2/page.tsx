import type { Metadata } from "next";
import { IssueReaderClient } from "@/components/IssueReaderClient";
import { JsonLd } from "@/components/ContentShell";
import { getIssue } from "@/data/curriculum";
import { breadcrumbLd, graphLd, pageMetadata } from "@/lib/seo";
import { issueJsonLdNodes } from "@/components/IssueLessons";

const issue = getIssue(2);

export const metadata: Metadata = pageMetadata({
  title: issue.seoTitle,
  description: issue.seoDescription,
  path: "/issue-2/",
  image: issue.ogImage,
  imageAlt: issue.ogAlt,
  type: "article",
});

export default function Issue2Page() {
  const json = graphLd([
    ...issueJsonLdNodes(issue),
    breadcrumbLd([{ name: `Issue #${issue.number}: ${issue.title}`, path: "/issue-2/" }]),
  ]);
  return (
    <>
      <link
        rel="preload"
        as="image"
        type="image/avif"
        imageSrcSet="/art/i2-panel-01-morning-brief-640.avif 640w, /art/i2-panel-01-morning-brief.avif 864w"
        imageSizes="(max-width: 768px) 100vw, 1100px"
        fetchPriority="high"
      />
      <JsonLd json={json} />
      <IssueReaderClient issueNumber={2} />
    </>
  );
}
