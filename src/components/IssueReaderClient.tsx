"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "./Navbar";
import { ComicReader } from "./ComicReader";
import { Footer } from "./Footer";
import { IssueLessons } from "./IssueLessons";
import issue1Data from "../../content/issues/issue-1.json";
import issue2Data from "../../content/issues/issue-2.json";
import issue3Data from "../../content/issues/issue-3.json";

export const ISSUE_LINKS = [
  { number: 1, href: "/issue-1/" },
  { number: 2, href: "/issue-2/" },
  { number: 3, href: "/issue-3/" },
];

export function IssueReaderClient({ issueNumber = 2 }: { issueNumber?: 1 | 2 | 3 }) {
  const issueData = issueNumber === 3 ? issue3Data : issueNumber === 1 ? issue1Data : issue2Data;
  const pad = String(issueNumber).padStart(2, "0");
  const [activePanel, setActivePanel] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const recap: { title: string; items: string[] } | undefined = "recap" in issueData ? (issueData.recap as { title: string; items: string[] }) : undefined;

  return (
    <div className="min-h-screen bg-[#0B0E14] text-[#F5F1E8]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[#00E5FF] focus:px-4 focus:py-2 focus:font-mono-spec focus:text-xs focus:font-bold focus:text-[#07090E]"
      >
        Skip to main content
      </a>

      <Navbar basePath="/" onOpenReader={() => setActivePanel(0)} readHref="#reader" readLabel={`READ #${issueNumber}`} issueLabel={`ISSUE #${pad} // LIVE`} />

      <main id="main-content">
        <ComicReader
          issueNumber={issueNumber}
          priorityFirstPanel
          issueLinks={ISSUE_LINKS}
          activePanel={activePanel}
          onPanelChange={setActivePanel}
          isFullscreen={isFullscreen}
          onToggleFullscreen={setIsFullscreen}
        />

        {recap && (<section id="recap" className="border-b-4 border-[#07090E] bg-[#0B0E14] py-12 sm:py-16" aria-labelledby="recap-title">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <span className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#C6FF3D]">
              ISSUE #{issueNumber} // {issueData.title.toUpperCase()}
            </span>
            <h2 id="recap-title" className="mt-1 font-display text-4xl tracking-wider text-[#F5F1E8] sm:text-5xl">
              {recap.title.toUpperCase()}
            </h2>
            <ol className="mt-6 grid gap-3">
              {recap.items.map((item, i) => (
                <li key={i} className="comic-border flex gap-3 rounded-sm bg-[#121722] p-3 sm:p-4">
                  <span className="font-display text-2xl leading-none text-[#FF6B1A]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-sm leading-relaxed text-[#F5F1E8]/90 sm:text-base">{item}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              {issueNumber === 1 ? (
              <Link
                href="/#series"
                className="inline-flex items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#00E5FF] px-4 py-2 font-display text-xl tracking-wider text-[#07090E] shadow-[3px_3px_0_#07090E]"
              >
                ← All issues
              </Link>
              ) : issueNumber === 3 ? (
              <Link
                href="/issue-2/"
                className="inline-flex items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#00E5FF] px-4 py-2 font-display text-xl tracking-wider text-[#07090E] shadow-[3px_3px_0_#07090E]"
              >
                ← Issue #2: Hands Down
              </Link>
              ) : (
              <Link
                href="/#reader"
                className="inline-flex items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#00E5FF] px-4 py-2 font-display text-xl tracking-wider text-[#07090E] shadow-[3px_3px_0_#07090E]"
              >
                ← Issue #1: First Steps
              </Link>
              )}
              {issueNumber === 3 ? (
              <Link
                href="/#series"
                className="inline-flex items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-4 py-2 font-display text-xl tracking-wider text-[#07090E] shadow-[3px_3px_0_#07090E]"
              >
                Next: Issue #4 — The Fleet →
              </Link>
              ) : issueNumber === 1 ? (
              <Link
                href="/issue-2/"
                className="inline-flex items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-4 py-2 font-display text-xl tracking-wider text-[#07090E] shadow-[3px_3px_0_#07090E]"
              >
                Next: Issue #2 — Hands Down →
              </Link>
              ) : (
              <Link
                href="/issue-3/"
                className="inline-flex items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-4 py-2 font-display text-xl tracking-wider text-[#07090E] shadow-[3px_3px_0_#07090E]"
              >
                Next: Issue #3 — Two Speeds →
              </Link>
              )}
            </div>
          </div>
        </section>)}

        <IssueLessons issueNumber={issueNumber} />
      </main>

      <Footer />
    </div>
  );
}
