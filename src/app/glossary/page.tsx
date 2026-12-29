import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, ContentShell, JsonLd } from "@/components/ContentShell";
import { SITE, findPanel, panelPath } from "@/data/curriculum";
import { GLOSSARY } from "@/data/glossary";
import { breadcrumbLd, graphLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Humanoid Robotics Glossary: DoF, Capstan Equation, VLA, Action Chunking and More",
  description:
    "Definitions of humanoid robot research and development terms, from degrees of freedom, tendon drive, the capstan equation and friction cones to vision-language-action models, action chunking, flow matching, domain randomization, teacher-student distillation and retargeting.",
  path: "/glossary/",
  image: "/og/glossary.jpg",
  imageAlt: "HUMANOID COMIC glossary of humanoid research and development terms.",
});

export default function GlossaryPage() {
  const url = `${SITE}/glossary/`;
  const json = graphLd([
    {
      "@type": "DefinedTermSet",
      "@id": `${url}#glossary`,
      name: "HUMANOID COMIC Glossary of Humanoid R&D Terms",
      url,
      description: metadata.description,
      inLanguage: "en",
      publisher: { "@id": `${SITE}/#organization` },
      hasDefinedTerm: GLOSSARY.map((g) => ({
        "@type": "DefinedTerm",
        "@id": `${url}#${g.slug}`,
        name: g.term,
        description: g.definition,
        url: `${url}#${g.slug}`,
        inDefinedTermSet: `${url}#glossary`,
      })),
    },
    breadcrumbLd([{ name: "Glossary", path: "/glossary/" }]),
  ]);
  const letters = [...new Set(GLOSSARY.map((g) => g.term[0].toUpperCase()))];
  return (
    <ContentShell>
      <JsonLd json={json} />
      <Breadcrumbs items={[{ name: "Glossary" }]} />
      <h1 className="mt-3 font-display text-5xl tracking-wider text-[#F5F1E8] sm:text-6xl">Humanoid Robotics Glossary</h1>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#F5F1E8]/85">
        {GLOSSARY.length} terms from humanoid robot design, control and learning, each linked to the comic panel that teaches it.
      </p>
      <nav aria-label="Glossary letters" className="mt-5 flex flex-wrap gap-1.5">
        {letters.map((l) => (
          <a key={l} href={`#letter-${l}`} className="rounded-sm border border-[#242D42] bg-[#171D2B] px-2 py-0.5 font-mono-spec text-xs hover:border-[#00E5FF]">{l}</a>
        ))}
      </nav>

      <dl className="mt-8 grid gap-4">
        {GLOSSARY.map((g, idx) => {
          const letter = g.term[0].toUpperCase();
          const first = idx === 0 || GLOSSARY[idx - 1].term[0].toUpperCase() !== letter;
          return (
            <div key={g.slug} id={g.slug} className="comic-border scroll-mt-6 rounded-sm bg-[#121722] p-4 sm:p-5">
              <dt id={first ? `letter-${letter}` : undefined} className="font-display text-3xl tracking-wider text-[#00E5FF]">{g.term}</dt>
              <dd className="mt-2 leading-relaxed text-[#F5F1E8]/90">{g.definition}</dd>
              <dd className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-spec text-xs uppercase">
                <span className="text-[#C6FF3D]">Taught in:</span>
                {g.taught.map(([i, p]) => {
                  const ref = findPanel(i, p);
                  return (
                    <Link key={`${i}-${p}`} href={panelPath(i, ref.panel)} className="inline-block py-1 text-[#00E5FF] hover:underline">
                      Issue #{i} Panel {p}: {ref.panel.devNote.title}
                    </Link>
                  );
                })}
              </dd>
            </div>
          );
        })}
      </dl>
      <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono-spec text-xs font-bold uppercase">
        <Link href="/learn/" className="inline-block py-1 text-[#00E5FF] hover:underline">All topics →</Link>
        <Link href="/references/" className="inline-block py-1 text-[#00E5FF] hover:underline">References →</Link>
      </p>
    </ContentShell>
  );
}
