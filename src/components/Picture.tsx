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

export function Picture({
  base,
  alt,
  className = "",
  sizes = "(max-width: 640px) 100vw, 1280px",
  priority = false,
  width,
  height,
}: PictureProps) {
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
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={className}
      />
    </picture>
  );
}
