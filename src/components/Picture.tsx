import React from "react";

interface PictureProps {
  /** Base path without extension, e.g. "/art/p01-cover-issue1" */
  base: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

const PORTRAIT_ART = new Set<string>(["/art/p03-hand-closeup","/art/p04-exploded-view","/art/p05-sim2real-split","/art/p06-fleet-control","/art/p11-char-ada","/art/p11-char-kenji","/art/p11-char-leo","/art/p11-char-ori","/art/p11-char-priya","/art/p11-char-sam"]);

export function imageDimensions(base: string): [number, number] | undefined {
  if (PORTRAIT_ART.has(base) || (base.startsWith("/art/i2-panel-") || base.startsWith("/art/i3-panel-"))) return [864, 1152];
  if (/^\/art\/(i1-panel-|p01-cover-issue1$|p02-walking-breakthrough$|p07-failure-thermal$|p08-design-studio$|p09-home-future$|p10-factory-future$|t-2031-autonomy$)/.test(base)) return [1280, 720];
  return undefined;
}

export function Picture({
  base,
  alt,
  className = "",
  sizes = "(max-width: 640px) 100vw, 1280px",
  priority = false,
  width,
  height,
}: PictureProps) {
  const known = imageDimensions(base);
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={`${base}-640.avif 640w, ${base}.avif 1280w`}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={`${base}-640.webp 640w, ${base}.webp 1280w`}
        sizes={sizes}
      />
      <img
        src={`${base}.jpg`}
        alt={alt}
        width={width ?? known?.[0]}
        height={height ?? known?.[1]}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={className}
      />
    </picture>
  );
}
