import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, ContentShell, JsonLd } from "@/components/ContentShell";
import { Picture } from "@/components/Picture";
import {
  SITE,
  TOPICS,
  getTopic,
  issuePath,
  lessonText,
  panelPath,
  referencesFor,
  topicPanels,
} from "@/data/curriculum";
import { GLOSSARY } from "@/data/glossary";
import { breadcrumbLd, graphLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return TOPICS.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
  const { topic } = await params;
  const t = getTopic(topic);
  if (!t) return {};
  return pageMetadata({
    title: t.seoTitle,
    description: t.description,
    path: `/learn/${t.slug}/`,
    image: t.ogImage,
    imageAlt: t.ogAlt,
    type: "article",
  });
}

export default async function TopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const t = getTopic(topic);
  if (!t) notFound();
  const panels = topicPanels(t);
  const refs = referencesFor(panels);
  const terms = GLOSSARY.filter((g) => g.taught.some(([i, p]) => t.panels.some(([ti, tp]) => ti === i && tp === p)));
  const url = `${SITE}/learn/${t.slug}/`;
  const others = TOPICS.filter((o) => o.slug !== t.slug);

  const json = graphLd([
    {
      "@type": ["LearningResource", "CollectionPage"],
      "@id": `${url}#topic`,
      name: t.name,
      headline: t.seoTitle,
      url,
      description: t.description,
      inLanguage: "en",
      learningResourceType: "Topic guide",
      educationalLevel: "Advanced",
      teaches: panels.map(({ panel }) => panel.devNote.title),
      isAccessibleForFree: true,
      publisher: { "@id": `${SITE}/#organization` },
      image: `${SITE}${t.ogImage}`,
      hasPart: panels.map(({ issue, panel }) => ({
        "@type": "LearningResource",
        name: panel.devNote.title,
        url: `${SITE}${panelPath(issue.number, panel)}`,
      })),
      citation: refs.map((r) => ({ "@type": "CreativeWork", name: r.label, url: r.url })),
    },
    breadcrumbLd([
      { name: "Learn", path: "/learn/" },
      { name: t.name, path: `/learn/${t.slug}/` },
    ]),
  ]);

  return (
    <ContentShell>
      <JsonLd json={json} />
      <Breadcrumbs items={[{ name: "Learn", path: "/learn/" }, { name: t.name }]} />
      <h1 className="mt-3 font-display text-5xl tracking-wider text-[#F5F1E8] sm:text-6xl">{t.name}</h1>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#F5F1E8]/85">{t.description}</p>

      <nav aria-label="Lessons in this topic" className="mt-6">
        <ol className="grid gap-2 sm:grid-cols-2">
          {panels.map(({ issue, panel }) => (
            <li key={`${issue.number}-${panel.number}`}>
              <a href={`#i${issue.number}p${panel.number}`} className="flex gap-2 rounded-sm border border-[#242D42] bg-[#121722] px-3 py-2 text-sm hover:border-[#00E5FF]">
                <span className="font-mono-spec text-xs font-bold text-[#FF6B1A]">#{issue.number}.{panel.number}</span>
                <span>{panel.devNote.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-10 grid gap-8">
        {panels.map(({ issue, panel }) => {
          return (
            <article key={`${issue.number}-${panel.number}`} id={`i${issue.number}p${panel.number}`} className="comic-border scroll-mt-6 rounded-sm bg-[#121722] p-4 sm:p-6">
              <div className="grid gap-5 md:grid-cols-[minmax(0,280px)_1fr]">
                <figure className="overflow-hidden rounded-xs border-2 border-[#07090E] bg-[#07090E]">
                  <Picture base={panel.image} alt={panel.alt} sizes="(max-width: 768px) 100vw, 280px" className="block h-auto w-full" />
                </figure>
                <div>
                  <p className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#C6FF3D]">
                    Issue #{issue.number}: {issue.title} // Panel {panel.number}
                  </p>
                  <h2 className="mt-1 font-display text-3xl tracking-wider text-[#F5F1E8]">{panel.devNote.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#F5F1E8]/90 sm:text-base">{lessonText(panel)}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F5F1E8]/80">
                    <strong className="text-[#C6FF3D]">Trade-off:</strong> {panel.devNote.tradeoff}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed">
                    <strong className="text-[#C6FF3D]">Source:</strong>{" "}
                    <a href={panel.devNote.reading.url} rel="noopener" className="text-[#00E5FF] underline underline-offset-2">{panel.devNote.reading.label}</a>
                  </p>
                  <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono-spec text-xs uppercase">
                    <Link href={panelPath(issue.number, panel)} className="inline-block py-1 text-[#00E5FF] hover:underline">Full lesson →</Link>
                    <Link href={`${issuePath(issue.number)}#panel-${panel.number}`} className="inline-block py-1 text-[#00E5FF] hover:underline">Read the panel →</Link>
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {terms.length > 0 && (
        <section className="mt-12" aria-labelledby="topic-terms">
          <h2 id="topic-terms" className="font-display text-3xl tracking-wider text-[#F5F1E8]">Key terms</h2>
          <dl className="mt-4 grid gap-3">
            {terms.map((g) => (
              <div key={g.slug} className="rounded-sm border border-[#242D42] bg-[#121722] p-4">
                <dt className="font-bold text-[#00E5FF]">
                  <Link href={`/glossary/#${g.slug}`} className="hover:underline">{g.term}</Link>
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[#F5F1E8]/85">{g.definition}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="mt-12" aria-labelledby="topic-refs">
        <h2 id="topic-refs" className="font-display text-3xl tracking-wider text-[#F5F1E8]">References</h2>
        <ol className="mt-4 grid list-decimal gap-2 pl-5 text-sm leading-relaxed">
          {refs.map((r) => (
            <li key={r.url}>
              <a href={r.url} rel="noopener" className="text-[#00E5FF] underline underline-offset-2">{r.label}</a>
            </li>
          ))}
        </ol>
        <p className="mt-3 font-mono-spec text-xs uppercase">
          <Link href="/references/" className="inline-block py-1 text-[#00E5FF] hover:underline">All references →</Link>
        </p>
      </section>

      <section className="mt-12" aria-labelledby="other-topics">
        <h2 id="other-topics" className="font-display text-3xl tracking-wider text-[#F5F1E8]">More topics</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/learn/${o.slug}/`} className="inline-block rounded-sm border border-[#242D42] bg-[#171D2B] px-3 py-1.5 font-mono-spec text-xs hover:border-[#00E5FF]">{o.name}</Link>
            </li>
          ))}
        </ul>
      </section>
    </ContentShell>
  );
}
