import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, ContentShell, JsonLd } from "@/components/ContentShell";
import { Picture, imageDimensions } from "@/components/Picture";
import {
  SITE,
  getIssue,
  issuePath,
  lessonText,
  panelPath,
  panelScene,
  panelSlug,
  topicsForPanel,
} from "@/data/curriculum";
import { GLOSSARY } from "@/data/glossary";
import { breadcrumbLd, graphLd, imageLd, pageMetadata } from "@/lib/seo";

const ISSUE = 2;

export const dynamicParams = false;

export function generateStaticParams() {
  return getIssue(ISSUE).panels.map((p) => ({ panel: panelSlug(p) }));
}

function find(slug: string) {
  const issue = getIssue(ISSUE);
  const index = issue.panels.findIndex((p) => panelSlug(p) === slug);
  return { issue, index, panel: issue.panels[index] };
}

export async function generateMetadata({ params }: { params: Promise<{ panel: string }> }): Promise<Metadata> {
  const { panel: slug } = await params;
  const { issue, panel } = find(slug);
  if (!panel) return {};
  const text = lessonText(panel);
  const description = text.length > 155 ? text.slice(0, 152).replace(/\s+\S*$/, "") + "…" : text;
  return pageMetadata({
    title: `${panel.devNote.title} — Issue #${issue.number} Panel ${panel.number}`,
    description,
    path: panelPath(issue.number, panel),
    image: issue.ogImage,
    imageAlt: issue.ogAlt,
    type: "article",
  });
}

