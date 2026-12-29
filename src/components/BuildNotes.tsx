"use client";

import React from "react";
import { BUILD_NOTES, type BuildNoteItem } from "@/data/site";

function EngineeringDiagram({ type }: { type: BuildNoteItem["diagramType"] }) {
  if (type === "qdd-vs-harmonic") {
    return (
      <svg
        viewBox="0 0 360 150"
        className="h-auto w-full rounded-xs border border-[#242D42] bg-[#07090E]"
        role="img"
        aria-label="Comparison diagram of Quasi-Direct-Drive low gear ratio versus Harmonic Drive high gear ratio"
      >
        <text x="16" y="22" fill="#00E5FF" fontSize="10" fontFamily="monospace">QDD (8:1) — LOW REFLECTED INERTIA</text>
        <rect x="16" y="32" width="120" height="36" rx="4" fill="#171D2B" stroke="#00E5FF" strokeWidth="2" />
        <text x="76" y="54" textAnchor="middle" fill="#F5F1E8" fontSize="11" fontFamily="monospace">LARGE MOTOR</text>
        <line x1="136" y1="50" x2="176" y2="50" stroke="#C6FF3D" strokeWidth="2.5" />
        <rect x="176" y="36" width="64" height="28" rx="4" fill="#171D2B" stroke="#C6FF3D" strokeWidth="2" />
        <text x="208" y="54" textAnchor="middle" fill="#C6FF3D" fontSize="10" fontFamily="monospace">8:1 PLAN</text>
        <line x1="240" y1="50" x2="274" y2="50" stroke="#C6FF3D" strokeWidth="2.5" />
        <text x="282" y="48" fill="#C6FF3D" fontSize="10" fontFamily="monospace">BACKDRIVABLE</text>
        <text x="282" y="60" fill="#94A3B8" fontSize="9" fontFamily="monospace">I_ref = 64x</text>

        <text x="16" y="96" fill="#FF6B1A" fontSize="10" fontFamily="monospace">HARMONIC (100:1) — HIGH STATIC TORQUE</text>
        <rect x="16" y="106" width="76" height="30" rx="4" fill="#171D2B" stroke="#FF6B1A" strokeWidth="2" />
        <text x="54" y="125" textAnchor="middle" fill="#F5F1E8" fontSize="10" fontFamily="monospace">SMALL</text>
        <line x1="92" y1="121" x2="132" y2="121" stroke="#FF2E88" strokeWidth="2.5" />
        <rect x="132" y="106" width="108" height="30" rx="4" fill="#171D2B" stroke="#FF2E88" strokeWidth="2" />
        <text x="186" y="125" textAnchor="middle" fill="#FF2E88" fontSize="10" fontFamily="monospace">100:1 FLEXSPLINE</text>
        <line x1="240" y1="121" x2="274" y2="121" stroke="#FF2E88" strokeWidth="2.5" />
        <text x="282" y="119" fill="#FF2E88" fontSize="10" fontFamily="monospace">HIGH IMPACT</text>
        <text x="282" y="131" fill="#94A3B8" fontSize="9" fontFamily="monospace">I_ref = 10,000x</text>
      </svg>
    );
  }

  if (type === "tendon-vs-direct") {
    return (
      <svg
        viewBox="0 0 360 150"
        className="h-auto w-full rounded-xs border border-[#242D42] bg-[#07090E]"
        role="img"
        aria-label="Diagram of forearm tendon routing to 22-DoF fingers with fingertip tactile feedback"
      >
        <text x="16" y="22" fill="#00E5FF" fontSize="10" fontFamily="monospace">FOREARM TENDON ROUTING (CONCEPT)</text>
        <rect x="16" y="42" width="96" height="66" rx="6" fill="#171D2B" stroke="#00E5FF" strokeWidth="2" />
        <text x="64" y="72" textAnchor="middle" fill="#F5F1E8" fontSize="10" fontFamily="monospace">ACTUATOR</text>
        <text x="64" y="86" textAnchor="middle" fill="#00E5FF" fontSize="9" fontFamily="monospace">PACK (FOREARM)</text>
        <path d="M112 58 Q165 44 218 58" fill="none" stroke="#C6FF3D" strokeWidth="2" strokeDasharray="4 3" />
        <path d="M112 92 Q165 106 218 92" fill="none" stroke="#FF6B1A" strokeWidth="2" strokeDasharray="4 3" />
        <text x="165" y="78" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">WRIST PULLEYS</text>
        <rect x="218" y="46" width="66" height="58" rx="6" fill="#171D2B" stroke="#F5F1E8" strokeWidth="2" />
        <text x="251" y="78" textAnchor="middle" fill="#F5F1E8" fontSize="10" fontFamily="monospace">SLIM</text>
        <text x="251" y="90" textAnchor="middle" fill="#F5F1E8" fontSize="9" fontFamily="monospace">FINGERS</text>
        <circle cx="322" cy="75" r="20" fill="#FF6B1A" fillOpacity="0.2" stroke="#FF6B1A" strokeWidth="2" />
        <text x="322" y="73" textAnchor="middle" fill="#FF6B1A" fontSize="9" fontFamily="monospace">TACTILE</text>
        <text x="322" y="85" textAnchor="middle" fill="#F5F1E8" fontSize="9" fontFamily="monospace">0.05 N</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 150"
      className="h-auto w-full rounded-xs border border-[#242D42] bg-[#07090E]"
      role="img"
      aria-label="Sim-to-Real closed feedback loop showing domain randomization, latency jitter, and hardware deployment"
    >
      <text x="16" y="22" fill="#C6FF3D" fontSize="10" fontFamily="monospace">SIM-TO-REAL CLOSING LOOP</text>
      <rect x="16" y="44" width="96" height="44" rx="4" fill="#171D2B" stroke="#00E5FF" strokeWidth="2" />
      <text x="64" y="64" textAnchor="middle" fill="#00E5FF" fontSize="10" fontFamily="monospace">GPU SIM</text>
      <text x="64" y="78" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">μ ∈ [0.15, 1.1]</text>
      <line x1="112" y1="66" x2="146" y2="66" stroke="#C6FF3D" strokeWidth="2" />
      <rect x="146" y="44" width="84" height="44" rx="4" fill="#171D2B" stroke="#FF6B1A" strokeWidth="2" />
      <text x="188" y="64" textAnchor="middle" fill="#FF6B1A" fontSize="10" fontFamily="monospace">LATENCY</text>
      <text x="188" y="78" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">+15–25 ms</text>
      <line x1="230" y1="66" x2="262" y2="66" stroke="#C6FF3D" strokeWidth="2" />
      <rect x="262" y="44" width="82" height="44" rx="4" fill="#171D2B" stroke="#C6FF3D" strokeWidth="2" />
      <text x="303" y="64" textAnchor="middle" fill="#C6FF3D" fontSize="10" fontFamily="monospace">REAL ORI</text>
      <text x="303" y="78" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">500 Hz CTRL</text>
      <path d="M303 88 L303 126 L64 126 L64 88" fill="none" stroke="#FF2E88" strokeWidth="2" strokeDasharray="5 3" />
      <text x="184" y="121" textAnchor="middle" fill="#FF2E88" fontSize="9" fontFamily="monospace">SYS-ID LOGS &amp; SLIP FAILURES FEED BACK</text>
    </svg>
  );
}

export function BuildNotes() {
  return (
    <section
      id="notes"
      className="blueprint-grid relative border-b-4 border-[#07090E] bg-[#0B0E14] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#00E5FF]">
              06 // BUILD NOTES (ENGINEERING SIDEBARS)
            </span>
            <h2 className="mt-1 font-display text-4xl tracking-wider text-[#F5F1E8] sm:text-5xl">
              REAL TRADE-OFFS BEHIND THE PANELS
            </h2>
          </div>
          <span
            data-sfx="KLANG!"
            className="sfx-pop inline-block self-start rounded-sm border-2 border-[#07090E] bg-[#C6FF3D] px-3 py-1 font-display text-xl tracking-wider text-[#07090E] shadow-[4px_4px_0_#07090E] sm:self-auto"
          >
            NO MARKETING FLUFF
          </span>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {BUILD_NOTES.map((note) => (
            <article
              key={note.id}
              className="comic-border flex flex-col justify-between rounded-sm bg-[#121722] p-5"
            >
              <div>
                <div className="font-mono-spec text-[11px] font-bold uppercase tracking-wider text-[#FF6B1A]">
                  {note.issueRef}
                </div>
                <h3 className="mt-1.5 font-display text-2xl leading-tight tracking-wider text-[#F5F1E8]">
                  {note.title}
                </h3>
                <p className="mt-1 font-mono-spec text-xs text-[#00E5FF]">
                  {note.subtitle}
                </p>

                <div className="mt-4">
                  <EngineeringDiagram type={note.diagramType} />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#F5F1E8]/85">
                  {note.summary}
                </p>
              </div>

              <div className="mt-4 space-y-2 border-t border-[#242D42] pt-3">
                {note.tradeoffs.map((t, i) => (
                  <div key={i} className="grid grid-cols-1 gap-1 text-xs">
                    <div className="text-[#C6FF3D]">
                      <strong>+</strong> {t.pro}
                    </div>
                    <div className="text-[#FF2E88]">
                      <strong>−</strong> {t.con}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
