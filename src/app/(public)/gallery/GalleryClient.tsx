"use client";
import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/config/services";
import type { SanityGalleryItem } from "@/types/sanity";
import { urlFor } from "@/lib/sanity/image";

const ALL_CATEGORIES = ["All", ...SERVICE_CATEGORIES] as const;
type FilterCategory = (typeof ALL_CATEGORIES)[number];

interface GalleryClientProps {
  items: SanityGalleryItem[];
}

export function GalleryClient({ items }: GalleryClientProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeFilter === "All"
      ? items
      : items.filter((item) => item.category === activeFilter);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  const goPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      lightboxIndex === 0 ? filtered.length - 1 : lightboxIndex - 1,
    );
  }, [lightboxIndex, filtered.length]);

  // Keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightboxIndex, goNext, goPrev]);

  // Prevent body scroll when lightbox open
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [lightboxIndex]);

  const currentItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section className="py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Category filter pills */}
        <div
          className="flex flex-wrap gap-2 mb-10"
          role="group"
          aria-label="Filter gallery by category"
        >
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              aria-pressed={activeFilter === cat}
              className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                activeFilter === cat
                  ? "bg-brand-magenta text-white border-brand-magenta"
                  : "border-brand-gray-200 text-brand-gray-700 hover:border-brand-magenta hover:text-brand-magenta"
              }`}
            >
              {cat}
              {cat !== "All" && (
                <span className="ml-1.5 text-xs opacity-70">
                  ({items.filter((i) => i.category === cat).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="h-16 w-16 rounded-full bg-brand-gray-100 flex items-center justify-center mb-4">
              <ZoomIn className="h-7 w-7 text-brand-gray-500" aria-hidden="true" />
            </div>
            <h3 className="font-display font-bold text-brand-dark mb-2">
              {items.length === 0 ? "Gallery coming soon" : "No items in this category yet"}
            </h3>
            <p className="text-sm text-brand-gray-500 max-w-xs">
              {items.length === 0
                ? "We're adding our portfolio photos. Check back soon or contact us on WhatsApp to see samples."
                : "Try selecting a different category above."}
            </p>
          </div>
        )}

        {/* Gallery grid */}
        {filtered.length > 0 && (
          <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {filtered.map((item, index) => (
              <button
                key={item._id}
                type="button"
                onClick={() => openLightbox(index)}
                className="group relative aspect-square overflow-hidden rounded-xl bg-brand-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-magenta focus-visible:ring-offset-2"
                aria-label={`View ${item.altText ?? item.title}`}
              >
                <Image
                  src={urlFor(item.image).width(400).height(400).url()}
                  alt={item.altText ?? item.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/40 transition-colors duration-300 flex items-center justify-center">
                  <ZoomIn className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                </div>
                {/* Category badge */}
                <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="rounded-full bg-brand-magenta px-2 py-0.5 text-[10px] font-semibold text-white">
                    {item.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {filtered.length > 0 && (
          <p className="mt-6 text-center text-sm text-brand-gray-500">
            Showing {filtered.length} {filtered.length === 1 ? "item" : "items"}
            {activeFilter !== "All" && ` in ${activeFilter}`}
          </p>
        )}
      </div>

      {/* Lightbox */}
      {currentItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Image: ${currentItem.altText ?? currentItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={closeLightbox}
        >
          {/* Content — stop click propagation so clicking image doesn't close */}
          <div
            className="relative w-full max-w-4xl max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image viewer"
              className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Image */}
            <div className="relative w-full" style={{ maxHeight: "75vh", aspectRatio: "auto" }}>
              <Image
                src={urlFor(currentItem.image).width(1200).url()}
                alt={currentItem.altText ?? currentItem.title}
                width={1200}
                height={800}
                className="rounded-lg object-contain max-h-[75vh] w-auto mx-auto"
                priority
              />
            </div>

            {/* Caption */}
            <div className="mt-3 text-center">
              <p className="font-semibold text-white">{currentItem.title}</p>
              <p className="text-sm text-white/60">{currentItem.category}</p>
            </div>

            {/* Navigation arrows */}
            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              </>
            )}

            {/* Counter */}
            {filtered.length > 1 && (
              <p className="mt-2 text-xs text-white/40">
                {lightboxIndex + 1} / {filtered.length}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
