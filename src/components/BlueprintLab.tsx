"use client";

import React, { useState } from "react";
import { Crosshair, ArrowUpRight, Cpu } from "lucide-react";
import { BLUEPRINT_HOTSPOTS } from "@/data/site";
import { Picture } from "./Picture";

interface BlueprintLabProps {
  onJumpToPanel: (panelIndex: number) => void;
}

export function BlueprintLab({ onJumpToPanel }: BlueprintLabProps) {
  const [activeId, setActiveId] = useState(BLUEPRINT_HOTSPOTS[0].id);
  const active =
    BLUEPRINT_HOTSPOTS.find((h) => h.id === activeId) ?? BLUEPRINT_HOTSPOTS[0];

  return (
    <section
      id="blueprint"
      className="blueprint-grid relative border-b-4 border-[#07090E] bg-[#0B0E14] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#00E5FF]">
              03 // BLUEPRINT LAB (CONCEPT ARCHITECTURE)
            </span>
            <h2 className="mt-1 font-display text-4xl tracking-wider text-[#F5F1E8] sm:text-5xl">
              EXPLODED-VIEW HUMANOID SHOWCASE
            </h2>
          </div>
          <span
            data-sfx="WHIRRR!"
            className="sfx-pop inline-block self-start rounded-sm border-2 border-[#07090E] bg-[#00E5FF] px-3 py-1 font-display text-xl tracking-wider text-[#07090E] shadow-[4px_4px_0_#07090E] sm:self-auto"
          >
            CLICK ANY HOTSPOT
          </span>
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Interactive Exploded Diagram */}
          <div className="lg:col-span-7">
            <div className="comic-border-cyan relative overflow-hidden rounded-sm bg-[#07090E]">
              <Picture
                base="/art/p04-exploded-view"
                alt="Full-body exploded technical blueprint diagram of humanoid robot ORI showing separated actuators, tendon hands, multi-camera head, swappable battery torso, compute core, cooling fins, and modular shell."
                sizes="(max-width: 1024px) 100vw, 720px"
                className="block h-auto w-full object-cover"
              />

              {/* Interactive Hotspots */}
              {BLUEPRINT_HOTSPOTS.map((spot, idx) => {
                const isSelected = spot.id === active.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    aria-label={`Inspect ${spot.label} (${spot.category})`}
                    aria-pressed={isSelected}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border-2 border-[#07090E] transition-transform focus-visible:scale-125 ${
                      isSelected
                        ? "z-20 scale-125 bg-[#FF6B1A] text-[#07090E] shadow-[0_0_0_6px_rgba(255,107,26,0.35)]"
                        : "z-10 bg-[#00E5FF] text-[#07090E] shadow-[0_0_0_4px_rgba(0,229,255,0.28)] hover:scale-110"
                    } flex h-8 w-8 items-center justify-center font-mono-spec text-xs font-extrabold`}
                  >
                    {idx + 1}
                  </button>
                );
              })}

              <div className="absolute right-3 bottom-3 rounded-sm border border-[#00E5FF]/50 bg-[#0B0E14]/90 px-2.5 py-1 font-mono-spec text-[10px] uppercase text-[#00E5FF]">
                ORI MK-III // CONCEPT SCHEMATIC
              </div>
            </div>
          </div>

          {/* Active Spec Inspector + Subsystem Selector */}
          <div className="space-y-4 lg:col-span-5">
            <div className="comic-border rounded-sm bg-[#121722] p-5">
              <div className="flex items-center justify-between gap-2 border-b border-[#242D42] pb-3">
                <span className="inline-flex items-center gap-1.5 font-mono-spec text-xs font-bold uppercase text-[#FF6B1A]">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                  {active.category}
                </span>
                <span className="rounded-sm border border-[#00E5FF]/40 bg-[#0B0E14] px-2 py-0.5 font-mono-spec text-[10px] text-[#00E5FF]">
                  {active.specLabel}
                </span>
              </div>

              <h3 className="mt-3 font-display text-3xl tracking-wider text-[#F5F1E8]">
                {active.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#F5F1E8]/85">
                {active.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {active.options.map((opt) => (
                  <li
                    key={opt}
                    className="flex items-center gap-2 rounded-sm border border-[#242D42] bg-[#0B0E14] px-3 py-2 font-mono-spec text-xs text-[#F5F1E8]"
                  >
                    <Crosshair className="h-3.5 w-3.5 shrink-0 text-[#C6FF3D]" aria-hidden="true" />
                    {opt}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onJumpToPanel(active.panelIndex)}
                className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm border-2 border-[#07090E] bg-[#C6FF3D] px-4 py-2.5 font-display text-xl tracking-wider text-[#07090E] shadow-[4px_4px_0_#07090E] transition-transform hover:-translate-y-0.5"
              >
                See in Issue #1 — Panel {active.panelIndex + 1}
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Quick-jump list for keyboard & mobile ergonomics */}
            <div className="grid grid-cols-2 gap-2">
              {BLUEPRINT_HOTSPOTS.map((spot, idx) => {
                const isSelected = spot.id === active.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    className={`cursor-pointer rounded-sm border px-3 py-2 text-left font-mono-spec text-xs transition-colors ${
                      isSelected
                        ? "border-[#FF6B1A] bg-[#FF6B1A]/15 text-[#F5F1E8]"
                        : "border-[#242D42] bg-[#121722] text-[#94A3B8] hover:border-[#00E5FF] hover:text-[#F5F1E8]"
                    }`}
                  >
                    <span className="mr-1.5 font-bold text-[#00E5FF]">0{idx + 1}</span>
                    {spot.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
