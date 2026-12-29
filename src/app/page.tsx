import { HomeClient } from "@/components/HomeClient";
import { JsonLd } from "@/components/ContentShell";
import { ISSUES, SITE, TOPICS, issuePath } from "@/data/curriculum";
import { graphLd } from "@/lib/seo";

const json = graphLd([
  {
    "@type": "CollectionPage",
    "@id": `${SITE}/#webpage`,
    url: `${SITE}/`,
    name: "HUMANOID COMIC — Humanoid Robot Research & Development, Panel by Panel",
    isPartOf: { "@id": `${SITE}/#website` },
    about: { "@id": `${SITE}/#series` },
    inLanguage: "en",
    hasPart: [
      ...ISSUES.map((i) => ({ "@type": "ComicIssue", name: `Issue #${i.number}: ${i.title}`, url: `${SITE}${issuePath(i.number)}` })),
      ...TOPICS.map((t) => ({ "@type": "LearningResource", name: t.name, url: `${SITE}/learn/${t.slug}/` })),
    ],
  },
]);

export default function Page() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        type="image/avif"
        imageSrcSet="/art/p01-cover-issue1-640.avif 640w, /art/p01-cover-issue1.avif 1280w"
        imageSizes="100vw"
        fetchPriority="high"
      />
      <JsonLd json={json} />
      <HomeClient />
    </>
  );
}
