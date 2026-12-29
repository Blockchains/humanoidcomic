import React from "react";
import Link from "next/link";
import { Picture } from "@/components/Picture";
import { MathBlock } from "@/components/magazine/MathBlock";
import { EngineeringDiagram } from "@/components/magazine/Diagrams";
import {
  comicPanelHref,
  computeWordCount,
  getRelatedArticles,
  type ArticleBlock,
  type MagazineArticle,
} from "@/data/magazine";

function categoryBadgeClass(category: MagazineArticle["category"]): string {
  switch (category) {
    case "Locomotion & Hardware":
      return "border-[#00E5FF]/40 bg-[#00E5FF]/10 text-[#00E5FF]";
    case "Dexterous Manipulation":
      return "border-[#FF6B1A]/40 bg-[#FF6B1A]/10 text-[#FF6B1A]";
    case "Foundation Models & RL":
      return "border-[#C6FF3D]/40 bg-[#C6FF3D]/10 text-[#C6FF3D]";
    case "Safety & Systems":
      return "border-[#FF2E88]/40 bg-[#FF2E88]/10 text-[#FF2E88]";
  }
}

function renderBlock(block: ArticleBlock, idx: number) {
  switch (block.type) {
    case "paragraph":
      return (
        <p key={idx} className="my-4 text-[15.5px] sm:text-[17px] leading-[1.75] text-[#E2E8F0]">
          {block.text}
        </p>
      );

    case "bullets":
      return (
        <ul key={idx} className="my-4 space-y-2.5 pl-5 list-disc marker:text-[#00E5FF] text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#E2E8F0]">
          {block.items.map((item, i) => (
            <li key={i}>
              <strong className="text-[#F5F1E8]">{item.lead}:</strong> {item.text}
            </li>
          ))}
        </ul>
      );

    case "equation":
      return (
        <MathBlock
          key={idx}
          number={block.number}
          title={block.title}
          mathml={block.mathml}
          ariaLabel={block.ariaLabel}
          variables={block.variables}
        />
      );

    case "table":
      return (
        <div key={idx} className="my-7 rounded-xl border border-[#242D42] bg-[#0E131D] shadow-[3px_3px_0_#07090E] overflow-hidden">
          <div className="border-b border-[#242D42] bg-[#121722] px-4 py-2.5 text-xs font-mono uppercase tracking-wider text-[#00E5FF]">
            {block.caption}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#242D42] bg-[#171D2B] text-[#F5F1E8]">
                  {block.headers.map((h) => (
                    <th key={h} className="px-3.5 py-2.5 font-semibold whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E2638] text-[#CBD5E1]">
                {block.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-[#121722]/70">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-3.5 py-2.5 align-top leading-relaxed ${cIdx === 0 ? "font-semibold text-[#F5F1E8]" : ""}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case "worked-example":
      return (
        <aside
          key={idx}
          className="my-7 rounded-xl border-2 border-[#C6FF3D]/40 bg-[#10171D] p-4 sm:p-6 shadow-[4px_4px_0_#07090E]"
        >
          <div className="mb-2 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C6FF3D]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#C6FF3D]" />
            Worked Numerical Example
          </div>
          <h3 className="text-base sm:text-lg font-bold text-[#F5F1E8]">{block.title}</h3>
          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#CBD5E1]">{block.setup}</p>
          <ol className="mt-3 space-y-2 border-l-2 border-[#C6FF3D]/40 pl-4 text-xs sm:text-sm font-mono leading-relaxed text-[#E2E8F0]">
            {block.steps.map((step, sIdx) => (
              <li key={sIdx}>{step}</li>
            ))}
          </ol>
          <div className="mt-4 rounded-lg border border-[#C6FF3D]/30 bg-[#0B0E14] px-3.5 py-2.5 text-sm text-[#F5F1E8]">
            <span className="font-mono text-xs uppercase tracking-wider text-[#C6FF3D] mr-2">Takeaway:</span>
            {block.result}
          </div>
        </aside>
      );

    case "figure":
      return (
        <figure
          key={idx}
          className="my-7 overflow-hidden rounded-xl border-2 border-[#242D42] bg-[#121722] shadow-[4px_4px_0_#07090E]"
        >
          <div className="relative bg-[#07090E]">
            <Picture
              base={block.image}
              alt={block.alt}
              width={1200}
              height={900}
              sizes="(max-width: 768px) 100vw, 760px"
              className="w-full h-auto max-h-[540px] object-contain mx-auto"
            />
          </div>
          <figcaption className="border-t border-[#242D42] p-3.5 sm:p-4 text-xs sm:text-sm leading-relaxed text-[#CBD5E1]">
            <p>{block.caption}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="text-[#94A3B8]">Read it in the comic:</span>
              <Link
                href={comicPanelHref(block.panelRef.issue, block.panelRef.panelSlug)}
                className="text-[#00E5FF] underline decoration-[#00E5FF]/40 underline-offset-4 hover:text-[#F5F1E8]"
              >
                {block.panelRef.label} →
              </Link>
            </div>
          </figcaption>
        </figure>
      );

    case "diagram":
      return (
        <figure
          key={idx}
          className="my-7 overflow-hidden rounded-xl border border-[#242D42] bg-[#0E131D] p-3 sm:p-4 shadow-[4px_4px_0_#07090E]"
        >
          <EngineeringDiagram id={block.diagramId} />
          <figcaption className="mt-3 border-t border-[#1E2638] pt-2.5 text-xs sm:text-sm leading-relaxed text-[#94A3B8]">
            <span className="font-mono text-[#00E5FF] uppercase tracking-wider mr-2">Diagram:</span>
            {block.caption}
          </figcaption>
        </figure>
      );

    case "callout": {
      const palette =
        block.tone === "failure"
          ? "border-[#FF6B1A]/50 bg-[#1B1314] text-[#FF6B1A]"
          : block.tone === "guidance"
          ? "border-[#00E5FF]/40 bg-[#0E1720] text-[#00E5FF]"
          : "border-[#C6FF3D]/40 bg-[#131914] text-[#C6FF3D]";
      const label =
        block.tone === "failure"
          ? "Failure Modes & Diagnostics"
          : block.tone === "guidance"
          ? "Practical Engineering Guidance"
          : "Research Insight";
      return (
        <aside key={idx} className={`my-7 rounded-xl border-2 p-4 sm:p-5 shadow-[3px_3px_0_#07090E] ${palette}`}>
          <div className="text-xs font-mono uppercase tracking-widest mb-1">{label}</div>
          <h3 className="text-base sm:text-lg font-bold text-[#F5F1E8]">{block.title}</h3>
          <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#E2E8F0]">{block.body}</p>
          {block.points && block.points.length > 0 && (
            <ul className="mt-3 space-y-2 pl-5 list-disc text-sm leading-relaxed text-[#CBD5E1]">
              {block.points.map((pt, pIdx) => (
                <li key={pIdx}>{pt}</li>
              ))}
            </ul>
          )}
        </aside>
      );
    }
  }
}

export function ArticleRenderer({ article }: { article: MagazineArticle }) {
  const wordCount = computeWordCount(article);
  const related = getRelatedArticles(article);

  return (
    <article className="pb-8">
      {/* Masthead / Article Header */}
      <header className="border-b border-[#242D42] pb-8 pt-2">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider">
          <span className="rounded border border-[#242D42] bg-[#121722] px-2.5 py-1 text-[#F5F1E8]">
            Article {article.number} / 13
          </span>
          <span className={`rounded border px-2.5 py-1 ${categoryBadgeClass(article.category)}`}>
            {article.category}
          </span>
          <span className="text-[#94A3B8]">• {article.readingTimeMin} min read</span>
          <span className="text-[#94A3B8]">• {wordCount.toLocaleString()} words</span>
          <span className="text-[#94A3B8]">• Published {article.publishedAt}</span>
        </div>

        <h1 className="mt-4 font-display text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.12] text-[#F5F1E8]">
          {article.title}
        </h1>
        <p className="mt-4 max-w-3xl text-base sm:text-xl leading-relaxed text-[#CBD5E1]">
          {article.deck}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#242D42] bg-[#121722] px-2.5 py-0.5 text-[11px] font-mono text-[#94A3B8]"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      {/* Hero Comic Art Figure */}
      <figure className="mt-8 overflow-hidden rounded-2xl border-2 border-[#242D42] bg-[#121722] shadow-[6px_6px_0_#07090E]">
        <div className="bg-[#07090E]">
          <Picture
            base={article.heroImage}
            alt={article.heroAlt}
            width={1200}
            height={900}
            priority
            sizes="(max-width: 768px) 100vw, 1100px"
            className="w-full h-auto max-h-[560px] object-contain mx-auto"
          />
        </div>
        <figcaption className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-[#242D42] px-4 py-3.5 text-xs sm:text-sm text-[#CBD5E1]">
          <span>{article.heroCaption}</span>
          <Link
            href={comicPanelHref(article.heroPanelRef.issue, article.heroPanelRef.panelSlug)}
            className="shrink-0 font-mono text-xs text-[#00E5FF] underline decoration-[#00E5FF]/40 underline-offset-4 hover:text-[#F5F1E8]"
          >
            Read it in the comic: {article.heroPanelRef.label} →
          </Link>
        </figcaption>
      </figure>

      {/* Main 2-column Editorial Layout */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-10 items-start">
        <div className="min-w-0">
          {/* Key Takeaways Box */}
          <section
            aria-label="Key Takeaways"
            className="mb-9 rounded-xl border-2 border-[#00E5FF]/50 bg-[#0D1722] p-5 sm:p-6 shadow-[4px_4px_0_#07090E]"
          >
            <div className="text-xs font-mono uppercase tracking-widest text-[#00E5FF] mb-2">
              Key Engineering Takeaways
            </div>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#00E5FF] text-sm sm:text-[15.5px] leading-relaxed text-[#F5F1E8]">
              {article.keyTakeaways.map((kt, i) => (
                <li key={i}>{kt}</li>
              ))}
            </ul>
          </section>

          {/* Article Sections */}
          {article.sections.map((section) => (
            <section key={section.id} id={section.id} className="mb-10 scroll-mt-24">
              <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#F5F1E8] border-b border-[#242D42] pb-2 mb-4">
                {section.heading}
              </h2>
              {section.blocks.map((block, bIdx) => renderBlock(block, bIdx))}
            </section>
          ))}

          {/* Open Problems */}
          <section id="open-problems" className="mb-9 rounded-xl border border-[#242D42] bg-[#121722] p-5 sm:p-6 scroll-mt-24">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#FF6B1A] mb-3">
              Open Research Problems
            </h2>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FF6B1A] text-sm sm:text-[15.5px] leading-relaxed text-[#E2E8F0]">
              {article.openProblems.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </section>

          {/* What to Build Next */}
          <section id="what-to-build-next" className="mb-10 rounded-xl border-2 border-[#C6FF3D]/40 bg-[#101815] p-5 sm:p-6 scroll-mt-24">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#C6FF3D] mb-3">
              What to Build Next (Actionable Insights for Engineering Teams)
            </h2>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#C6FF3D] text-sm sm:text-[15.5px] leading-relaxed text-[#F5F1E8]">
              {article.whatToBuildNext.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </section>

          {/* References */}
          <section id="references" className="border-t border-[#242D42] pt-8 scroll-mt-24">
            <h2 className="font-display text-xl font-bold text-[#F5F1E8] mb-4">
              Verified References ({article.references.length})
            </h2>
            <ol className="space-y-3 text-xs sm:text-sm leading-relaxed text-[#CBD5E1]">
              {article.references.map((ref, idx) => (
                <li key={ref.id} className="rounded-lg border border-[#1E2638] bg-[#0E131D] p-3">
                  <span className="font-mono text-[#00E5FF] mr-2">[{idx + 1}]</span>
                  <span className="text-[#94A3B8]">{ref.authors} ({ref.year}). </span>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#F5F1E8] underline decoration-[#00E5FF]/40 underline-offset-4 hover:text-[#00E5FF] break-words"
                  >
                    {ref.title}
                  </a>
                  <span className="text-[#94A3B8]"> — {ref.venue}.</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Desktop Sticky Sidebar / Mobile Bottom Rail */}
        <aside className="space-y-6 lg:sticky lg:top-24">
          <div className="rounded-xl border border-[#242D42] bg-[#121722] p-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#00E5FF] mb-3">
              In This Article
            </div>
            <nav aria-label="Table of contents" className="space-y-2 text-xs sm:text-sm">
              {article.sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="block text-[#CBD5E1] hover:text-[#00E5FF] transition-colors"
                >
                  {s.heading}
                </a>
              ))}
              <a href="#open-problems" className="block text-[#CBD5E1] hover:text-[#FF6B1A]">
                Open Research Problems
              </a>
              <a href="#what-to-build-next" className="block text-[#CBD5E1] hover:text-[#C6FF3D]">
                What to Build Next
              </a>
              <a href="#references" className="block text-[#CBD5E1] hover:text-[#00E5FF]">
                Verified References ({article.references.length})
              </a>
            </nav>
          </div>

          <div className="rounded-xl border border-[#242D42] bg-[#121722] p-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#FF6B1A] mb-3">
              Read It in the Comic
            </div>
            <ul className="space-y-2 text-xs sm:text-sm">
              {article.comicRefs.map((ref) => (
                <li key={`${ref.issue}-${ref.panel}`}>
                  <Link
                    href={comicPanelHref(ref.issue, ref.panelSlug)}
                    className="text-[#E2E8F0] hover:text-[#00E5FF] underline decoration-[#242D42] underline-offset-4"
                  >
                    {ref.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#242D42] bg-[#121722] p-4">
            <div className="text-xs font-mono uppercase tracking-wider text-[#C6FF3D] mb-3">
              Ecosystem Cross-Links
            </div>
            <ul className="space-y-2 text-xs sm:text-sm">
              {article.learnHubSlug && (
                <li>
                  <Link href={`/learn/${article.learnHubSlug}/`} className="text-[#00E5FF] hover:underline">
                    {article.learnHubTitle ?? "Topic Hub"} →
                  </Link>
                </li>
              )}
              <li>
                <Link href="/glossary/" className="text-[#CBD5E1] hover:text-[#00E5FF]">
                  Humanoid Engineering Glossary →
                </Link>
              </li>
              <li>
                <Link href="/references/" className="text-[#CBD5E1] hover:text-[#00E5FF]">
                  Full Papers &amp; References Index →
                </Link>
              </li>
              <li>
                <Link href="/magazine/" className="text-[#CBD5E1] hover:text-[#00E5FF]">
                  All 13 Magazine Articles →
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="mt-14 border-t border-[#242D42] pt-10">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F5F1E8] mb-5">
            Related Engineering Deep Dives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/magazine/${rel.slug}/`}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#242D42] bg-[#121722] transition-transform hover:-translate-y-0.5 hover:border-[#00E5FF]/60"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#07090E]">
                  <Picture
                    base={rel.heroImage}
                    alt={rel.heroAlt}
                    width={640}
                    height={400}
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#00E5FF]">
                    Article {rel.number} • {rel.readingTimeMin} min
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#F5F1E8] group-hover:text-[#00E5FF] leading-snug">
                    {rel.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs text-[#94A3B8] line-clamp-3 leading-relaxed">
                    {rel.deck}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
