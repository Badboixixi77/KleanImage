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
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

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
  }, [lightboxIndex, goNext, goPrev, closeLightbox]);

  // Lock body scroll when lightbox open
  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  const currentItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section className="py-10 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Filter pills ─────────────────────────────────────────── */}
        <div
          className="flex flex-wrap gap-2 mb-8"
          role="group"
          aria-label="Filter gallery by category"
        >
          {ALL_CATEGORIES.map((cat) => {
            const count =
              cat === "All"
                ? items.length
                : items.filter((i) => i.category === cat).length;
            if (cat !== "All" && count === 0) return null;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                aria-pressed={activeFilter === cat}
                className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                  activeFilter === cat
                    ? "bg-brand-magenta text-white border-brand-magenta shadow-sm"
                    : "border-brand-gray-200 text-brand-gray-700 hover:border-brand-magenta hover:text-brand-magenta bg-white"
                }`}
              >
                {cat}
                <span
                  className={`ml-1.5 text-xs ${activeFilter === cat ? "opacity-80" : "opacity-50"}`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* ── Empty state ───────────────────────────────────────────── */}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="h-16 w-16 rounded-full bg-brand-gray-100 flex items-center justify-center mb-4">
              <ZoomIn
                className="h-7 w-7 text-brand-gray-500"
                aria-hidden="true"
              />
            </div>
            <h3 className="font-display font-bold text-brand-dark mb-2">
              {items.length === 0 ? "Gallery coming soon" : "No items here yet"}
            </h3>
            <p className="text-sm text-brand-gray-500 max-w-xs">
              {items.length === 0
                ? "We're adding portfolio photos. Message us on WhatsApp to see samples."
                : "Try a different category above."}
            </p>
          </div>
        )}

        {/* ── Gallery grid ─────────────────────────────────────────── */}
        {/* 
          Mobile: single column cards with natural image height (no crop).
          Tablet: 2 columns. Desktop: 3 columns.
          Each card shows the full image + title + category below it.
          Tap to open lightbox.
        */}
        {filtered.length > 0 && (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((item, index) => (
              <button
                key={item._id}
                type="button"
                onClick={() => openLightbox(index)}
                className="group w-full break-inside-avoid rounded-2xl overflow-hidden bg-white border border-brand-gray-200 hover:border-brand-magenta/40 hover:shadow-lg transition-all duration-300 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-magenta focus-visible:ring-offset-2"
                aria-label={`View ${item.altText ?? item.title}`}
              >
                {/* Image — natural aspect ratio, no cropping */}
                <div className="relative w-full overflow-hidden bg-brand-gray-100">
                  <Image
                    src={urlFor(item.image).width(600).url()}
                    alt={item.altText ?? item.title}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                  />
                  {/* Zoom hint on hover */}
                  <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/20 transition-colors duration-300 flex items-center justify-center">
                    <div className="h-10 w-10 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
                      <ZoomIn
                        className="h-5 w-5 text-brand-dark"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>

                {/* Card footer — always visible */}
                <div className="px-4 py-3 flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-brand-dark truncate">
                    {item.title}
                  </p>
                  <span className="shrink-0 rounded-full bg-brand-magenta/10 px-2.5 py-0.5 text-[10px] font-semibold text-brand-magenta">
                    {item.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {filtered.length > 0 && (
          <p className="mt-8 text-center text-sm text-brand-gray-500">
            {filtered.length} {filtered.length === 1 ? "photo" : "photos"}
            {activeFilter !== "All" && ` · ${activeFilter}`}
          </p>
        )}
      </div>

      {/* ── Lightbox ─────────────────────────────────────────────── */}
      {currentItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.altText ?? currentItem.title}
          className="fixed inset-0 z-50 flex flex-col bg-black/95"
          onClick={closeLightbox}
        >
          {/* Top bar */}
          <div
            className="flex items-center justify-between px-4 py-3 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="font-semibold text-white text-sm leading-tight">
                {currentItem.title}
              </p>
              <p className="text-xs text-white/50">{currentItem.category}</p>
            </div>
            <div className="flex items-center gap-3">
              {filtered.length > 1 && (
                <span className="text-xs text-white/40">
                  {lightboxIndex + 1} / {filtered.length}
                </span>
              )}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close image viewer"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Image area */}
          <div
            className="flex-1 flex items-center justify-center px-4 pb-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={urlFor(currentItem.image).width(1200).url()}
              alt={currentItem.altText ?? currentItem.title}
              width={1200}
              height={900}
              className="max-w-full max-h-full object-contain rounded-xl"
              style={{ maxHeight: "calc(100vh - 140px)" }}
              priority
            />
          </div>

          {/* Bottom navigation — full-width on mobile, easy to tap */}
          {filtered.length > 1 && (
            <div
              className="flex items-center justify-center gap-4 px-4 py-4 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>

              {/* Dot indicators — up to 10 dots */}
              {filtered.length <= 10 && (
                <div className="flex gap-1.5">
                  {filtered.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setLightboxIndex(i)}
                      aria-label={`Go to image ${i + 1}`}
                      className={`rounded-full transition-all ${
                        i === lightboxIndex
                          ? "h-2 w-6 bg-brand-magenta"
                          : "h-2 w-2 bg-white/30 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
