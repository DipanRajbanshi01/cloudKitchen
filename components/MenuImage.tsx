"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

function initials(name: string): string {
  return name
    .replace(/[()]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

/**
 * Plain <img> with a warm gradient + brand-initials fallback when the
 * source 404s, so missing dev photos never show a broken-image icon.
 */
export function MenuImage({
  src,
  alt,
  className,
  rounded = "rounded-2xl",
}: {
  src: string;
  alt: string;
  className?: string;
  rounded?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-tangerine via-mustard to-tomato",
          rounded,
          className,
        )}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-3xl tracking-wider text-white/90 drop-shadow">
          {initials(alt)}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={cn("object-cover", rounded, className)}
      loading="lazy"
    />
  );
}
