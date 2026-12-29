import React from "react";

interface MathBlockProps {
  number: string;
  title: string;
  mathml: string;
  ariaLabel: string;
  variables: string;
}

/**
 * Static build-time MathML block renderer.
 * Produces 100% crawlable HTML5 MathML with horizontal scroll containment for 320px+ viewports.
 */
export function MathBlock({ number, title, mathml, ariaLabel, variables }: MathBlockProps) {
  return (
    <div className="my-6 rounded-xl border border-[#242D42] bg-[#0E131D] p-4 sm:p-5 shadow-[3px_3px_0_#07090E]">
      <div className="mb-2 flex items-center justify-between gap-2 text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
        <span className="text-[#00E5FF] font-semibold">{title}</span>
        <span className="shrink-0 rounded border border-[#242D42] bg-[#121722] px-2 py-0.5 text-[#F5F1E8]">
          Eq. ({number})
        </span>
      </div>
      <div
        className="overflow-x-auto py-2 text-[#F5F1E8] text-base sm:text-lg leading-relaxed"
        role="math"
        aria-label={ariaLabel}
        dangerouslySetInnerHTML={{
          __html: `<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">${mathml}</math>`,
        }}
      />
      <p className="mt-2 border-t border-[#1E2638] pt-2 text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
        {variables}
      </p>
    </div>
  );
}
