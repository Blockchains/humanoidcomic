import Link from "next/link";
import { ISSUES, TOPICS, issuePath } from "@/data/curriculum";
import { GLOSSARY } from "@/data/glossary";

export function CurriculumSection() {
  return (
    <section id="curriculum" className="border-b-4 border-[#07090E] bg-[#0B0E14] py-14 sm:py-16" aria-labelledby="curriculum-title">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#C6FF3D]">HUMANOID R&amp;D CURRICULUM</span>
        <h2 id="curriculum-title" className="mt-1 font-display text-4xl tracking-wider text-[#F5F1E8] sm:text-5xl">
          LEARN HUMANOID ROBOT DESIGN, ISSUE BY ISSUE
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {ISSUES.map((issue) => (
            <article key={issue.number} className="comic-border flex flex-col rounded-sm bg-[#121722] p-5">
              <span className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#FF6B1A]">Issue #{issue.number} // 12 panels</span>
              <h3 className="mt-1 font-display text-3xl tracking-wider text-[#F5F1E8]">{issue.title}</h3>
              <p className="mt-1 text-sm font-bold text-[#00E5FF]">{issue.topic}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F5F1E8]/85">{issue.subtitle}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {issue.teaches.slice(0, 5).map((t) => (
                  <li key={t} className="rounded-sm border border-[#242D42] bg-[#0B0E14] px-2 py-0.5 font-mono-spec text-[11px] text-[#C6FF3D]">{t}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-3 font-mono-spec text-xs font-bold uppercase">
                <Link href={issuePath(issue.number)} className="rounded-sm border-2 border-[#07090E] bg-[#00E5FF] px-3 py-1.5 text-[#07090E]">
                  Read Issue #{issue.number}
                </Link>
                <Link href={`${issuePath(issue.number)}#lessons`} className="rounded-sm border border-[#242D42] bg-[#171D2B] px-3 py-1.5 text-[#F5F1E8] hover:border-[#00E5FF]">
                  Lessons &amp; transcript
                </Link>
              </div>
            </article>
          ))}
        </div>

        <h3 className="mt-10 font-display text-3xl tracking-wider text-[#F5F1E8]">TOPICS IN HUMANOID RESEARCH &amp; DEVELOPMENT</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((t) => (
            <li key={t.slug}>
              <Link href={`/learn/${t.slug}/`} className="block h-full rounded-sm border border-[#242D42] bg-[#121722] p-4 hover:border-[#00E5FF]">
                <span className="font-display text-2xl tracking-wider text-[#00E5FF]">{t.name}</span>
                <span className="mt-1 block text-sm leading-relaxed text-[#F5F1E8]/80">{t.panels.length} lessons</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono-spec text-xs font-bold uppercase">
          <Link href="/magazine/" className="rounded-sm border-2 border-[#07090E] bg-[#C6FF3D] px-3.5 py-2 text-[#07090E] font-bold hover:brightness-110">Read the Magazine (13 Deep Articles)</Link>
          <Link href="/learn/" className="inline-block py-1 text-[#00E5FF] hover:underline">All topics →</Link>
          <Link href="/glossary/" className="inline-block py-1 text-[#00E5FF] hover:underline">Glossary of {GLOSSARY.length} humanoid terms →</Link>
          <Link href="/references/" className="inline-block py-1 text-[#00E5FF] hover:underline">References →</Link>
        </p>
      </div>
    </section>
  );
}
