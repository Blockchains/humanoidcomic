"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export function Footer() {
  const [visits, setVisits] = useState<number | null>(null);

  useEffect(() => {
    const key = "hc_abacus_hit_v1";
    let alreadyHit = false;
    try {
      alreadyHit = sessionStorage.getItem(key) === "1";
    } catch {
      // ignore
    }

    const endpoint = alreadyHit
      ? "https://abacus.jasoncameron.dev/get/humanoidcomic.com/alltime"
      : "https://abacus.jasoncameron.dev/hit/humanoidcomic.com/alltime";

    fetch(endpoint)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data.value === "number") {
          setVisits(data.value);
          if (!alreadyHit) {
            try {
              sessionStorage.setItem(key, "1");
            } catch {
              // ignore
            }
          }
        }
      })
      .catch(() => {
        // leave null on offline/blocked
      });
  }, []);

  return (
    <footer className="bg-[#07090E] py-10 text-[#94A3B8]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="font-display text-2xl tracking-wider text-[#F5F1E8]">
            HUMANOID <span className="text-[#00E5FF]">COMIC</span>
          </div>
          <p className="mt-1 font-mono-spec text-xs text-[#F5F1E8]/80">
            Made by builders, for builders.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-4 font-mono-spec text-xs uppercase" aria-label="Footer navigation">
          <Link href="/magazine/" className="hover:text-[#00E5FF]">
            Magazine
          </Link>
          <Link href="/learn/" className="hover:text-[#00E5FF]">
            Learn
          </Link>
          <Link href="/glossary/" className="hover:text-[#00E5FF]">
            Glossary
          </Link>
          <Link href="/references/" className="hover:text-[#00E5FF]">
            References
          </Link>
          <Link href="/press/" className="hover:text-[#00E5FF]">
            Press Kit
          </Link>
          <Link href="/license/" className="hover:text-[#00E5FF]">
            License
          </Link>
          <Link href="/accessibility/" className="hover:text-[#00E5FF]">
            Accessibility
          </Link>
          <a href="/feed.xml" className="hover:text-[#00E5FF]">
            RSS
          </a>
        </nav>

        <div className="flex items-center gap-3 font-mono-spec text-xs">
          <span
            id="visitor-counter"
            className="rounded-xs border border-[#242D42] bg-[#121722] px-2.5 py-1 text-[#00E5FF]"
            aria-label="Total site visits"
          >
            Visits: {visits !== null ? visits.toLocaleString() : "—"}
          </span>
          <span className="text-[11px] text-[#94A3B8]">© 2026 HumanoidComic.com</span>
        </div>
      </div>
    </footer>
  );
}
