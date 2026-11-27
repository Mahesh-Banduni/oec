"use client";

import { useEffect, useState } from "react";

type ProductImageGalleryProps = {
  images: string[];
  alt: string;
};

export default function ProductImageGallery({ images, alt }: ProductImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const secondaryImages = images.slice(1);
  const visibleImages = secondaryImages.slice(0, 3);
  const remainingCount = secondaryImages.length - visibleImages.length;
  const activeImage = images[selectedIndex];

  useEffect(() => {
    if (!isOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
      if (event.key === "ArrowLeft") {
        setSelectedIndex((index) => (index - 1 + images.length) % images.length);
      }
      if (event.key === "ArrowRight") {
        setSelectedIndex((index) => (index + 1) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
    };
  }, [images.length, isOpen]);

  const showPrevious = () => {
    setSelectedIndex((index) => (index - 1 + images.length) % images.length);
  };

  const showNext = () => {
    setSelectedIndex((index) => (index + 1) % images.length);
  };

  return (
    <>
      <div className="flex flex-col gap-scale-sm-4">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`Open image gallery for ${alt}, image ${selectedIndex + 1} of ${images.length}`}
          className="w-full cursor-zoom-in overflow-hidden rounded-md border border-outline-variant! bg-surface-container"
        >
          <img
            src={activeImage}
            alt={`${alt}, image ${selectedIndex + 1}`}
            className="aspect-[4/3] w-full object-cover"
          />
        </button>
        {visibleImages.length > 0 && (
          <div className="grid grid-cols-3 gap-scale-sm-4">
            {visibleImages.map((image, index) => {
              const imageIndex = index + 1;
              const isOverflowTile = remainingCount > 0 && index === visibleImages.length - 1;

              return (
                <button
                  type="button"
                  key={`${image}-${imageIndex}`}
                  onClick={() => {
                    setSelectedIndex(imageIndex);
                    if (isOverflowTile) setIsOpen(true);
                  }}
                  aria-label={
                    isOverflowTile
                      ? `Open gallery, ${remainingCount} more images`
                      : `View image ${imageIndex + 1} of ${images.length}`
                  }
                  aria-pressed={selectedIndex === imageIndex}
                  className={`relative cursor-pointer overflow-hidden rounded border transition-colors ${
                    selectedIndex === imageIndex ? "border-2 border-accent!" : "border-outline-variant!"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${alt}, thumbnail ${imageIndex + 1}`}
                    className="aspect-[4/3] w-full object-cover"
                  />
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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${alt} image gallery`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <div className="flex max-h-full w-full max-w-7xl flex-col gap-3 sm:gap-5">
            <header className="flex items-center justify-between text-white">
              <p className="font-label text-sm font-medium sm:text-base">
                {alt} <span className="text-white/65">· {selectedIndex + 1} / {images.length}</span>
              </p>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close image gallery"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-3xl leading-none text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                <span aria-hidden="true">&times;</span>
              </button>
            </header>

            <div className="relative flex min-h-0 flex-1 items-center justify-center">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous image"
                className="absolute left-1 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/55 text-3xl text-white transition-colors hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-3 sm:h-12 sm:w-12"
              >
                <span aria-hidden="true">&lsaquo;</span>
              </button>
              <img
                src={activeImage}
                alt={`${alt}, image ${selectedIndex + 1}`}
                className="max-h-[68vh] max-w-full object-contain sm:max-h-[72vh]"
              />
              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-1 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/55 text-3xl text-white transition-colors hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-3 sm:h-12 sm:w-12"
              >
                <span aria-hidden="true">&rsaquo;</span>
              </button>
            </div>

            <nav aria-label="Choose gallery image" className="flex gap-2 overflow-x-auto py-1">
              {images.map((image, index) => (
                <button
                  type="button"
                  key={`${image}-${index}`}
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`View image ${index + 1} of ${images.length}`}
                  aria-current={selectedIndex === index ? "true" : undefined}
                  className={`shrink-0 cursor-pointer overflow-hidden rounded border-2 transition-colors ${
                    selectedIndex === index ? "border-accent" : "border-white/25 hover:border-white/70"
                  }`}
                >
                  <img src={image} alt="" className="h-14 w-20 object-cover sm:h-16 sm:w-24" />
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
