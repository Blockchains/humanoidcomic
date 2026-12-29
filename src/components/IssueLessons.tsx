import Link from "next/link";
import { Picture, imageDimensions } from "./Picture";
import {
  ISSUES,
  TOPICS,
  getIssue,
  issuePath,
  lessonText,
  panelPath,
  panelScene,
  topicsForPanel,
  type Issue,
} from "@/data/curriculum";
import { GLOSSARY } from "@/data/glossary";

export function IssueLessons({ issueNumber }: { issueNumber: 1 | 2 | 3 }) {
  const issue = getIssue(issueNumber);
  const prev = ISSUES.find((i) => i.number === issueNumber - 1);
  const next = ISSUES.find((i) => i.number === issueNumber + 1);
  const topicSet = TOPICS.filter((t) => t.panels.some(([i]) => i === issueNumber));
  const glossary = GLOSSARY.filter((g) => g.taught.some(([i]) => i === issueNumber)).slice(0, 14);

  return (
    <section id="lessons" className="border-b-4 border-[#07090E] bg-[#0B0E14] py-12 sm:py-16" aria-labelledby="lessons-title">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="font-mono-spec text-xs uppercase text-[#94A3B8]">
          <Link href="/" className="inline-block py-1 hover:text-[#00E5FF]">Home</Link>
          <span aria-hidden="true"> / </span>
          <span>Issue #{issue.number}</span>
        </nav>
        <h1 id="lessons-title" className="mt-3 font-display text-4xl tracking-wider text-[#F5F1E8] sm:text-5xl">
          Issue #{issue.number}: {issue.title} — {issue.topic}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#F5F1E8]/85">{issue.subtitle}</p>

        <nav aria-label={`Issue #${issue.number} panels`} className="mt-6">
          <ol className="grid gap-2 sm:grid-cols-2">
            {issue.panels.map((p) => (
              <li key={p.id}>
                <a href={`#panel-${p.number}`} className="flex gap-2 rounded-sm border border-[#242D42] bg-[#121722] px-3 py-2 text-sm hover:border-[#00E5FF]">
                  <span className="font-display text-lg leading-tight text-[#FF6B1A]">{String(p.number).padStart(2, "0")}</span>
                  <span>{p.devNote.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-10 grid gap-10">
          {issue.panels.map((p) => {
            const [w, h] = imageDimensions(p.image) ?? [1280, 720];
            const topics = topicsForPanel(issue.number, p.number);
            return (
              <article key={p.id} id={`panel-${p.number}`} className="comic-border scroll-mt-6 rounded-sm bg-[#121722] p-4 sm:p-6" aria-labelledby={`panel-${p.number}-title`}>
                <p className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#C6FF3D]">
                  Panel {p.number} of {issue.panels.length} // {panelScene(p)}
                </p>
                <h2 id={`panel-${p.number}-title`} className="mt-1 font-display text-3xl tracking-wider text-[#F5F1E8]">
                  {p.devNote.title}
                </h2>
                <figure className="mt-4 overflow-hidden rounded-xs border-2 border-[#07090E] bg-[#07090E]">
                  <Picture
                    base={p.image}
                    alt={p.alt}
                    sizes="(max-width: 640px) 100vw, 640px"
                    className={`mx-auto block h-auto w-full ${h > w ? "max-w-[420px]" : ""}`}
                  />
                  <figcaption className="px-3 py-2 text-xs leading-relaxed text-[#94A3B8]">{p.alt}</figcaption>
                </figure>

                <h3 className="mt-5 font-mono-spec text-xs font-bold uppercase tracking-widest text-[#00E5FF]">Dialogue</h3>
                <ul className="mt-2 grid gap-1.5 text-sm leading-relaxed sm:text-base">
                  {p.balloons.map((b, i) => (
                    <li key={i}>
                      <strong className="text-[#FF6B1A]">{b.speaker}:</strong> {b.text}
                    </li>
                  ))}
                </ul>

                <h3 className="mt-5 font-mono-spec text-xs font-bold uppercase tracking-widest text-[#00E5FF]">Transcript</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F1E8]/90 sm:text-base">{p.transcript}</p>

                <h3 className="mt-5 font-mono-spec text-xs font-bold uppercase tracking-widest text-[#00E5FF]">Lesson</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F1E8]/90 sm:text-base">{lessonText(p)}</p>
                {p.lesson && p.lesson !== p.devNote.summary && (
                  <p className="mt-2 text-sm leading-relaxed text-[#F5F1E8]/80 sm:text-base">{p.devNote.summary}</p>
                )}
                <p className="mt-2 text-sm leading-relaxed text-[#F5F1E8]/80">
                  <strong className="text-[#C6FF3D]">Trade-off:</strong> {p.devNote.tradeoff}
                </p>
                <p className="mt-3 text-sm leading-relaxed">
                  <strong className="text-[#C6FF3D]">Source:</strong>{" "}
                  <a href={p.devNote.reading.url} rel="noopener" className="text-[#00E5FF] underline underline-offset-2">
                    {p.devNote.reading.label}
                  </a>
                </p>
                <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono-spec text-xs uppercase">
                  <Link href={panelPath(issue.number, p)} className="inline-block py-1 text-[#00E5FF] hover:underline">
                    Panel {p.number} lesson page →
                  </Link>
                  {topics.map((t) => (
                    <Link key={t.slug} href={`/learn/${t.slug}/`} className="inline-block py-1 text-[#C6FF3D] hover:underline">
                      {t.name}
                    </Link>
                  ))}
                </p>
              </article>
            );
          })}
        </div>

        {issue.recap && (
          <div className="mt-10">
            <h2 className="font-display text-3xl tracking-wider text-[#F5F1E8]">{issue.recap.title}</h2>
            <ol className="mt-4 grid gap-2 text-sm leading-relaxed sm:text-base">
              {issue.recap.items.map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="font-display text-xl text-[#FF6B1A]">{String(i + 1).padStart(2, "0")}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl tracking-wider text-[#F5F1E8]">Related topics</h2>
            <ul className="mt-3 grid gap-1.5 text-sm">
              {topicSet.map((t) => (
                <li key={t.slug}>
                  <Link href={`/learn/${t.slug}/`} className="inline-block py-1 text-[#00E5FF] hover:underline">{t.name}</Link>
                </li>
              ))}
              <li><Link href="/learn/" className="inline-block py-1 text-[#00E5FF] hover:underline">All humanoid R&amp;D topics</Link></li>
              <li><Link href="/references/" className="inline-block py-1 text-[#00E5FF] hover:underline">References from every issue</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl tracking-wider text-[#F5F1E8]">Glossary terms in this issue</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {glossary.map((g) => (
                <li key={g.slug}>
                  <Link href={`/glossary/#${g.slug}`} className="inline-block rounded-sm border border-[#242D42] bg-[#171D2B] px-2.5 py-1 font-mono-spec text-xs hover:border-[#00E5FF]">
                    {g.term}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <nav aria-label="Previous and next issue" className="mt-10 flex flex-wrap justify-between gap-3">
          {prev ? (
            <Link href={issuePath(prev.number)} className="inline-flex items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#00E5FF] px-4 py-2 font-display text-xl tracking-wider text-[#07090E] shadow-[3px_3px_0_#07090E]">
              ← Issue #{prev.number}: {prev.title}
            </Link>
          ) : <span />}
          {next ? (
            <Link href={issuePath(next.number)} className="inline-flex items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-4 py-2 font-display text-xl tracking-wider text-[#07090E] shadow-[3px_3px_0_#07090E]">
              Issue #{next.number}: {next.title} →
            </Link>
          ) : (
            <Link href="/#series" className="inline-flex items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-4 py-2 font-display text-xl tracking-wider text-[#07090E] shadow-[3px_3px_0_#07090E]">
              Next: Issue #4 — The Fleet →
            </Link>
          )}
        </nav>
      </div>
    </section>
  );
}

export function issueJsonLdNodes(issue: Issue): Record<string, unknown>[] {
  const url = `https://humanoidcomic.com${issuePath(issue.number)}`;
  return [
    {
      "@type": ["ComicIssue", "LearningResource"],
      "@id": `${url}#issue`,
      issueNumber: String(issue.number),
      name: `Issue #${issue.number}: ${issue.title}`,
      headline: `Issue #${issue.number}: ${issue.title} — ${issue.topic}`,
      url,
      description: issue.seoDescription,
      datePublished: issue.publishedAt,
      inLanguage: "en",
      image: `https://humanoidcomic.com${issue.ogImage}`,
      isPartOf: { "@type": "ComicSeries", "@id": "https://humanoidcomic.com/#series", name: "HUMANOID COMIC" },
      publisher: { "@id": "https://humanoidcomic.com/#organization" },
      learningResourceType: "Comic lesson",
      educationalLevel: "Advanced",
      teaches: issue.teaches,
      about: issue.teaches,
      hasPart: issue.panels.map((p) => ({
        "@type": "LearningResource",
        name: p.devNote.title,
        url: `https://humanoidcomic.com${panelPath(issue.number, p)}`,
        position: p.number,
      })),
      citation: [...new Map(issue.panels.map((p) => [p.devNote.reading.url, p.devNote.reading])).values()].map((r) => ({
        "@type": "CreativeWork",
        name: r.label,
        url: r.url,
      })),
    },
  ];
}
