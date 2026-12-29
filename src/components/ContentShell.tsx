import Link from "next/link";
import { Footer } from "./Footer";
import { TOPICS } from "@/data/curriculum";

export function ContentShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0B0E14] text-[#F5F1E8]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[#00E5FF] focus:px-4 focus:py-2 focus:font-mono-spec focus:text-xs focus:font-bold focus:text-[#07090E]"
      >
        Skip to main content
      </a>
      <header className="border-b-4 border-[#07090E] bg-[#0B0E14]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="font-display text-2xl tracking-wider text-[#F5F1E8] sm:text-3xl">
            HUMANOID <span className="text-[#00E5FF]">COMIC</span>
          </Link>
          <nav aria-label="Learning navigation" className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-spec text-xs font-bold uppercase">
            <Link href="/magazine/" className="inline-block py-1 text-[#00E5FF] hover:text-[#F5F1E8]">Magazine</Link>
            <Link href="/learn/" className="inline-block py-1 hover:text-[#00E5FF]">Learn</Link>
            <Link href="/glossary/" className="inline-block py-1 hover:text-[#00E5FF]">Glossary</Link>
            <Link href="/references/" className="inline-block py-1 hover:text-[#00E5FF]">References</Link>
            <Link href="/issue-3/" className="rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-3 py-1.5 text-[#07090E] shadow-[3px_3px_0_#07090E]">
              Read #3
            </Link>
          </nav>
        </div>
      </header>
      <main id="main-content" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        {children}
      </main>
      <nav aria-label="Humanoid research topics" className="border-t-4 border-[#07090E] bg-[#0B0E14] py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#C6FF3D]">Humanoid R&amp;D topics</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <li key={t.slug}>
                <Link href={`/learn/${t.slug}/`} className="inline-block rounded-sm border border-[#242D42] bg-[#171D2B] px-3 py-1.5 font-mono-spec text-xs text-[#F5F1E8] hover:border-[#00E5FF]">
                  {t.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/glossary/" className="inline-block rounded-sm border border-[#242D42] bg-[#171D2B] px-3 py-1.5 font-mono-spec text-xs text-[#F5F1E8] hover:border-[#00E5FF]">
                Glossary
              </Link>
            </li>
            <li>
              <Link href="/references/" className="inline-block rounded-sm border border-[#242D42] bg-[#171D2B] px-3 py-1.5 font-mono-spec text-xs text-[#F5F1E8] hover:border-[#00E5FF]">
                References
              </Link>
            </li>
          </ul>
        </div>
      </nav>
      <Footer />
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="font-mono-spec text-xs uppercase text-[#94A3B8]">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li>
          <Link href="/" className="inline-block py-1 hover:text-[#00E5FF]">Home</Link>
        </li>
        {items.map((item) => (
          <li key={item.name} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {item.path ? (
              <Link href={item.path} className="inline-block py-1 hover:text-[#00E5FF]">{item.name}</Link>
            ) : (
              <span aria-current="page" className="text-[#F5F1E8]">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function JsonLd({ json }: { json: string }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
