import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, ContentShell, JsonLd } from "@/components/ContentShell";
import { Picture } from "@/components/Picture";
import {
  MAGAZINE_ARTICLES,
  MAGAZINE_CATEGORIES,
  computeWordCount,
} from "@/data/magazine";
import { breadcrumbLd, graphLd, imageLd, pageMetadata } from "@/lib/seo";

const SITE = "https://humanoidcomic.com";

export const metadata: Metadata = pageMetadata({
  title: "HUMANOID COMIC MAGAZINE — Research-Level Humanoid Robotics Engineering",
  description:
    "Thirteen research-level engineering articles for lead humanoid robotics developers: bipedal balance, QDD actuators, sim-to-real, 22-DoF tendon hands, tactile slip reflexes, VLAs, dual-system latency, flow matching, whole-body RL, motion retargeting, and functional safety.",
  path: "/magazine/",
  image: "/og/magazine.jpg",
  imageAlt: "HUMANOID COMIC MAGAZINE — Research-Level Engineering Deep Dives for the Humanoid Ecosystem.",
});

export default function MagazineIndexPage() {
  const cover = MAGAZINE_ARTICLES.find((a) => a.slug === "dual-system-architectures-and-latency") ?? MAGAZINE_ARTICLES[0];
  const totalWords = MAGAZINE_ARTICLES.reduce((acc, a) => acc + computeWordCount(a), 0);
  const url = `${SITE}/magazine/`;

  const json = graphLd([
    {
      "@type": ["CollectionPage", "Periodical"],
      "@id": `${url}#magazine`,
      name: "HUMANOID COMIC MAGAZINE",
      url,
      description: metadata.description,
      inLanguage: "en",
      publisher: { "@id": `${SITE}/#organization` },
      image: imageLd("/og/magazine.jpg", "HUMANOID COMIC MAGAZINE cover", 1200, 630),
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: MAGAZINE_ARTICLES.length,
        itemListElement: MAGAZINE_ARTICLES.map((a, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE}/magazine/${a.slug}/`,
          name: a.title,
        })),
      },
    },
    breadcrumbLd([{ name: "Magazine", path: "/magazine/" }]),
  ]);

  return (
    <ContentShell>
      <JsonLd json={json} />
      <div className="pb-8">
        <Breadcrumbs items={[{ name: "Magazine" }]} />

        {/* Editorial Masthead */}
        <header className="mt-2 border-y-2 border-[#F5F1E8]/20 py-6 sm:py-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-[#94A3B8]">
            <span>VOLUME 01 • DECEMBER 2026</span>
            <span className="text-[#00E5FF]">{MAGAZINE_ARTICLES.length} DEEP ARTICLES • {(totalWords / 1000).toFixed(1)}k WORDS</span>
            <span>FOR LEAD HUMANOID ENGINEERS</span>
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#F5F1E8] uppercase leading-[1.02]">
            HUMANOID COMIC{" "}
            <span className="text-[#00E5FF]">MAGAZINE</span>
          </h1>
          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-[#CBD5E1]">
            Research-grade engineering monographs built on every topic across Issues #1–#3—combining comic panel art with governing equations, worked numerical examples, trade-off tables, failure diagnostics, and verified literature.
          </p>

          {/* Category Jump Bar */}
          <nav aria-label="Magazine sections" className="mt-6 flex flex-wrap gap-2">
            {MAGAZINE_CATEGORIES.map((cat) => {
              const count = MAGAZINE_ARTICLES.filter((a) => a.category === cat.label).length;
              return (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="rounded-lg border border-[#242D42] bg-[#121722] px-3 py-1.5 text-xs font-mono text-[#F5F1E8] hover:border-[#00E5FF] hover:text-[#00E5FF] transition-colors"
                >
                  {cat.label} <span className="text-[#94A3B8]">({count})</span>
                </a>
              );
            })}
          </nav>
        </header>

        {/* Cover Feature Story */}
        <section aria-label="Cover Feature" className="mt-8">
          <Link
            href={`/magazine/${cover.slug}/`}
            className="group grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl border-2 border-[#00E5FF]/50 bg-[#121722] shadow-[6px_6px_0_#07090E] transition-transform hover:-translate-y-0.5"
          >
            <div className="lg:col-span-7 bg-[#07090E] overflow-hidden">
              <Picture
                base={cover.heroImage}
                alt={cover.heroAlt}
                width={1200}
                height={900}
                priority
                sizes="(max-width: 1024px) 100vw, 650px"
                className="h-full w-full max-h-[460px] object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-widest">
                  <span className="rounded bg-[#FF6B1A] px-2 py-0.5 font-bold text-[#07090E]">
                    Cover Feature
                  </span>
                  <span className="text-[#00E5FF]">Article {cover.number}</span>
                  <span className="text-[#94A3B8]">• {cover.readingTimeMin} min read</span>
                </div>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold leading-tight text-[#F5F1E8] group-hover:text-[#00E5FF] transition-colors">
                  {cover.title}
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#CBD5E1]">
                  {cover.deck}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cover.tags.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#242D42] bg-[#0B0E14] px-2.5 py-0.5 text-[11px] font-mono text-[#94A3B8]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-[#00E5FF]">
                Read Cover Feature →
              </div>
            </div>
          </Link>
        </section>

        {/* Categorized Magazine Sections */}
        {MAGAZINE_CATEGORIES.map((cat) => {
          const items = MAGAZINE_ARTICLES.filter((a) => a.category === cat.label);
          return (
            <section key={cat.id} id={cat.id} className="mt-14 scroll-mt-24">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#242D42] pb-2.5 mb-6">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F5F1E8] flex items-center gap-2.5">
                  <span
                    className="inline-block h-3 w-3 rounded-sm shrink-0"
                    style={{ backgroundColor: cat.accent }}
                  />
                  {cat.label}
                </h2>
                <span className="text-xs font-mono text-[#94A3B8] shrink-0">
                  {items.length} {items.length === 1 ? "article" : "articles"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/magazine/${article.slug}/`}
                    className="group flex flex-col overflow-hidden rounded-xl border-2 border-[#242D42] bg-[#121722] shadow-[4px_4px_0_#07090E] transition-transform hover:-translate-y-0.5 hover:border-[#00E5FF]/60"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#07090E]">
                      <Picture
                        base={article.heroImage}
                        alt={article.heroAlt}
                        width={640}
                        height={400}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 360px"
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute left-3 top-3 rounded border border-[#242D42] bg-[#0B0E14]/90 px-2 py-0.5 font-mono text-[11px] font-bold text-[#00E5FF]">
                        NO. {article.number}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      <div className="flex items-center gap-2 text-[11px] font-mono text-[#94A3B8]">
                        <span>{article.readingTimeMin} min read</span>
                        <span>•</span>
                        <span>{article.references.length} refs</span>
                        <span>•</span>
                        <span className="text-[#FF6B1A]">{article.heroPanelRef.label}</span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#F5F1E8] group-hover:text-[#00E5FF] transition-colors">
                        {article.shortTitle}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#CBD5E1] flex-1">
                        {article.deck}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-[#1E2638]">
                        {article.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-[#242D42] bg-[#0B0E14] px-2 py-0.5 text-[10px] font-mono text-[#94A3B8]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        {/* Bottom Cross-Link Strip */}
        <section className="mt-14 rounded-2xl border border-[#242D42] bg-[#121722] p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#C6FF3D]">
              Explore the Ecosystem
            </div>
            <h2 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#F5F1E8]">
              Pair the Magazine with the Comic, Topic Hubs &amp; Glossary
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5 text-xs font-mono">
            <Link href="/learn/" className="rounded-lg border border-[#00E5FF]/50 bg-[#00E5FF]/10 px-3.5 py-2 text-[#00E5FF] hover:bg-[#00E5FF]/20">
              Topic Hubs →
            </Link>
            <Link href="/glossary/" className="rounded-lg border border-[#242D42] bg-[#0B0E14] px-3.5 py-2 text-[#F5F1E8] hover:border-[#00E5FF]">
              Glossary →
            </Link>
            <Link href="/references/" className="rounded-lg border border-[#242D42] bg-[#0B0E14] px-3.5 py-2 text-[#F5F1E8] hover:border-[#00E5FF]">
              All References →
            </Link>
          </div>
        </section>
      </div>
    </ContentShell>
  );
}
