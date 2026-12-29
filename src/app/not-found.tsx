import type { Metadata } from "next";
import Link from "next/link";
import { ContentShell } from "@/components/ContentShell";
import { ISSUES, issuePath } from "@/data/curriculum";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <ContentShell>
      <h1 className="font-display text-5xl tracking-wider text-[#F5F1E8] sm:text-6xl">Page not found</h1>
      <ul className="mt-6 grid gap-2 text-base">
        <li><Link href="/" className="inline-block py-1 text-[#00E5FF] hover:underline">Home</Link></li>
        {ISSUES.map((i) => (
          <li key={i.number}>
            <Link href={issuePath(i.number)} className="inline-block py-1 text-[#00E5FF] hover:underline">Issue #{i.number}: {i.title}</Link>
          </li>
        ))}
        <li><Link href="/learn/" className="inline-block py-1 text-[#00E5FF] hover:underline">Humanoid R&amp;D topics</Link></li>
        <li><Link href="/glossary/" className="inline-block py-1 text-[#00E5FF] hover:underline">Glossary</Link></li>
        <li><Link href="/references/" className="inline-block py-1 text-[#00E5FF] hover:underline">References</Link></li>
      </ul>
    </ContentShell>
  );
}
