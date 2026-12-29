import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Accessibility Statement",
  description: "WCAG 2.2 AA accessibility features built into HUMANOID COMIC.",
  path: "/accessibility/",
});

export default function AccessibilityPage() {
  return (
    <main className="min-h-screen bg-[#0B0E14] px-4 py-14 text-[#F5F1E8] sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="font-mono-spec text-xs uppercase text-[#00E5FF] hover:underline">
          ← Back to HUMANOID COMIC
        </Link>
        <h1 className="mt-4 font-display text-5xl tracking-wider">ACCESSIBILITY STATEMENT</h1>
        <div className="comic-border mt-6 space-y-4 rounded-sm bg-[#121722] p-6 text-sm leading-relaxed text-[#F5F1E8]/85">
          <p>
            HUMANOID COMIC is built to meet <strong>WCAG 2.2 AA</strong> standards for every reader:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Every illustration includes descriptive <code>alt</code> text, and every Issue #1, Issue #2 and Issue #3 panel provides a full toggleable text transcript inside the Comic Reader.</li>
            <li>All interactive controls—card flips, Blueprint Lab hotspots, reader navigation (<code>ArrowLeft</code>, <code>ArrowRight</code>, <code>Escape</code>), and Dev Mode—work cleanly via keyboard with visible 3px cyan focus rings.</li>
            <li>Animations, ticker motion, and GSAP scroll effects automatically disable when <code>prefers-reduced-motion: reduce</code> is enabled.</li>
            <li>The reader offers both Dark Graphite and Paper White page modes for comfortable reading contrast.</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
