"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Users, Zap } from "lucide-react";
import { Picture } from "./Picture";
import { FUTURE_SPECS_TICKER } from "@/data/site";

interface HeroProps {
  onReadIssue1: () => void;
}

export function Hero({ onReadIssue1 }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [glow, setGlow] = useState({ x: 50, y: 40, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    setGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setGlow((g) => ({ ...g, active: false }))}
      className="relative overflow-hidden border-b-4 border-[#07090E] bg-[#0B0E14]"
    >
      {/* Full-bleed splash cover art */}
      <div className="absolute inset-0">
        <Picture
          base="/art/p01-cover-issue1"
          alt="Six-person diverse robotics engineering team gathered around half-assembled humanoid prototype ORI suspended on an overhead steel gantry, with sparks and holographic cyan schematics."
          priority
          sizes="100vw"
          className="h-full w-full object-cover object-center opacity-55 sm:opacity-65"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(11,14,20,0.94) 0%, rgba(11,14,20,0.78) 48%, rgba(11,14,20,0.38) 100%)",
          }}
        />
        <div className="halftone-overlay animate-halftone pointer-events-none absolute inset-0" />
        {/* Cursor-follow cyan glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: glow.active ? 1 : 0,
            background: `radial-gradient(460px circle at ${glow.x}% ${glow.y}%, rgba(0,229,255,0.16), transparent 65%)`,
          }}
        />
      </div>

      {/* Blueprint corner dimension marks */}
      <div className="pointer-events-none absolute top-4 left-4 hidden font-mono-spec text-[11px] text-[#00E5FF]/70 sm:block">
        FIG 01.0 // COVER SPLASH // 16:9
      </div>
      <div className="pointer-events-none absolute top-4 right-4 hidden font-mono-spec text-[11px] text-[#FF6B1A]/80 sm:block">
        REV 1.0 // ORI MK-II GANTRY
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="mb-4 inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#C6FF3D] px-2.5 py-1 font-mono-spec text-xs font-bold uppercase tracking-wider text-[#07090E] shadow-[3px_3px_0_#07090E]">
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                ISSUE #1 COVER REVEAL
              </span>
              <span className="rounded-sm border border-[#00E5FF]/50 bg-[#0B0E14]/80 px-2.5 py-1 font-mono-spec text-xs text-[#00E5FF]">
                Build the future. Panel by panel.
              </span>
            </div>

            <h1 className="font-display text-5xl leading-[0.95] tracking-wider text-[#F5F1E8] drop-shadow-[4px_4px_0_#07090E] sm:text-7xl lg:text-8xl">
              HUMANOID{" "}
              <span className="text-[#00E5FF] drop-shadow-[4px_4px_0_#07090E]">
                COMIC
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-lg font-semibold leading-snug text-[#F5F1E8] sm:text-2xl">
              The world&apos;s first comic for the people who build humanoids.
            </p>

            <p className="mt-3 max-w-xl font-balloon text-lg text-[#F5F1E8]/90 sm:text-xl">
              &ldquo;Torque, tears, and tolerances. Meet the team building tomorrow&apos;s humanoids.&rdquo;
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="/issue-2/"
                className="inline-flex cursor-pointer items-center gap-2 rounded-sm border-3 border-[#07090E] bg-[#FF6B1A] px-6 py-3.5 font-display text-2xl tracking-wider text-[#07090E] shadow-[5px_5px_0_#00E5FF] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <BookOpen className="h-5 w-5" aria-hidden="true" />
                Read Issue #2 Free
              </a>
              <button
                type="button"
                onClick={onReadIssue1}
                className="inline-flex cursor-pointer items-center gap-2 rounded-sm border-3 border-[#00E5FF] bg-[#0B0E14]/90 px-5 py-3.5 font-display text-2xl tracking-wider text-[#F5F1E8] shadow-[5px_5px_0_#07090E] transition-colors hover:bg-[#00E5FF] hover:text-[#07090E]"
              >
                Issue #1: First Steps
              </button>

              <a
                href="#community"
                className="inline-flex items-center gap-2 rounded-sm border-3 border-[#00E5FF] bg-[#0B0E14]/90 px-5 py-3.5 font-display text-2xl tracking-wider text-[#F5F1E8] shadow-[5px_5px_0_#07090E] transition-colors hover:bg-[#00E5FF] hover:text-[#07090E]"
              >
                <Users className="h-5 w-5" aria-hidden="true" />
                Join the Build Crew
              </a>
            </div>
          </motion.div>

          {/* Blueprint Cover Callout Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="comic-border rounded-sm bg-[#121722]/92 p-4 backdrop-blur-sm sm:p-5">
              <div className="flex items-center justify-between border-b border-[#242D42] pb-2.5">
                <span className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#00E5FF]">
                  ISSUE #01 // FIRST STEPS
                </span>
                <span className="rounded-sm bg-[#FF2E88] px-2 py-0.5 font-mono-spec text-[10px] font-bold uppercase text-[#F5F1E8]">
                  12 PANELS + DEV MODE
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-sm border border-[#242D42] bg-[#0B0E14] p-2.5">
                  <div className="font-display text-2xl text-[#C6FF3D]">6</div>
                  <div className="font-mono-spec text-[10px] uppercase text-[#94A3B8]">
                    CREW + ORI
                  </div>
                </div>
                <div className="rounded-sm border border-[#242D42] bg-[#0B0E14] p-2.5">
                  <div className="font-display text-2xl text-[#00E5FF]">118°C</div>
                  <div className="font-mono-spec text-[10px] uppercase text-[#94A3B8]">
                    PEAK HIP FAIL
                  </div>
                </div>
                <div className="rounded-sm border border-[#242D42] bg-[#0B0E14] p-2.5">
                  <div className="font-display text-2xl text-[#FF6B1A]">100%</div>
                  <div className="font-mono-spec text-[10px] uppercase text-[#94A3B8]">
                    REAL TRADE-OFFS
                  </div>
                </div>
              </div>
              <p className="mt-3 font-mono-spec text-xs leading-relaxed text-[#94A3B8]">
                Toggle <span className="text-[#00E5FF]">Dev Mode</span> inside the reader for QDD torque math, thermal limits, and sim-to-real failure notes on every panel.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated Future Specs Ticker */}
      <div
        className="relative border-t-2 border-[#00E5FF]/40 bg-[#07090E] py-2.5"
        aria-label="Future humanoid concept specifications ticker"
      >
        <div className="overflow-hidden">
          <div className="animate-ticker gap-8 pr-8">
            {[...FUTURE_SPECS_TICKER, ...FUTURE_SPECS_TICKER].map((spec, idx) => (
              <span
                key={idx}
                className="inline-flex shrink-0 items-center gap-2 font-mono-spec text-xs font-semibold uppercase tracking-widest text-[#F5F1E8]"
              >
                <span className="h-2 w-2 rounded-full bg-[#00E5FF]" aria-hidden="true" />
                {spec}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
