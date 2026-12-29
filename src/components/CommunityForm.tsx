"use client";

import React, { useEffect, useState } from "react";
import { Send, Vote, Rss, Flame, CheckCircle2, MessageSquare } from "lucide-react";
import { FAIL_OF_MONTH, NEXT_ARC_OPTIONS } from "@/data/site";
import { Picture } from "./Picture";

const REPO_ISSUES_URL = "https://github.com/Blockchains/humanoidcomic/issues/new";

export function CommunityForm() {
  // Panel Idea Form
  const [ideaTitle, setIdeaTitle] = useState("");
  const [ideaDiscipline, setIdeaDiscipline] = useState("Mechatronics & Actuators");
  const [ideaDetails, setIdeaDetails] = useState("");
  const [ideaReadyUrl, setIdeaReadyUrl] = useState<string | null>(null);

  // Next Arc Vote (stored honestly in localStorage, no fake totals)
  const [selectedArc, setSelectedArc] = useState<string | null>(null);

  // Newsletter / Build Crew signup
  const [crewEmail, setCrewEmail] = useState("");
  const [crewRole, setCrewRole] = useState("Robotics / Controls Engineer");
  const [crewJoined, setCrewJoined] = useState(false);

  useEffect(() => {
    try {
      const savedVote = localStorage.getItem("hc_next_arc_vote");
      if (savedVote) setSelectedArc(savedVote);
    } catch {
      // ignore
    }
  }, []);

  const handleIdeaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ideaTitle.trim() || !ideaDetails.trim()) return;
    const title = `[Panel Idea] ${ideaTitle.trim()}`;
    const body = `Discipline: ${ideaDiscipline}\n\nPanel / Failure Idea:\n${ideaDetails.trim()}\n\nSubmitted from humanoidcomic.com`;
    const url = `${REPO_ISSUES_URL}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
    setIdeaReadyUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleVote = (arcId: string) => {
    setSelectedArc(arcId);
    try {
      localStorage.setItem("hc_next_arc_vote", arcId);
    } catch {
      // ignore
    }
  };

  const handleCrewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!crewEmail.trim()) return;
    setCrewJoined(true);
    const title = `[Build Crew] Issue Release Alerts`;
    const body = `Role: ${crewRole}\nContact: ${crewEmail.trim()}\n\nPlease notify me when Issue #2: Hands Down drops.`;
    const url = `${REPO_ISSUES_URL}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const chosenArcObj = NEXT_ARC_OPTIONS.find((a) => a.id === selectedArc);

  return (
    <section
      id="community"
      className="relative border-b-4 border-[#07090E] bg-[#121722] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-spec text-xs font-bold uppercase tracking-widest text-[#C6FF3D]">
              07 // COMMUNITY &amp; CONTRIBUTE
            </span>
            <h2 className="mt-1 font-display text-4xl tracking-wider text-[#F5F1E8] sm:text-5xl">
              JOIN THE BUILD CREW
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="/feed.xml"
              className="inline-flex items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-3.5 py-2 font-mono-spec text-xs font-bold uppercase text-[#07090E] shadow-[3px_3px_0_#07090E] hover:bg-[#C6FF3D]"
            >
              <Rss className="h-4 w-4" aria-hidden="true" />
              RSS Feed (/feed.xml)
            </a>
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#242D42] bg-[#0B0E14] px-3.5 py-2 font-mono-spec text-xs uppercase text-[#94A3B8]">
              <MessageSquare className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
              Discord Coming Soon
            </span>
          </div>
        </div>

        {/* Forms + Poll Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Submit a Panel Idea */}
          <form
            onSubmit={handleIdeaSubmit}
            className="comic-border rounded-sm bg-[#0B0E14] p-5 lg:col-span-5"
          >
            <div className="font-mono-spec text-xs font-bold uppercase tracking-wider text-[#00E5FF]">
              PITCH A REAL LAB STORY
            </div>
            <h3 className="mt-1 font-display text-3xl tracking-wider text-[#F5F1E8]">
              SUBMIT A PANEL IDEA
            </h3>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Opens a prefilled GitHub issue on our public repo so the whole crew can discuss it.
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <label htmlFor="idea-title" className="block font-mono-spec text-[11px] uppercase text-[#F5F1E8]">
                  Panel Title
                </label>
                <input
                  id="idea-title"
                  type="text"
                  required
                  value={ideaTitle}
                  onChange={(e) => setIdeaTitle(e.target.value)}
                  placeholder="e.g. CAN bus termination resistor missing on Day 1"
                  className="mt-1 w-full rounded-xs border border-[#242D42] bg-[#121722] px-3 py-2 text-sm text-[#F5F1E8] placeholder:text-[#94A3B8]/60"
                />
              </div>

              <div>
                <label htmlFor="idea-discipline" className="block font-mono-spec text-[11px] uppercase text-[#F5F1E8]">
                  Subsystem
                </label>
                <select
                  id="idea-discipline"
                  value={ideaDiscipline}
                  onChange={(e) => setIdeaDiscipline(e.target.value)}
                  className="mt-1 w-full rounded-xs border border-[#242D42] bg-[#121722] px-3 py-2 text-sm text-[#F5F1E8]"
                >
                  <option>Mechatronics &amp; Actuators</option>
                  <option>Controls &amp; RL</option>
                  <option>Perception &amp; Foundation Models</option>
                  <option>Industrial Design</option>
                  <option>Embedded &amp; Power</option>
                </select>
              </div>

              <div>
                <label htmlFor="idea-details" className="block font-mono-spec text-[11px] uppercase text-[#F5F1E8]">
                  What happened &amp; the engineering trade-off
                </label>
                <textarea
                  id="idea-details"
                  required
                  rows={3}
                  value={ideaDetails}
                  onChange={(e) => setIdeaDetails(e.target.value)}
                  placeholder="Describe the scene, the punchline, and what builders should learn from it..."
                  className="mt-1 w-full rounded-xs border border-[#242D42] bg-[#121722] px-3 py-2 text-sm text-[#F5F1E8] placeholder:text-[#94A3B8]/60"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm border-2 border-[#07090E] bg-[#00E5FF] px-4 py-2.5 font-display text-xl tracking-wider text-[#07090E] shadow-[4px_4px_0_#07090E] hover:bg-[#C6FF3D]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Open Prefilled GitHub Issue
              </button>

              {ideaReadyUrl && (
                <p className="font-mono-spec text-[11px] text-[#C6FF3D]">
                  Ready! If a new tab did not open,{" "}
                  <a href={ideaReadyUrl} target="_blank" rel="noopener noreferrer" className="underline">
                    click here to submit your panel idea
                  </a>
                  .
                </p>
              )}
            </div>
          </form>

          {/* Vote on Next Arc */}
          <div className="comic-border rounded-sm bg-[#0B0E14] p-5 lg:col-span-4">
            <div className="flex items-center gap-1.5 font-mono-spec text-xs font-bold uppercase tracking-wider text-[#FF6B1A]">
              <Vote className="h-4 w-4" aria-hidden="true" />
              READER POLL
            </div>
            <h3 className="mt-1 font-display text-3xl tracking-wider text-[#F5F1E8]">
              VOTE ON NEXT ARC
            </h3>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Saved locally in your browser (we never invent fake totals). You can also post your vote to GitHub.
            </p>

            <div className="mt-4 space-y-2.5" role="radiogroup" aria-label="Vote on the next story arc">
              {NEXT_ARC_OPTIONS.map((arc) => {
                const picked = selectedArc === arc.id;
                return (
                  <button
                    key={arc.id}
                    type="button"
                    role="radio"
                    aria-checked={picked}
                    onClick={() => handleVote(arc.id)}
                    className={`w-full cursor-pointer rounded-xs border p-3 text-left transition-colors ${
                      picked
                        ? "border-[#C6FF3D] bg-[#C6FF3D]/12 text-[#F5F1E8]"
                        : "border-[#242D42] bg-[#121722] text-[#F5F1E8]/85 hover:border-[#00E5FF]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-spec text-xs font-bold text-[#F5F1E8]">
                        {arc.label}
                      </span>
                      {picked && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C6FF3D]" aria-hidden="true" />
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[#94A3B8]">{arc.detail}</p>
                  </button>
                );
              })}
            </div>

            {chosenArcObj && (
              <div className="mt-3 rounded-xs border border-[#C6FF3D]/40 bg-[#121722] p-2.5 font-mono-spec text-[11px] text-[#C6FF3D]">
                Your vote recorded: <strong>{chosenArcObj.label}</strong>.{" "}
                <a
                  href={`${REPO_ISSUES_URL}?title=${encodeURIComponent("[Arc Vote] " + chosenArcObj.label)}&body=${encodeURIComponent("Voting for next arc: " + chosenArcObj.label)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00E5FF] underline"
                >
                  Log publicly on GitHub →
                </a>
              </div>
            )}
          </div>

          {/* Newsletter / Build Crew */}
          <form
            onSubmit={handleCrewSubmit}
            className="comic-border-orange flex flex-col justify-between rounded-sm bg-[#0B0E14] p-5 lg:col-span-3"
          >
            <div>
              <div className="font-mono-spec text-xs font-bold uppercase tracking-wider text-[#C6FF3D]">
                RELEASE ALERTS
              </div>
              <h3 className="mt-1 font-display text-3xl tracking-wider text-[#F5F1E8]">
                BUILD CREW DISPATCH
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                Get pinged when Issue #2: Hands Down drops. Zero spam—or subscribe straight via{" "}
                <a href="/feed.xml" className="text-[#00E5FF] underline">
                  RSS
                </a>
                .
              </p>

              <div className="mt-4 space-y-3">
                <div>
                  <label htmlFor="crew-email" className="block font-mono-spec text-[11px] uppercase text-[#F5F1E8]">
                    Email or GitHub Handle
                  </label>
                  <input
                    id="crew-email"
                    type="text"
                    required
                    value={crewEmail}
                    onChange={(e) => setCrewEmail(e.target.value)}
                    placeholder="you@lab.org or @handle"
                    className="mt-1 w-full rounded-xs border border-[#242D42] bg-[#121722] px-3 py-2 text-sm text-[#F5F1E8] placeholder:text-[#94A3B8]/60"
                  />
                </div>
                <div>
                  <label htmlFor="crew-role" className="block font-mono-spec text-[11px] uppercase text-[#F5F1E8]">
                    What You Build
                  </label>
                  <input
                    id="crew-role"
                    type="text"
                    value={crewRole}
                    onChange={(e) => setCrewRole(e.target.value)}
                    placeholder="e.g. Actuators, RL, Embedded"
                    className="mt-1 w-full rounded-xs border border-[#242D42] bg-[#121722] px-3 py-2 text-sm text-[#F5F1E8] placeholder:text-[#94A3B8]/60"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4">
              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-4 py-2.5 font-display text-xl tracking-wider text-[#07090E] shadow-[4px_4px_0_#07090E] hover:bg-[#C6FF3D]"
              >
                Join Build Crew
              </button>
              {crewJoined && (
                <p className="mt-2 font-mono-spec text-[11px] text-[#C6FF3D]">
                  Prefilled signup opened on GitHub Issues!
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Fail of the Month Gallery */}
        <div className="mt-12">
          <div className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-[#FF2E88]" aria-hidden="true" />
            <h3 className="font-display text-3xl tracking-wider text-[#F5F1E8]">
              FAIL OF THE MONTH GALLERY
            </h3>
          </div>
          <div className="mt-4 grid gap-5 md:grid-cols-3">
            {FAIL_OF_MONTH.map((fail) => (
              <article
                key={fail.id}
                className="comic-border overflow-hidden rounded-sm bg-[#0B0E14]"
              >
                <div className="relative h-44 w-full overflow-hidden border-b-2 border-[#07090E]">
                  <Picture
                    base={fail.image}
                    alt={fail.alt}
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-xs border border-[#07090E] bg-[#FF2E88] px-2 py-0.5 font-mono-spec text-[10px] font-bold uppercase text-[#F5F1E8]">
                    {fail.code} // {fail.subsystem}
                  </span>
                </div>
                <div className="p-4">
                  <h4 className="font-display text-2xl tracking-wider text-[#F5F1E8]">
                    {fail.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5F1E8]/85">
                    {fail.whatHappened}
                  </p>
                  <p className="mt-2.5 border-t border-[#242D42] pt-2 font-mono-spec text-[11px] text-[#00E5FF]">
                    LESSON: {fail.lesson}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
