"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Bookmark,
  BookmarkCheck,
  Code2,
  Sun,
  Moon,
  Maximize2,
  Minimize2,
  FileText,
  ExternalLink,
  LayoutGrid,
  Columns,
} from "lucide-react";
import issue1Data from "../../content/issues/issue-1.json";
import issue2Data from "../../content/issues/issue-2.json";
import issue3Data from "../../content/issues/issue-3.json";
import { Picture, imageDimensions } from "./Picture";

export interface ReaderIssueLink {
  number: number;
  href: string;
}

interface ComicReaderProps {
  issueNumber?: 1 | 2 | 3;
  issueLinks?: ReaderIssueLink[];
  activePanel: number;
  onPanelChange: (index: number) => void;
  isFullscreen: boolean;
  onToggleFullscreen: (val: boolean) => void;
  /** Eager-load the first panel image when the reader is the page's main content. */
  priorityFirstPanel?: boolean;
}

const SFX_COLORS: Record<string, string> = {
  cyan: "bg-[#00E5FF] text-[#07090E]",
  orange: "bg-[#FF6B1A] text-[#07090E]",
  lime: "bg-[#C6FF3D] text-[#07090E]",
  magenta: "bg-[#FF2E88] text-[#F5F1E8]",
};

export function ComicReader({
  issueNumber = 1,
  issueLinks,
  activePanel,
  onPanelChange,
  isFullscreen,
  onToggleFullscreen,
  priorityFirstPanel = false,
}: ComicReaderProps) {
  const issueData = issueNumber === 3 ? issue3Data : issueNumber === 2 ? issue2Data : issue1Data;
  const panels = issueData.panels as (typeof issue1Data.panels[number] & {
    lesson?: string;
    nextIssue?: { label: string; href: string };
  })[];
  const total = panels.length;
  const panel = panels[Math.max(0, Math.min(activePanel, total - 1))];

  const [devMode, setDevMode] = useState(false);
  const [lightPage, setLightPage] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [viewMode, setViewMode] = useState<"guided" | "grid">("guided");
  const bookmarkKey = issueNumber === 1 ? "hc_bookmarks" : `hc_bookmarks_issue${issueNumber}`;
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const touchStartX = useRef<number | null>(null);
  const readerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = document.querySelector("header");
    const row = header?.firstElementChild as HTMLElement | null;
    const reader = readerRef.current;
    if (!header || !row || !reader) return;
    const update = () => {
      const border = parseFloat(getComputedStyle(header).borderBottomWidth) || 0;
      reader.style.setProperty("--reader-header", row.getBoundingClientRect().height + border + "px");
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(row);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(bookmarkKey);
      if (saved) setBookmarks(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleBookmark = (idx: number) => {
    setBookmarks((prev) => {
      const next = prev.includes(idx)
        ? prev.filter((i) => i !== idx)
        : [...prev, idx].sort((a, b) => a - b);
      try {
        localStorage.setItem(bookmarkKey, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const goPrev = () => onPanelChange(Math.max(0, activePanel - 1));
  const goNext = () => onPanelChange(Math.min(total - 1, activePanel + 1));

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") {
        onPanelChange(Math.min(total - 1, activePanel + 1));
      } else if (e.key === "ArrowLeft") {
        onPanelChange(Math.max(0, activePanel - 1));
      } else if (e.key === "Escape" && isFullscreen) {
        onToggleFullscreen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePanel, total, isFullscreen, onPanelChange, onToggleFullscreen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (delta < -45) goNext();
    if (delta > 45) goPrev();
  };

  const isBookmarked = bookmarks.includes(activePanel);
  const progressPct = Math.round(((activePanel + 1) / total) * 100);

  const pageBg = lightPage
    ? "bg-[#F5F1E8] text-[#0B0E14] halftone-paper"
    : "bg-[#121722] text-[#F5F1E8]";

  const wrapperClass = isFullscreen
    ? "fixed inset-0 z-50 overflow-y-auto bg-[#0B0E14] p-3 sm:p-6"
    : "relative border-b-4 border-[#07090E] bg-[#0B0E14] py-16 sm:py-20";

  return (
    <section
      ref={readerRef}
      id="reader"
      data-view={viewMode}
      data-fullscreen={isFullscreen ? "true" : "false"}
      aria-label={`Issue ${issueNumber} Comic Reader`}
      className={wrapperClass}
    >
      <div className="reader-inner mx-auto max-w-6xl px-1 sm:px-6">
        {/* Header + Controls */}
        <div className="reader-toolbar flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="reader-heading">
            <span className="reader-kicker font-mono-spec text-xs font-bold uppercase tracking-widest text-[#C6FF3D]">
              04 // COMIC READER — ISSUE #{issueNumber}: {issueData.title.toUpperCase()}
            </span>
            <h2 className="mt-1 font-display text-3xl tracking-wider text-[#F5F1E8] sm:text-5xl">
              <span className="reader-title-full">PANEL {panel.number} OF {total}</span>
              <span className="reader-title-short" aria-hidden="true">{panel.number}/{total}</span>
            </h2>
          </div>

          <div className="reader-tools flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setDevMode((v) => !v)}
              aria-pressed={devMode}
              aria-label="Dev Mode"
              title="Dev Mode"
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm border-2 px-3 py-1.5 font-mono-spec text-xs font-bold uppercase transition-colors ${
                devMode
                  ? "border-[#07090E] bg-[#00E5FF] text-[#07090E]"
                  : "border-[#00E5FF]/60 bg-[#171D2B] text-[#00E5FF] hover:bg-[#00E5FF]/15"
              }`}
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              Dev Mode: {devMode ? "ON" : "OFF"}
            </button>

            <button
              type="button"
              onClick={() => setLightPage((v) => !v)}
              aria-pressed={lightPage}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[#242D42] bg-[#171D2B] px-3 py-1.5 font-mono-spec text-xs uppercase text-[#F5F1E8] hover:border-[#00E5FF]"
              aria-label={lightPage ? "Switch to dark page" : "Switch to light paper page"}
            >
              {lightPage ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              {lightPage ? "Dark" : "Paper"}
            </button>

            <button
              type="button"
              onClick={() => setViewMode((v) => (v === "guided" ? "grid" : "guided"))}
              aria-label={viewMode === "guided" ? "All 12 panels" : "Guided view"}
              title={viewMode === "guided" ? "All 12 panels" : "Guided view"}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[#242D42] bg-[#171D2B] px-3 py-1.5 font-mono-spec text-xs uppercase text-[#F5F1E8] hover:border-[#00E5FF]"
            >
              {viewMode === "guided" ? (
                <>
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                  All 12
                </>
              ) : (
                <>
                  <Columns className="h-4 w-4" aria-hidden="true" />
                  Guided
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleBookmark(activePanel)}
              aria-pressed={isBookmarked}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono-spec text-xs uppercase ${
                isBookmarked
                  ? "border-[#C6FF3D] bg-[#C6FF3D]/15 text-[#C6FF3D]"
                  : "border-[#242D42] bg-[#171D2B] text-[#F5F1E8] hover:border-[#C6FF3D]"
              }`}
              aria-label={isBookmarked ? "Remove panel bookmark" : "Bookmark this panel"}
            >
              {isBookmarked ? (
                <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Bookmark className="h-4 w-4" aria-hidden="true" />
              )}
              Save
            </button>

            <button
              type="button"
              onClick={() => onToggleFullscreen(!isFullscreen)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[#242D42] bg-[#171D2B] px-3 py-1.5 font-mono-spec text-xs uppercase text-[#F5F1E8] hover:border-[#FF6B1A]"
              aria-label={isFullscreen ? "Exit fullscreen reader" : "Open fullscreen reader"}
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              {isFullscreen ? "Close" : "Full"}
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="reader-progress mt-4">
          <div className="reader-progress-label flex items-center justify-between font-mono-spec text-[11px] text-[#94A3B8]">
            <span>PROGRESS // {progressPct}%</span>
            <span className={bookmarks.length > 0 ? "" : "reader-keys-hint"}>
              {bookmarks.length > 0
                ? `BOOKMARKS: ${bookmarks.map((b) => "#" + (b + 1)).join(", ")}`
                : "USE ← / → KEYS OR SWIPE"}
            </span>
          </div>
          <div
            className="mt-1.5 h-2.5 w-full overflow-hidden rounded-xs border border-[#242D42] bg-[#171D2B]"
            role="progressbar"
            aria-valuenow={panel.number}
            aria-valuemin={1}
            aria-valuemax={total}
            aria-label="Comic reading progress"
          >
            <div
              className="h-full bg-gradient-to-r from-[#00E5FF] via-[#C6FF3D] to-[#FF6B1A] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {issueLinks && issueLinks.length > 1 && (
        <nav className="reader-issues" aria-label="Choose issue">
          {issueLinks.map((l) => (
            <a
              key={l.number}
              href={l.href}
              aria-current={l.number === issueNumber ? "page" : undefined}
              className={`reader-issue-link rounded-xs border px-2 py-0.5 font-mono-spec text-[11px] font-bold uppercase ${
                l.number === issueNumber
                  ? "border-[#07090E] bg-[#FF6B1A] text-[#07090E]"
                  : "border-[#242D42] bg-[#171D2B] text-[#F5F1E8] hover:border-[#00E5FF]"
              }`}
            >
              Issue #{l.number}
            </a>
          ))}
        </nav>
        )}

        {viewMode === "guided" ? (
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className={`reader-page comic-border mt-5 rounded-sm p-3 transition-colors sm:p-5 ${pageBg}`}
          >
            {/* Panel Canvas with Real HTML Speech Balloons & SFX */}
            <div
              className="reader-canvas relative overflow-hidden rounded-xs border-3 border-[#07090E] bg-[#07090E]"
              data-portrait={(imageDimensions(panel.image)?.[1] ?? 0) > (imageDimensions(panel.image)?.[0] ?? 1) ? "true" : "false"}
              style={{ "--reader-ratio": imageDimensions(panel.image)?.join(" / ") ?? "16 / 9" } as React.CSSProperties}
              onLoadCapture={(e) => {
                const img = e.target;
                if (img instanceof HTMLImageElement && img.naturalWidth && img.naturalHeight) {
                  e.currentTarget.style.setProperty("--reader-ratio", img.naturalWidth + " / " + img.naturalHeight);
                }
              }}
            >
              <Picture
                base={panel.image}
                alt={panel.alt}
                sizes="(max-width: 768px) 100vw, 1100px"
                priority={priorityFirstPanel && activePanel === 0}
                className="reader-image block max-h-[60vh] w-full object-cover"
              />

              {/* SFX Badge */}
              {panel.nextIssue ? (
                <a
                  href={panel.nextIssue.href}
                  className={`reader-sfx reader-sfx-link absolute top-3 right-3 rotate-2 rounded-xs border-2 border-[#07090E] px-2.5 py-0.5 font-display text-xl tracking-wider shadow-[3px_3px_0_#07090E] hover:brightness-110 sm:text-2xl ${
                    SFX_COLORS[panel.sfxTone] ?? SFX_COLORS.cyan
                  }`}
                >
                  {panel.nextIssue.label}
                </a>
              ) : (
              <div
                className={`reader-sfx pointer-events-none absolute top-3 right-3 rotate-2 rounded-xs border-2 border-[#07090E] px-2.5 py-0.5 font-display text-xl tracking-wider shadow-[3px_3px_0_#07090E] sm:text-2xl ${
                  SFX_COLORS[panel.sfxTone] ?? SFX_COLORS.cyan
                }`}
              >
                {panel.sfx}
              </div>
              )}

              {/* Panel Number Stamp */}
              <div className="reader-stamp pointer-events-none absolute top-3 left-3 rounded-xs border-2 border-[#07090E] bg-[#F5F1E8] px-2 py-0.5 font-mono-spec text-xs font-bold text-[#07090E]">
                P{String(panel.number).padStart(2, "0")}
              </div>

              {/* Dev Mode Blueprint Overlay Banner */}
              {devMode && (
                <div tabIndex={0} className="reader-dev absolute inset-x-0 bottom-0 border-t-2 border-[#00E5FF] bg-[#0B0E14]/94 p-3.5 text-[#F5F1E8] backdrop-blur-sm sm:p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-spec text-xs font-bold uppercase tracking-wider text-[#00E5FF]">
                      DEV MODE // {panel.devNote.title}
                    </span>
                    <a
                      href={panel.devNote.reading.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-spec text-[11px] text-[#C6FF3D] underline underline-offset-2 hover:text-[#00E5FF]"
                    >
                      {panel.devNote.reading.label}
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5F1E8]/90 sm:text-sm">
                    {panel.devNote.summary}
                  </p>
                  <p className="mt-1.5 font-mono-spec text-[11px] text-[#FF6B1A]">
                    TRADE-OFF: {panel.devNote.tradeoff}
                  </p>
                </div>
              )}
            </div>

            {/* Dialogue Speech Balloons Row (crisp, never obscured on 320px phones!) */}
            <div className="reader-dialogue mt-4 grid gap-3 sm:grid-cols-2">
              {panel.balloons.map((b, idx) => {
                const isRobot = b.style === "robot";
                const isShout = b.style === "shout";
                return (
                  <div
                    key={idx}
                    className={`speech-balloon rounded-md px-4 py-3 ${
                      isRobot
                        ? "bg-[#0B0E14] text-[#00E5FF]"
                        : isShout
                          ? "bg-[#FF2E88] text-[#F5F1E8]"
                          : "bg-[#F5F1E8] text-[#07090E]"
                    }`}
                  >
                    <div
                      className={`font-mono-spec text-[11px] font-bold uppercase tracking-wider ${
                        isRobot
                          ? "text-[#C6FF3D]"
                          : isShout
                            ? "text-[#F5F1E8]"
                            : "text-[#FF6B1A]"
                      }`}
                    >
                      {b.speaker}
                    </div>
                    <p
                      className={`mt-1 leading-snug ${
                        isRobot
                          ? "font-mono-spec text-sm"
                          : "font-balloon text-lg sm:text-xl"
                      }`}
                    >
                      {b.text}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Navigation + Transcript Footer */}
            <div className="reader-nav mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-current/15 pt-4">
              <button
                type="button"
                onClick={goPrev}
                disabled={activePanel === 0}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#00E5FF] px-4 py-2 font-display text-xl tracking-wider text-[#07090E] shadow-[3px_3px_0_#07090E] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                Prev
              </button>

              <button
                type="button"
                onClick={() => setShowTranscript((v) => !v)}
                aria-expanded={showTranscript}
                aria-label={showTranscript ? "Hide Transcript" : "Panel Transcript"}
                title={showTranscript ? "Hide Transcript" : "Panel Transcript"}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-current/30 px-3 py-1.5 font-mono-spec text-xs uppercase hover:border-[#00E5FF]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="reader-transcript-label">{showTranscript ? "Hide Transcript" : "Panel Transcript"}</span>
              </button>

              <button
                type="button"
                onClick={goNext}
                disabled={activePanel === total - 1}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-4 py-2 font-display text-xl tracking-wider text-[#07090E] shadow-[3px_3px_0_#07090E] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {showTranscript && (
              <div tabIndex={0} className="reader-transcript mt-3 rounded-sm border border-current/20 bg-black/20 p-3 text-xs leading-relaxed">
                <strong className="font-mono-spec uppercase text-[#00E5FF]">
                  Accessible Transcript (Panel {panel.number}):{" "}
                </strong>
                {panel.transcript}
                {panel.lesson && (
                  <p className="mt-2">
                    <strong className="font-mono-spec uppercase text-[#FF6B1A]">Lesson: </strong>
                    {panel.lesson}
                  </p>
                )}
              </div>
            )}

            {/* Panel Scrubber */}
            <div
              className="reader-scrubber mt-4 flex flex-wrap gap-1.5"
              role="tablist"
              aria-label="Jump to panel"
            >
              {panels.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activePanel}
                  onClick={() => onPanelChange(idx)}
                  className={`h-8 min-w-[2.25rem] cursor-pointer rounded-xs border font-mono-spec text-xs font-bold transition-colors ${
                    idx === activePanel
                      ? "border-[#07090E] bg-[#FF6B1A] text-[#07090E]"
                      : bookmarks.includes(idx)
                        ? "border-[#C6FF3D] bg-[#0B0E14] text-[#C6FF3D]"
                        : "border-[#242D42] bg-[#0B0E14] text-[#94A3B8] hover:border-[#00E5FF] hover:text-[#F5F1E8]"
                  }`}
                >
                  {p.number}
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* All 12 Panels Grid Overview */
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {panels.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  onPanelChange(idx);
                  setViewMode("guided");
                }}
                className="comic-border group cursor-pointer overflow-hidden rounded-sm bg-[#121722] text-left transition-transform hover:-translate-y-1"
              >
                <div className="relative h-44 w-full overflow-hidden border-b-2 border-[#07090E]">
                  <Picture
                    base={p.image}
                    alt={p.alt}
                    sizes="(max-width: 640px) 100vw, 380px"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-2 left-2 rounded-xs border border-[#07090E] bg-[#F5F1E8] px-1.5 py-0.5 font-mono-spec text-[11px] font-bold text-[#07090E]">
                    #{p.number}
                  </span>
                </div>
                <div className="p-3">
                  <div className="font-mono-spec text-[11px] font-bold uppercase text-[#00E5FF]">
                    {p.devNote.title}
                  </div>
                  <p className="mt-1 line-clamp-2 font-balloon text-base text-[#F5F1E8]/90">
                    &ldquo;{p.balloons[0]?.text}&rdquo;
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
