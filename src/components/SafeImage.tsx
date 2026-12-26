"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export const IMAGE_PLACEHOLDER = "/placeholder-pizza.svg";

interface SafeImageProps {
  src?: string | null;
  alt?: string;
  className?: string;
  /** Above-the-fold images (hero, details main) — preload instead of lazy-load. */
  eager?: boolean;
  /** Fill the nearest positioned parent (parent needs `relative` + a defined size/aspect). */
  fill?: boolean;
  /** Responsive sizes hint; strongly recommended with `fill`. */
  sizes?: string;
  /** Intrinsic size for non-fill images (CSS classes still control display size). */
  width?: number;
  height?: number;
}

/**
 * next/image with a guaranteed fallback: empty sources and broken remote
 * URLs (expired ImgBB links, 404s, optimizer errors) swap to the local
 * PizzaHub placeholder instead of showing a broken-image icon.
 */
export function SafeImage({
  src,
  alt = "",
  className,
  eager = false,
  fill = false,
  sizes,
  width = 800,
  height = 600,
}: SafeImageProps) {
  const [broken, setBroken] = useState(false);

  // New source (e.g. gallery switch) gets a fresh chance before falling back.
  useEffect(() => {
    setBroken(false);
  }, [src]);

  const effectiveSrc = !src || broken ? IMAGE_PLACEHOLDER : src;
  const handleError = () => {
    if (!broken) setBroken(true);
  };

  if (fill) {
    return (
      <Image
        key={effectiveSrc}
        fill
        src={effectiveSrc}
        alt={alt}
        sizes={sizes || "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
        preload={eager}
        onError={handleError}
        className={className}
      />
    );
  }

  return (
    <Image
      key={effectiveSrc}
      src={effectiveSrc}
      alt={alt}
      width={width}
      height={height}
      preload={eager}
      onError={handleError}
      className={className}
    />
  );
}
