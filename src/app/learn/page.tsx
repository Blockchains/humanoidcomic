import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, ContentShell, JsonLd } from "@/components/ContentShell";
import { ISSUES, SITE, TOPICS, issuePath, topicPanels } from "@/data/curriculum";
import { GLOSSARY } from "@/data/glossary";
import { breadcrumbLd, graphLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Learn Humanoid Robot Design and Development: Topics and Lessons",
  description:
    "Humanoid research and development topics taught through HUMANOID COMIC: locomotion and balance, actuators and safety, dexterous tendon hands, tactile sensing and grip force, foundation models and VLAs, whole-body control, sim-to-real and motion retargeting.",
  path: "/learn/",
  image: "/og/learn.jpg",
  imageAlt: "HUMANOID COMIC learning hub for humanoid research and development.",
});

export default function LearnPage() {
  const json = graphLd([
    {
      "@type": ["CollectionPage", "Course"],
      "@id": `${SITE}/learn/#course`,
      name: "Humanoid Robot Design and Development Curriculum",
      url: `${SITE}/learn/`,
      description: metadata.description,
      inLanguage: "en",
      provider: { "@id": `${SITE}/#organization` },
      isAccessibleForFree: true,
      teaches: TOPICS.map((t) => t.name),
      hasPart: TOPICS.map((t) => ({
        "@type": "LearningResource",
        name: t.name,
        url: `${SITE}/learn/${t.slug}/`,
      })),
    },
    breadcrumbLd([{ name: "Learn", path: "/learn/" }]),
  ]);
  return (
    <ContentShell>
      <JsonLd json={json} />
      <Breadcrumbs items={[{ name: "Learn" }]} />
      <h1 className="mt-3 font-display text-5xl tracking-wider text-[#F5F1E8] sm:text-6xl">Humanoid Research &amp; Development Topics</h1>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#F5F1E8]/85">
        Every topic collects the lessons taught in the panels of HUMANOID COMIC, with the dialogue, engineering notes and the published sources behind them.
      </p>

      <ul className="mt-8 grid gap-5 md:grid-cols-2">
        {TOPICS.map((t) => (
          <li key={t.slug} className="comic-border rounded-sm bg-[#121722] p-5">
            <h2 className="font-display text-3xl tracking-wider text-[#00E5FF]">
              <Link href={`/learn/${t.slug}/`} className="hover:underline">{t.name}</Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#F5F1E8]/85">{t.description}</p>
            <p className="mt-3 font-mono-spec text-xs uppercase text-[#C6FF3D]">{topicPanels(t).length} lessons</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 font-display text-4xl tracking-wider text-[#F5F1E8]">Issues</h2>
      <ul className="mt-4 grid gap-3 md:grid-cols-3">
        {ISSUES.map((i) => (
          <li key={i.number} className="rounded-sm border border-[#242D42] bg-[#121722] p-4">
            <Link href={issuePath(i.number)} className="font-display text-2xl tracking-wider text-[#FF6B1A] hover:underline">
              Issue #{i.number}: {i.title}
            </Link>
            <p className="mt-1 text-sm text-[#F5F1E8]/85">{i.topic}</p>
          </li>
        ))}
      </ul>

      <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono-spec text-xs font-bold uppercase">
        <Link href="/glossary/" className="inline-block py-1 text-[#00E5FF] hover:underline">Glossary of {GLOSSARY.length} humanoid terms →</Link>
        <Link href="/references/" className="inline-block py-1 text-[#00E5FF] hover:underline">References →</Link>
      </p>
    </ContentShell>
  );
}
