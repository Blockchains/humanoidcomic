"use client";

import React, { useState } from "react";
import { RotateCw, Wrench, AlertTriangle } from "lucide-react";
import { CHARACTERS, type CharacterProfile } from "@/data/site";
import { Picture } from "./Picture";

const ACCENT_MAP = {
  cyan: { border: "border-[#00E5FF]", badge: "bg-[#00E5FF] text-[#07090E]", bar: "bg-[#00E5FF]" },
  orange: { border: "border-[#FF6B1A]", badge: "bg-[#FF6B1A] text-[#07090E]", bar: "bg-[#FF6B1A]" },
  lime: { border: "border-[#C6FF3D]", badge: "bg-[#C6FF3D] text-[#07090E]", bar: "bg-[#C6FF3D]" },
  magenta: { border: "border-[#FF2E88]", badge: "bg-[#FF2E88] text-[#F5F1E8]", bar: "bg-[#FF2E88]" },
};

function RosterFlipCard({ character }: { character: CharacterProfile }) {
  const [flipped, setFlipped] = useState(false);
  const accent = ACCENT_MAP[character.accent];

  return (
    <article className="perspective-1000 h-[460px] w-full">
      <div
        className={`transform-style-3d relative h-full w-full transition-transform duration-500 ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front */}
        <div className="backface-hidden comic-border absolute inset-0 flex flex-col overflow-hidden rounded-sm bg-[#121722]">
          <div className="relative h-64 w-full overflow-hidden border-b-3 border-[#07090E] bg-[#0B0E14]">
            <Picture
              base={character.image}
              alt={character.alt}
              sizes="(max-width: 640px) 100vw, 400px"
              className="h-full w-full object-cover object-top"
            />
            <span
              className={`absolute bottom-2.5 left-2.5 rounded-sm border-2 border-[#07090E] px-2 py-0.5 font-mono-spec text-[11px] font-bold uppercase ${accent.badge}`}
            >
              {character.role}
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-4">
            <div>
              <h3 className="font-display text-2xl tracking-wider text-[#F5F1E8]">
                {character.name}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#F5F1E8]/85">
                {character.tagline}
              </p>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[#242D42] pt-3">
              <span className="inline-flex items-center gap-1.5 font-mono-spec text-[11px] text-[#94A3B8]">
                <Wrench className="h-3.5 w-3.5 text-[#00E5FF]" aria-hidden="true" />
                <span className="truncate max-w-[165px]">{character.signatureTool}</span>
              </span>
              <button
                type="button"
                onClick={() => setFlipped(true)}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-sm border border-[#242D42] bg-[#171D2B] px-2.5 py-1 font-mono-spec text-[11px] uppercase text-[#00E5FF] hover:border-[#00E5FF]"
                aria-label={`Flip ${character.name} card to view spec sheet and favorite failure`}
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                Spec Sheet
              </button>
            </div>
          </div>
        </div>

        {/* Back */}
        <div
          className={`backface-hidden rotate-y-180 comic-border absolute inset-0 flex flex-col justify-between overflow-y-auto rounded-sm border-2 bg-[#171D2B] p-4 ${accent.border}`}
        >
          <div>
            <div className="flex items-start justify-between gap-2 border-b border-[#242D42] pb-2">
              <div>
                <h3 className="font-display text-2xl tracking-wider text-[#F5F1E8]">
                  {character.name}
                </h3>
                <p className="font-mono-spec text-[11px] uppercase text-[#00E5FF]">
                  {character.role}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFlipped(false)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-sm border border-[#242D42] bg-[#0B0E14] px-2 py-1 font-mono-spec text-[10px] uppercase text-[#F5F1E8] hover:border-[#00E5FF]"
                aria-label={`Flip ${character.name} card back to portrait`}
              >
                <RotateCw className="h-3 w-3" aria-hidden="true" />
                Front
              </button>
            </div>

            <div className="mt-3 rounded-sm border border-[#FF2E88]/40 bg-[#0B0E14] p-2.5">
              <div className="flex items-center gap-1.5 font-mono-spec text-[10px] font-bold uppercase tracking-wider text-[#FF2E88]">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                FAVORITE FAILURE
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#F5F1E8]/90">
                {character.favoriteFailure}
              </p>
            </div>

            <div className="mt-3.5 space-y-2.5">
              <div className="font-mono-spec text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                SPEC-SHEET STATS
              </div>
              {character.stats.map((s) => (
                <div key={s.label}>
                  <div className="flex justify-between font-mono-spec text-[11px] text-[#F5F1E8]">
                    <span>{s.label}</span>
                    <span className="text-[#00E5FF]">{s.value}/100</span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-xs bg-[#0B0E14]">
                    <div
                      className={`h-full ${accent.bar}`}
                      style={{ width: `${s.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {character.evolution && (
              <div className="mt-3.5 space-y-1.5 border-t border-[#242D42] pt-2.5">
                <div className="font-mono-spec text-[10px] font-bold uppercase tracking-wider text-[#C6FF3D]">
                  3 EVOLUTION STAGES
                </div>
                {character.evolution.map((ev) => (
                  <p key={ev.stage} className="text-[11px] leading-snug text-[#F5F1E8]/85">
                    <strong className="text-[#00E5FF]">{ev.stage}:</strong> {ev.desc}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function CharacterCard() {
  return (
    <section
      id="team"
      className="relative border-b-4 border-[#07090E] bg-[#121722] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#FF6B1A]">
              02 // MEET THE TEAM
            </span>
            <h2 className="mt-1 font-display text-4xl tracking-wider text-[#F5F1E8] sm:text-5xl">
              FIVE ENGINEERS &amp; ONE STUBBORN PROTOTYPE
            </h2>
          </div>
          <p className="max-w-sm font-mono-spec text-xs text-[#94A3B8]">
            Flip any card to inspect their signature failure, tools, and spec-sheet stats.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CHARACTERS.map((char) => (
            <RosterFlipCard key={char.id} character={char} />
          ))}
        </div>
      </div>
    </section>
  );
}
