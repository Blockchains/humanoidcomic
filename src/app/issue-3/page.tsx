import type { Metadata } from "next";
import { IssueReaderClient } from "@/components/IssueReaderClient";
import { JsonLd } from "@/components/ContentShell";
import { getIssue } from "@/data/curriculum";
import { breadcrumbLd, graphLd, pageMetadata } from "@/lib/seo";
import { issueJsonLdNodes } from "@/components/IssueLessons";

const issue = getIssue(3);

export const metadata: Metadata = pageMetadata({
  title: issue.seoTitle,
  description: issue.seoDescription,
  path: "/issue-3/",
  image: issue.ogImage,
  imageAlt: issue.ogAlt,
  type: "article",
});

export default function Issue3Page() {
  const json = graphLd([
    ...issueJsonLdNodes(issue),
    breadcrumbLd([{ name: `Issue #${issue.number}: ${issue.title}`, path: "/issue-3/" }]),
  ]);
  return (
    <>
      <link
        rel="preload"
        as="image"
        type="image/avif"
        imageSrcSet="/art/i3-panel-01-new-brief-640.avif 640w, /art/i3-panel-01-new-brief.avif 864w"
        imageSizes="(max-width: 768px) 100vw, 1100px"
        fetchPriority="high"
      />
      <JsonLd json={json} />
      <IssueReaderClient issueNumber={3} />
    </>
  );
}
