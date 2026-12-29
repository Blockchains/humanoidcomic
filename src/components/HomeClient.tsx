"use client";

import React, { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { SeriesShelf } from "./SeriesShelf";
import { CharacterCard } from "./CharacterCard";
import { BlueprintLab } from "./BlueprintLab";
import { ComicReader } from "./ComicReader";
import { Timeline } from "./Timeline";
import { BuildNotes } from "./BuildNotes";
import { CommunityForm } from "./CommunityForm";
import { Footer } from "./Footer";
import { CurriculumSection } from "./CurriculumSection";

export function HomeClient() {
  const [activePanel, setActivePanel] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".sfx-pop").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.75, rotate: -6, opacity: 0 },
          {
            scale: 1,
            rotate: 2,
            opacity: 1,
            duration: 0.45,
            ease: "back.out(1.8)",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  const jumpToReader = (panelIndex = 0, fullscreen = false) => {
    setActivePanel(panelIndex);
    setIsFullscreen(fullscreen);
    if (!fullscreen) {
      document.getElementById("reader")?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0E14] text-[#F5F1E8]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[#00E5FF] focus:px-4 focus:py-2 focus:font-mono-spec focus:text-xs focus:font-bold focus:text-[#07090E]"
      >
        Skip to main content
      </a>

      <Navbar onOpenReader={(idx) => jumpToReader(idx ?? 0, false)} readHref="/issue-3/" />

      <main id="main-content">
        <Hero onReadIssue1={() => jumpToReader(0, false)} />
        <SeriesShelf onOpenIssue1={() => jumpToReader(0, false)} />
        <CharacterCard />
        <BlueprintLab onJumpToPanel={(idx) => jumpToReader(idx, false)} />
        <ComicReader
          issueLinks={[{ number: 1, href: "/issue-1/" }, { number: 2, href: "/issue-2/" }, { number: 3, href: "/issue-3/" }]}
          activePanel={activePanel}
          onPanelChange={setActivePanel}
          isFullscreen={isFullscreen}
          onToggleFullscreen={setIsFullscreen}
        />
        <Timeline />
        <BuildNotes />
        <CommunityForm />
        <CurriculumSection />
      </main>

      <Footer />
    </div>
  );
}
