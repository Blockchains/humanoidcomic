import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "License & Content Usage",
  description: "Usage terms for HUMANOID COMIC artwork, stories, and engineering notes.",
  path: "/license/",
});

export default function LicensePage() {
  return (
    <main className="min-h-screen bg-[#0B0E14] px-4 py-14 text-[#F5F1E8] sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="font-mono-spec text-xs uppercase text-[#00E5FF] hover:underline">
          ← Back to HUMANOID COMIC
        </Link>
        <h1 className="mt-4 font-display text-5xl tracking-wider">LICENSE &amp; USAGE</h1>
        <div className="comic-border mt-6 space-y-4 rounded-sm bg-[#121722] p-6 text-sm leading-relaxed text-[#F5F1E8]/85">
          <p>
            HUMANOID COMIC issues, artwork, character designs, and engineering Build Notes are published free to read online at <strong>humanoidcomic.com</strong>.
          </p>
          <p>
            Educators, robotics labs, and journalists may quote excerpts and share individual panels with attribution and a link back to <strong>https://humanoidcomic.com/</strong>.
          </p>
          <p>
            All future capability roadmaps, specs, and exploded-view architecture details labelled <strong>CONCEPT</strong> are illustrative educational models rather than claims about any specific commercial robot.
          </p>
        </div>
      </div>
    </main>
  );
}
