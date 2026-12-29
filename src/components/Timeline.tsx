"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TIMELINE_STOPS } from "@/data/site";
import { Picture } from "./Picture";

export function Timeline() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: -1 | 1) => {
    scrollerRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section
      id="timeline"
      className="relative border-b-4 border-[#07090E] bg-[#121722] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#FF6B1A]">
              05 // CAPABILITY TIMELINE (ROADMAP COMIC — CONCEPT)
            </span>
            <h2 className="mt-1 font-display text-4xl tracking-wider text-[#F5F1E8] sm:text-5xl">
              2026 → 2035: PANEL BY PANEL
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Scroll timeline left"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border-2 border-[#07090E] bg-[#171D2B] text-[#00E5FF] shadow-[3px_3px_0_#07090E] hover:bg-[#00E5FF] hover:text-[#07090E]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Scroll timeline right"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border-2 border-[#07090E] bg-[#171D2B] text-[#00E5FF] shadow-[3px_3px_0_#07090E] hover:bg-[#00E5FF] hover:text-[#07090E]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal comic strip scroller — contained inside its own overflow-x-auto box */}
        <div
          ref={scrollerRef}
          tabIndex={0}
          aria-label="2026 to 2035 humanoid capability roadmap strip"
          className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {TIMELINE_STOPS.map((stop, idx) => (
            <article
              key={stop.year}
              className="comic-border w-[270px] shrink-0 snap-start overflow-hidden rounded-sm bg-[#0B0E14] sm:w-[320px]"
            >
              <div className="relative h-44 w-full overflow-hidden border-b-3 border-[#07090E]">
                <Picture
                  base={stop.image}
                  alt={stop.alt}
                  sizes="320px"
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                  <span className="rounded-xs border-2 border-[#07090E] bg-[#00E5FF] px-2 py-0.5 font-display text-lg tracking-wider text-[#07090E]">
                    {stop.year}
                  </span>
                  <span className="rounded-xs border border-[#07090E] bg-[#0B0E14]/90 px-2 py-0.5 font-mono-spec text-[10px] font-bold uppercase text-[#C6FF3D]">
                    CONCEPT
                  </span>
                </div>
                <span className="absolute right-2.5 bottom-2 rounded-xs bg-[#07090E]/85 px-1.5 py-0.5 font-mono-spec text-[10px] text-[#94A3B8]">
                  0{idx + 1}/08
                </span>
              </div>

              <div className="p-4">
                <div className="font-mono-spec text-[11px] font-bold uppercase tracking-wider text-[#FF6B1A]">
                  {stop.capability}
                </div>
                <h3 className="mt-1 font-display text-2xl tracking-wider text-[#F5F1E8]">
                  {stop.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#F5F1E8]/85 sm:text-sm">
                  {stop.summary}
                </p>
                <div className="mt-3 border-t border-[#242D42] pt-2.5 font-mono-spec text-[11px] text-[#00E5FF]">
                  TARGET: {stop.milestone}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
