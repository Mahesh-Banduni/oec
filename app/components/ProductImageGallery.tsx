"use client";

import { useEffect, useRef, useState } from "react";

export type ProductGalleryMedia =
  | string
  | {
      src: string;
      type?: "image" | "video";
      poster?: string;
      alt?: string;
    };

type ProductImageGalleryProps = {
  images: ProductGalleryMedia[];
  alt: string;
};

function getMedia(item: ProductGalleryMedia) {
  const src = typeof item === "string" ? item : item.src;
  const type =
    typeof item !== "string" && item.type
      ? item.type
      : /\.(mp4|webm|ogg)(?:$|[?#])/i.test(src)
        ? "video"
        : "image";

  return {
    src,
    type,
    poster: typeof item === "string" ? undefined : item.poster,
    alt: typeof item === "string" ? undefined : item.alt,
  };
}

function PlayIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M8 5.5v13l10-6.5-10-6.5Z" />
    </svg>
  );
}

export default function ProductImageGallery({ images, alt }: ProductImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const mainVideoRef = useRef<HTMLVideoElement>(null);
  const mediaItems = images.map(getMedia);
  const mediaCount = mediaItems.length;
  const visibleMedia = mediaItems.slice(0, 3);
  const remainingCount = mediaItems.length - visibleMedia.length;
  const activeMedia = mediaItems[selectedIndex];

  useEffect(() => {
    if (!isOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    mainVideoRef.current?.pause();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
      if (event.key === "ArrowLeft") {
        setSelectedIndex((index) => (index - 1 + mediaCount) % mediaCount);
      }
      if (event.key === "ArrowRight") {
        setSelectedIndex((index) => (index + 1) % mediaCount);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
    };
  }, [mediaCount, isOpen]);

  const showPrevious = () => {
    setSelectedIndex((index) => (index - 1 + mediaItems.length) % mediaItems.length);
  };

  const showNext = () => {
    setSelectedIndex((index) => (index + 1) % mediaItems.length);
  };

  const renderThumbnail = (
    item: ReturnType<typeof getMedia>,
    index: number,
    compact = false
  ) =>
    item.type === "video" ? (
      <>
        <video
          src={item.src}
          muted
          playsInline
          preload="metadata"
          onLoadedMetadata={(event) => {
            const video = event.currentTarget;
            if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA && video.duration > 0) {
              video.currentTime = Math.min(0.1, video.duration);
            }
          }}
          aria-hidden="true"
          className={`pointer-events-none w-full object-cover ${
            compact ? "h-full" : "aspect-[4/3]"
          }`}
        />
        <span className="absolute inset-0 flex items-center justify-center bg-black/20 text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black/60 shadow-md">
            <PlayIcon />
          </span>
        </span>
      </>
    ) : (
      <img
        src={item.src}
        alt={item.alt ?? `${alt}, thumbnail ${index + 1}`}
        className={`w-full object-cover ${compact ? "h-full" : "aspect-[4/3]"}`}
      />
    );

  return (
    <>
      <div className="flex flex-col gap-scale-sm-4">
        {activeMedia.type === "video" ? (
          <video
            ref={mainVideoRef}
            key={activeMedia.src}
            src={activeMedia.src}
            poster={activeMedia.poster}
            controls
            playsInline
            preload="metadata"
            aria-label={`${alt}, video ${selectedIndex + 1}`}
            className="aspect-[4/3] w-full rounded-md border border-outline-variant! bg-surface-container object-cover"
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label={`Open image gallery for ${alt}, image ${selectedIndex + 1} of ${mediaItems.length}`}
            className="w-full cursor-zoom-in overflow-hidden rounded-md border border-outline-variant! bg-surface-container"
          >
            <img
              src={activeMedia.src}
              alt={activeMedia.alt ?? `${alt}, image ${selectedIndex + 1}`}
              className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.025]"
            />
          </button>
        )}

        {visibleMedia.length > 0 && (
          <div className="grid grid-cols-3 gap-scale-sm-4">
            {visibleMedia.map((item, index) => {
              const isOverflowTile = remainingCount > 0 && index === visibleMedia.length - 1;

              return (
                <button
                  type="button"
                  key={`${item.src}-${index}`}
                  onClick={() => {
                    setSelectedIndex(index);
                    if (isOverflowTile) setIsOpen(true);
                  }}
                  aria-label={
                    isOverflowTile
                      ? `Open gallery, ${remainingCount} more items`
                      : `View ${item.type} ${index + 1} of ${mediaItems.length}`
                  }
                  aria-pressed={selectedIndex === index}
                  className={`relative cursor-pointer overflow-hidden rounded border transition-all duration-200 ease-out hover:-translate-y-0.5 ${
                    selectedIndex === index ? "border-2 border-accent! shadow-sm" : "border-outline-variant! hover:border-accent/55!"
                  }`}
                >
                  {renderThumbnail(item, index)}
                  {isOverflowTile && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/60 font-label text-xl font-semibold text-white">
                      +{remainingCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {isOpen && (
        <div
          className="lightbox-backdrop-in fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${alt} media gallery`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <div className="lightbox-content-in flex max-h-full w-full max-w-7xl flex-col gap-3 sm:gap-5">
            <header className="flex items-center justify-between text-white">
              <p className="font-label text-sm font-medium sm:text-base">
                {alt} <span className="text-white/65">· {selectedIndex + 1} / {mediaItems.length}</span>
              </p>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close media gallery"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-3xl leading-none text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                <span aria-hidden="true">&times;</span>
              </button>
            </header>

            <div className="relative flex min-h-0 flex-1 items-center justify-center">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous item"
                className="absolute left-1 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/55 text-3xl text-white transition-colors hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-3 sm:h-12 sm:w-12"
              >
                <span aria-hidden="true">&lsaquo;</span>
              </button>

              {activeMedia.type === "video" ? (
                <video
                  key={activeMedia.src}
                  src={activeMedia.src}
                  poster={activeMedia.poster}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={`${alt}, video ${selectedIndex + 1}`}
                  className="max-h-[68vh] max-w-full object-contain sm:max-h-[72vh]"
                />
              ) : (
                <img
                  src={activeMedia.src}
                  alt={activeMedia.alt ?? `${alt}, image ${selectedIndex + 1}`}
                  className="max-h-[68vh] max-w-full object-contain sm:max-h-[72vh]"
                />
              )}

              <button
                type="button"
                onClick={showNext}
                aria-label="Next item"
                className="absolute right-1 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/55 text-3xl text-white transition-colors hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-3 sm:h-12 sm:w-12"
              >
                <span aria-hidden="true">&rsaquo;</span>
              </button>
            </div>

            <nav aria-label="Choose gallery item" className="flex gap-2 overflow-x-auto py-1">
              {mediaItems.map((item, index) => (
                <button
                  type="button"
                  key={`${item.src}-${index}`}
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`View ${item.type} ${index + 1} of ${mediaItems.length}`}
                  aria-current={selectedIndex === index ? "true" : undefined}
                  className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded border-2 transition-colors sm:h-16 sm:w-24 ${
                    selectedIndex === index ? "border-accent" : "border-white/25 hover:border-white/70"
                  }`}
                >
                  {renderThumbnail(item, index, true)}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