export default async function PanelPage({ params }: { params: Promise<{ panel: string }> }) {
  const { panel: slug } = await params;
  const { issue, index, panel } = find(slug);
  if (!panel) notFound();
  const prev = issue.panels[index - 1];
  const next = issue.panels[index + 1];
  const topics = topicsForPanel(issue.number, panel.number);
  const terms = GLOSSARY.filter((g) => g.taught.some(([i, p]) => i === issue.number && p === panel.number));
  const [w, h] = imageDimensions(panel.image) ?? [1280, 720];
  const url = `${SITE}${panelPath(issue.number, panel)}`;

  const json = graphLd([
    {
      "@type": ["LearningResource", "TechArticle"],
      "@id": `${url}#lesson`,
      headline: panel.devNote.title,
      name: panel.devNote.title,
      url,
      description: lessonText(panel),
      inLanguage: "en",
      learningResourceType: "Lesson",
      educationalLevel: "Advanced",
      teaches: panel.devNote.title,
      isPartOf: {
        "@type": "ComicIssue",
        "@id": `${SITE}${issuePath(issue.number)}#issue`,
        name: `Issue #${issue.number}: ${issue.title}`,
        url: `${SITE}${issuePath(issue.number)}`,
      },
      publisher: { "@id": `${SITE}/#organization` },
      image: imageLd(`${panel.image}.jpg`, panel.alt, w, h),
      citation: { "@type": "CreativeWork", name: panel.devNote.reading.label, url: panel.devNote.reading.url },
      position: panel.number,
    },
    breadcrumbLd([
      { name: `Issue #${issue.number}: ${issue.title}`, path: issuePath(issue.number) },
      { name: `Panel ${panel.number}: ${panel.devNote.title}`, path: panelPath(issue.number, panel) },
    ]),
  ]);

  return (
    <ContentShell>
      <JsonLd json={json} />
      <Breadcrumbs
        items={[
          { name: `Issue #${issue.number}: ${issue.title}`, path: issuePath(issue.number) },
          { name: `Panel ${panel.number}` },
        ]}
      />
      <article className="mt-4">
        <p className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#C6FF3D]">
          Issue #{issue.number}: {issue.title} // Panel {panel.number} of {issue.panels.length} // {panelScene(panel)}
        </p>
        <h1 className="mt-2 font-display text-4xl tracking-wider text-[#F5F1E8] sm:text-6xl">{panel.devNote.title}</h1>

        <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,420px)_1fr]">
          <figure className="comic-border overflow-hidden rounded-sm bg-[#07090E]">
            <Picture base={panel.image} alt={panel.alt} sizes="(max-width: 768px) 100vw, 420px" priority className="block h-auto w-full" />
            <figcaption className="px-3 py-2 text-xs leading-relaxed text-[#94A3B8]">{panel.alt}</figcaption>
          </figure>
          <div>
            <h2 className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#00E5FF]">Dialogue</h2>
            <ul className="mt-2 grid gap-1.5 leading-relaxed">
              {panel.balloons.map((b, i) => (
                <li key={i}>
                  <strong className="text-[#FF6B1A]">{b.speaker}:</strong> {b.text}
                </li>
              ))}
            </ul>
            <h2 className="mt-5 font-mono-spec text-xs font-bold uppercase tracking-widest text-[#00E5FF]">Transcript</h2>
            <p className="mt-2 leading-relaxed text-[#F5F1E8]/90">{panel.transcript}</p>
            <p className="mt-5 font-mono-spec text-xs uppercase">
              <Link href={`${issuePath(issue.number)}#panel-${panel.number}`} className="inline-block py-1 text-[#00E5FF] hover:underline">
                Read this panel in the Issue #{issue.number} reader →
              </Link>
            </p>
          </div>
        </div>

        <section className="comic-border mt-8 rounded-sm bg-[#121722] p-5 sm:p-6" aria-labelledby="lesson-heading">
          <h2 id="lesson-heading" className="font-display text-3xl tracking-wider text-[#F5F1E8]">Lesson</h2>
          <p className="mt-3 leading-relaxed text-[#F5F1E8]/90">{lessonText(panel)}</p>
          {panel.lesson && panel.lesson !== panel.devNote.summary && (
            <p className="mt-3 leading-relaxed text-[#F5F1E8]/80">{panel.devNote.summary}</p>
          )}
          <p className="mt-3 leading-relaxed text-[#F5F1E8]/80">
            <strong className="text-[#C6FF3D]">Trade-off:</strong> {panel.devNote.tradeoff}
          </p>
          <p className="mt-3 leading-relaxed">
            <strong className="text-[#C6FF3D]">Source:</strong>{" "}
            <a href={panel.devNote.reading.url} rel="noopener" className="text-[#00E5FF] underline underline-offset-2">
              {panel.devNote.reading.label}
            </a>
          </p>
        </section>

        {(terms.length > 0 || topics.length > 0) && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {terms.length > 0 && (
              <div>
                <h2 className="font-display text-2xl tracking-wider text-[#F5F1E8]">Key terms</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {terms.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/glossary/#${g.slug}`} className="inline-block rounded-sm border border-[#242D42] bg-[#171D2B] px-2.5 py-1 font-mono-spec text-xs hover:border-[#00E5FF]">
                        {g.term}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {topics.length > 0 && (
              <div>
                <h2 className="font-display text-2xl tracking-wider text-[#F5F1E8]">Topics</h2>
                <ul className="mt-3 grid gap-1.5 text-sm">
                  {topics.map((t) => (
                    <li key={t.slug}>
                      <Link href={`/learn/${t.slug}/`} className="inline-block py-1 text-[#00E5FF] hover:underline">{t.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <nav aria-label="Previous and next panel" className="mt-10 flex flex-wrap justify-between gap-3">
          {prev ? (
            <Link href={panelPath(issue.number, prev)} className="inline-flex items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#00E5FF] px-4 py-2 font-display text-xl tracking-wider text-[#07090E] shadow-[3px_3px_0_#07090E]">
              ← Panel {prev.number}: {prev.devNote.title}
            </Link>
          ) : (
            <Link href={issuePath(issue.number)} className="inline-flex items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#00E5FF] px-4 py-2 font-display text-xl tracking-wider text-[#07090E] shadow-[3px_3px_0_#07090E]">
              ← Issue #{issue.number}: {issue.title}
            </Link>
          )}
          {next ? (
            <Link href={panelPath(issue.number, next)} className="inline-flex items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-4 py-2 font-display text-xl tracking-wider text-[#07090E] shadow-[3px_3px_0_#07090E]">
              Panel {next.number}: {next.devNote.title} →
            </Link>
          ) : issue.number < 3 ? (
            <Link href={issuePath(issue.number + 1)} className="inline-flex items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-4 py-2 font-display text-xl tracking-wider text-[#07090E] shadow-[3px_3px_0_#07090E]">
              Next: Issue #{issue.number + 1} →
            </Link>
          ) : (
            <Link href="/learn/" className="inline-flex items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-4 py-2 font-display text-xl tracking-wider text-[#07090E] shadow-[3px_3px_0_#07090E]">
              All topics →
            </Link>
          )}
        </nav>
      </article>
    </ContentShell>
  );
}
