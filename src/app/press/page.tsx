import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Press Kit: Logos, Cover Art and Boilerplate",
  description: "Logos, palette tokens, cover art, and boilerplate for HUMANOID COMIC.",
  path: "/press/",
});

const SWATCHES = [
  { name: "Deep Graphite", hex: "#0B0E14" },
  { name: "Paper White", hex: "#F5F1E8" },
  { name: "Electric Cyan", hex: "#00E5FF" },
  { name: "Signal Orange", hex: "#FF6B1A" },
  { name: "Acid Lime", hex: "#C6FF3D" },
  { name: "Alert Magenta", hex: "#FF2E88" },
];

export default function PressPage() {
  return (
    <main className="min-h-screen bg-[#0B0E14] px-4 py-14 text-[#F5F1E8] sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="font-mono-spec text-xs uppercase text-[#00E5FF] hover:underline">
          ← Back to HUMANOID COMIC
        </Link>
        <h1 className="mt-4 font-display text-5xl tracking-wider text-[#F5F1E8]">
          PRESS KIT
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#F5F1E8]/85">
          <strong>HUMANOID COMIC</strong> is the world&apos;s first serialized comic made for the engineers, researchers, industrial designers, and founders building humanoid robots. Every issue blends graphic-novel storytelling with honest engineering trade-offs.
        </p>

        <section className="comic-border mt-8 rounded-sm bg-[#121722] p-5">
          <h2 className="font-display text-2xl tracking-wider text-[#00E5FF]">
            DOWNLOADABLE ASSETS
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href="/favicon.svg"
              download="humanoidcomic-logo.svg"
              className="rounded-sm border-2 border-[#07090E] bg-[#00E5FF] px-4 py-2 font-mono-spec text-xs font-bold uppercase text-[#07090E]"
            >
              Download SVG Emblem
            </a>
            <a
              href="/og-cover.jpg"
              download="humanoidcomic-issue1-cover.jpg"
              className="rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-4 py-2 font-mono-spec text-xs font-bold uppercase text-[#07090E]"
            >
              Download Issue #1 Cover (1200×630)
            </a>
          </div>
        </section>

        <section className="comic-border mt-6 rounded-sm bg-[#121722] p-5">
          <h2 className="font-display text-2xl tracking-wider text-[#C6FF3D]">
            BRAND PALETTE
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {SWATCHES.map((s) => (
              <div key={s.hex} className="rounded-xs border border-[#242D42] bg-[#0B0E14] p-3">
                <div className="h-10 w-full rounded-xs border border-white/15" style={{ backgroundColor: s.hex }} />
                <div className="mt-2 font-mono-spec text-xs font-bold text-[#F5F1E8]">{s.name}</div>
                <div className="font-mono-spec text-[11px] text-[#94A3B8]">{s.hex}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
