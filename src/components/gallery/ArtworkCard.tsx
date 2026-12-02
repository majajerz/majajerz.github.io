"use client";

import Image from "next/image";
import Link from "next/link";
import type { Artwork } from "@/lib/artwork-data";

interface ArtworkCardProps {
  artwork: Artwork;
  onClick: () => void;
}

export default function ArtworkCard({ artwork, onClick }: ArtworkCardProps) {
  return (
    <article
      className="group relative cursor-pointer overflow-hidden w-full mb-4"
      onClick={artwork.caseStudyHref ? undefined : onClick}
      role={artwork.caseStudyHref ? undefined : "button"}
      tabIndex={artwork.caseStudyHref ? undefined : 0}
      onKeyDown={(e) => {
        if (!artwork.caseStudyHref && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`${artwork.videoSrc ? "Play" : "View"} ${artwork.title}`}
      style={{
        aspectRatio: `${artwork.width}/${artwork.height}`
      }}
    >
      {artwork.caseStudyHref && <Link href={artwork.caseStudyHref} className="absolute inset-0 z-10" aria-label={`View case study: ${artwork.title}`} />}
      {/* Image Container with Dynamic Aspect Ratio */}
      <div className="relative w-full h-full">
        <Image
          src={artwork.imageSrc}
          alt={artwork.title}
          fill
          // sizes="(max-width: 640px) 100vw"
          placeholder="blur"
          blurDataURL={artwork.blurDataUrl}
          className="object-cover transition-opacity duration-300"
          style={{ border: 'none', height: '100%', width: '100%' }}
        />

        {artwork.videoSrc && (
          <span className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-black shadow-sm transition-transform group-hover:scale-110 group-focus-visible:scale-110">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 translate-x-0.5">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        )}

        {/* White Overlay on Hover with Simplified Metadata */}
        <div className="absolute inset-0 bg-white/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {(artwork.title || artwork.year) && (
            <div className="absolute top-4 left-4">
              <p className="text-black text-sm font-medium">
                {[artwork.title, artwork.year].filter(Boolean).join(', ')}
              </p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
