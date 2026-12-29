"use client";

import React, { useState } from "react";
import { Menu, X, BookOpen } from "lucide-react";

interface NavbarProps {
  onOpenReader: (panelIndex?: number) => void;
  /** Prefix for homepage section links when rendered on another route, e.g. "/" */
  basePath?: string;
  readHref?: string;
  readLabel?: string;
  issueLabel?: string;
}

const NAV_LINKS = [
  { href: "#series", label: "Series" },
  { href: "#team", label: "Team" },
  { href: "#blueprint", label: "Blueprint Lab" },
  { href: "#reader", label: "Reader" },
  { href: "#timeline", label: "2026–2035" },
  { href: "/magazine/", label: "Magazine" },
  { href: "#notes", label: "Build Notes" },
  { href: "#community", label: "Community" },
];

export function Navbar({ onOpenReader, basePath = "", readHref, readLabel = "READ #3", issueLabel = "ISSUE #03 // LIVE" }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#00E5FF]/30 bg-[#0B0E14]/92 backdrop-blur-md">
      <div className="site-nav-row mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href={basePath ? "/" : "#top"}
          className="group flex items-center gap-2.5 focus-visible:outline-[#00E5FF]"
          aria-label="HUMANOID COMIC Home"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border-2 border-[#00E5FF] bg-[#171D2B] shadow-[3px_3px_0_#00E5FF]">
            <span className="h-2.5 w-5 rounded-full bg-[#00E5FF]" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="site-nav-title font-display text-xl tracking-wider text-[#F5F1E8] sm:text-2xl">
              HUMANOID <span className="text-[#00E5FF]">COMIC</span>
            </span>
            <span className="site-nav-subtitle font-mono-spec text-[10px] uppercase tracking-widest text-[#94A3B8]">
              {issueLabel}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href.startsWith("/") ? link.href : basePath + link.href}
              className="font-mono-spec text-xs font-medium uppercase tracking-wider text-[#F5F1E8]/80 transition-colors hover:text-[#00E5FF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {readHref ? (
            <a
              href={readHref}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-3 py-1.5 font-display text-base tracking-wide text-[#07090E] shadow-[3px_3px_0_#00E5FF] transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:px-4"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span className="site-nav-read-label">{readLabel}</span>
            </a>
          ) : (
          <button
            type="button"
            onClick={() => onOpenReader(0)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border-2 border-[#07090E] bg-[#FF6B1A] px-3 py-1.5 font-display text-base tracking-wide text-[#07090E] shadow-[3px_3px_0_#00E5FF] transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:px-4"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span className="site-nav-read-label">{readLabel}</span>
          </button>
          )}

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-[#242D42] bg-[#171D2B] text-[#F5F1E8] lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="border-t border-[#242D42] bg-[#0B0E14] px-4 py-3 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href.startsWith("/") ? link.href : basePath + link.href}
                onClick={() => setOpen(false)}
                className="rounded-sm border border-[#242D42] bg-[#121722] px-3 py-2 font-mono-spec text-xs uppercase tracking-wider text-[#F5F1E8] hover:border-[#00E5FF] hover:text-[#00E5FF]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
