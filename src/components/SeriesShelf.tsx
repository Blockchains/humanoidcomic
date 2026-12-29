"use client";

import React, { useState } from "react";
import Link from "next/link";
import { RotateCw, BookOpen, Clock } from "lucide-react";
import { SERIES_ISSUES, type SeriesIssue } from "@/data/site";
import { Picture } from "./Picture";

interface SeriesShelfProps {
  onOpenIssue1: () => void;
}

function IssueCard({
  issue,
  onOpenIssue1,
}: {
  issue: SeriesIssue;
  onOpenIssue1: () => void;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <article className="perspective-1000 group h-[430px] w-full">
      <div
        className={`transform-style-3d relative h-full w-full transition-transform duration-500 ${
          flipped ? "rotate-y-180" : "group-hover:-translate-y-1.5 group-hover:[transform:rotateX(3deg)_rotateY(-4deg)]"
        }`}
      >
        {/* Front Cover */}
        <div className="backface-hidden comic-border absolute inset-0 flex flex-col overflow-hidden rounded-sm bg-[#121722]">
          <div className="relative h-60 w-full overflow-hidden border-b-3 border-[#07090E] bg-[#0B0E14]">
            <Picture
              base={issue.cover}
              alt={issue.alt}
              sizes="(max-width: 640px) 100vw, 320px"
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
              <span className="rounded-sm border-2 border-[#07090E] bg-[#F5F1E8] px-2 py-0.5 font-display text-sm tracking-wider text-[#07090E]">
                ISSUE #{issue.number}
              </span>
              {issue.status === "live" ? (
                <span className="rounded-sm border-2 border-[#07090E] bg-[#C6FF3D] px-2 py-0.5 font-mono-spec text-[10px] font-bold uppercase text-[#07090E]">
                  READ FREE
                </span>
              ) : (
                <span className="rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-2 py-0.5 font-mono-spec text-[10px] font-bold uppercase text-[#07090E]">
                  COMING SOON
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between p-4">
            <div>
              <h3 className="font-display text-2xl tracking-wider text-[#F5F1E8]">
                {issue.title}
              </h3>
              <p className="mt-1 font-balloon text-base text-[#00E5FF]">
                &ldquo;{issue.tagline}&rdquo;
              </p>
              <p className="mt-1.5 font-mono-spec text-[11px] text-[#94A3B8]">
                {issue.specNote}
              </p>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              {issue.status === "live" ? (
                issue.number === 1 ? (
                <button
                  type="button"
                  onClick={onOpenIssue1}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#00E5FF] px-3 py-1.5 font-mono-spec text-xs font-bold uppercase text-[#07090E] hover:bg-[#C6FF3D]"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Open Reader
                </button>
                ) : (
                <Link
                  href={`/issue-${issue.number}/`}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#00E5FF] px-3 py-1.5 font-mono-spec text-xs font-bold uppercase text-[#07090E] hover:bg-[#C6FF3D]"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Open Reader
                </Link>
                )
              ) : (
                <span className="inline-flex items-center gap-1 font-mono-spec text-xs text-[#94A3B8]">
                  <Clock className="h-3.5 w-3.5 text-[#FF6B1A]" aria-hidden="true" />
                  In Production
                </span>
              )}

              <button
                type="button"
                onClick={() => setFlipped(true)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-sm border border-[#242D42] bg-[#171D2B] px-2.5 py-1.5 font-mono-spec text-[11px] uppercase text-[#F5F1E8] hover:border-[#00E5FF] hover:text-[#00E5FF]"
                aria-label={`Flip Issue #${issue.number} cover for details`}
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                Flip
              </button>
            </div>
          </div>
        </div>

        {/* Back Cover (Engineering Synopsis) */}
        <div className="backface-hidden rotate-y-180 comic-border-cyan halftone-paper absolute inset-0 flex flex-col justify-between rounded-sm bg-[#F5F1E8] p-5 text-[#0B0E14]">
          <div>
            <div className="flex items-center justify-between border-b-2 border-[#07090E] pb-2">
              <span className="font-mono-spec text-xs font-bold uppercase tracking-wider">
                ARC #{issue.number} // BRIEF
              </span>
              <span className="font-mono-spec text-[10px] font-bold uppercase text-[#FF6B1A]">
                {issue.status === "live" ? "AVAILABLE NOW" : "PREVIEW"}
              </span>
            </div>

            <h3 className="mt-3 font-display text-3xl tracking-wider text-[#07090E]">
              {issue.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#1A1D24]">
              {issue.summary}
            </p>

            <div className="mt-4">
              <div className="font-mono-spec text-[10px] font-bold uppercase tracking-wider text-[#0B0E14]/70">
                ENGINEERING FOCUS
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {issue.topics.map((t) => (
                  <span
                    key={t}
                    className="rounded-sm border border-[#07090E] bg-[#0B0E14] px-2 py-0.5 font-mono-spec text-[11px] text-[#00E5FF]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 border-t-2 border-[#07090E] pt-3">
            {issue.status === "live" ? (
              issue.number === 1 ? (
              <button
                type="button"
                onClick={onOpenIssue1}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-3 py-1.5 font-display text-lg tracking-wide text-[#07090E]"
              >
                Read Now →
              </button>
              ) : (
              <Link
                href={`/issue-${issue.number}/`}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-3 py-1.5 font-display text-lg tracking-wide text-[#07090E]"
              >
                Read Now →
              </Link>
              )
            ) : (
              <a
                href="#community"
                className="font-mono-spec text-xs font-bold uppercase text-[#0B0E14] underline decoration-[#FF6B1A] decoration-2 underline-offset-4"
              >
                Get release alert →
              </a>
            )}
            <button
              type="button"
              onClick={() => setFlipped(false)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-sm border-2 border-[#07090E] bg-[#F5F1E8] px-2.5 py-1 font-mono-spec text-[11px] font-bold uppercase text-[#07090E] hover:bg-[#0B0E14] hover:text-[#F5F1E8]"
              aria-label={`Flip Issue #${issue.number} back to front cover`}
            >
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              Front
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function SeriesShelf({ onOpenIssue1 }: SeriesShelfProps) {
  return (
    <section
      id="series"
      className="blueprint-grid relative border-b-4 border-[#07090E] bg-[#0B0E14] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#00E5FF]">
              01 // SERIES SHELF
            </span>
            <h2 className="mt-1 font-display text-4xl tracking-wider text-[#F5F1E8] sm:text-5xl">
              FOUR ARCS. ZERO HAND-WAVING.
            </h2>
          </div>
          <span
            data-sfx="WHOOSH!"
            className="sfx-pop inline-block self-start rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-3 py-1 font-display text-xl tracking-wider text-[#07090E] shadow-[4px_4px_0_#07090E] sm:self-auto"
          >
            ISSUE #3 LIVE NOW!
          </span>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERIES_ISSUES.map((issue) => (
            <IssueCard
              key={issue.id}
              issue={issue}
              onOpenIssue1={onOpenIssue1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
