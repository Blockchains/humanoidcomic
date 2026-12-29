import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, ContentShell, JsonLd } from "@/components/ContentShell";
import { ISSUES, SITE, allReferences, panelPath } from "@/data/curriculum";
import { breadcrumbLd, graphLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Humanoid Robotics References: Papers and Sources Behind Every Issue",
  description:
    "The published papers, technical specifications and standards cited in HUMANOID COMIC, covering humanoid actuators, locomotion, dexterous tendon hands, tactile sensing, vision-language-action models, whole-body control and motion retargeting.",
  path: "/references/",
  image: "/og/references.jpg",
  imageAlt: "References cited in HUMANOID COMIC issues.",
});

export default function ReferencesPage() {
  const refs = allReferences();
  const url = `${SITE}/references/`;
  const json = graphLd([
    {
      "@type": "CollectionPage",
      "@id": `${url}#references`,
      name: "HUMANOID COMIC References",
      url,
      description: metadata.description,
      inLanguage: "en",
      publisher: { "@id": `${SITE}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: refs.length,
        itemListElement: refs.map((r, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "CreativeWork", name: r.label, url: r.url },
        })),
      },
    },
    breadcrumbLd([{ name: "References", path: "/references/" }]),
  ]);
  return (
    <ContentShell>
      <JsonLd json={json} />
      <Breadcrumbs items={[{ name: "References" }]} />
      <h1 className="mt-3 font-display text-5xl tracking-wider text-[#F5F1E8] sm:text-6xl">References</h1>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#F5F1E8]/85">
        {refs.length} sources cited in the Dev Mode notes and lessons of Issues #1 to #3.
      </p>
      {ISSUES.map((issue) => {
        const issueRefs = refs.filter((r) => r.panels.some((p) => p.issue.number === issue.number));
        return (
          <section key={issue.number} className="mt-10" aria-labelledby={`refs-issue-${issue.number}`}>
            <h2 id={`refs-issue-${issue.number}`} className="font-display text-3xl tracking-wider text-[#F5F1E8]">
              Issue #{issue.number}: {issue.title}
            </h2>
            <ol className="mt-4 grid gap-3">
              {issueRefs.map((r) => (
                <li key={r.url} className="rounded-sm border border-[#242D42] bg-[#121722] p-4">
                  <a href={r.url} rel="noopener" className="inline-block py-1 font-bold text-[#00E5FF] underline underline-offset-2">{r.label}</a>
                  <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono-spec text-xs uppercase text-[#94A3B8]">
                    <span>Cited in:</span>
                    {r.panels.map(({ issue: i, panel }) => (
                      <Link key={`${i.number}-${panel.number}`} href={panelPath(i.number, panel)} className="inline-block py-1 text-[#C6FF3D] hover:underline">
                        Issue #{i.number} Panel {panel.number}
                      </Link>
                    ))}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </ContentShell>
  );
}
