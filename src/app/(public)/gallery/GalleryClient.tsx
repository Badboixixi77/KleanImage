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

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  const currentItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <>
      {/* ── Filter bar ───────────────────────────────────────────── */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-sm border-b border-brand-gray-200 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className="flex gap-1 overflow-x-auto py-3 scrollbar-hide"
            role="group"
            aria-label="Filter gallery by category"
            style={{ scrollbarWidth: "none" }}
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
                  className={`shrink-0 min-h-[36px] rounded-full px-4 py-1.5 text-sm font-medium transition-all whitespace-nowrap ${
                    activeFilter === cat
                      ? "bg-brand-magenta text-white shadow-sm"
                      : "bg-brand-gray-100 text-brand-gray-700 hover:bg-brand-gray-200"
                  }`}
                >
                  {cat}
                  <span
                    className={`ml-1.5 text-xs ${
                      activeFilter === cat ? "opacity-80" : "opacity-50"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Grid ─────────────────────────────────────────────────── */}
      <section className="py-8 md:py-12 bg-brand-gray-50 min-h-[60vh]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <div className="h-20 w-20 rounded-full bg-white border-2 border-brand-gray-200 flex items-center justify-center mb-5">
                <ZoomIn
                  className="h-8 w-8 text-brand-gray-500"
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-display text-xl font-bold text-brand-dark mb-2">
                {items.length === 0
                  ? "Gallery coming soon"
                  : "No items in this category yet"}
              </h3>
              <p className="text-sm text-brand-gray-500 max-w-xs">
                {items.length === 0
                  ? "We're adding our portfolio. Message us on WhatsApp to see samples."
                  : "Try a different category."}
              </p>
            </div>
          )}

          {/*
            Responsive uniform grid:
            - Mobile (360px): 2 columns, square tiles — compact, scannable
            - Tablet (640px+): 3 columns
            - Desktop (1024px+): 4 columns
            First item spans 2 columns on tablet+ for a hero effect.
          */}
          {filtered.length > 0 && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                {filtered.map((item, index) => {
                  // First item gets a larger slot on tablet+
                  const isHero = index === 0 && filtered.length > 2;

                  return (
                    <button
                      key={item._id}
                      type="button"
                      onClick={() => openLightbox(index)}
                      aria-label={`View: ${item.altText ?? item.title}`}
                      className={`group relative overflow-hidden rounded-xl bg-brand-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-magenta focus-visible:ring-offset-2
                        ${isHero ? "sm:col-span-2 sm:row-span-2 aspect-square" : "aspect-square"}
                      `}
                    >
                      <Image
                        src={urlFor(item.image)
                          .width(isHero ? 800 : 500)
                          .height(isHero ? 800 : 500)
                          .url()}
                        alt={item.altText ?? item.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes={
                          isHero
                            ? "(max-width: 640px) 50vw, 50vw"
                            : "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        }
                        loading={index < 4 ? "eager" : "lazy"}
                      />

                      {/* Gradient overlay — always slightly visible at bottom */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Info on hover */}
                      <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <p className="text-white text-xs font-semibold leading-tight truncate">
                          {item.title}
                        </p>
                        <span className="inline-block mt-1 rounded-full bg-brand-magenta px-2 py-0.5 text-[9px] font-bold text-white uppercase tracking-wide">
                          {item.category}
                        </span>
                      </div>

                      {/* Zoom icon centre */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="h-11 w-11 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                          <ZoomIn
                            className="h-5 w-5 text-white"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="mt-6 text-center text-sm text-brand-gray-500">
                {filtered.length} {filtered.length === 1 ? "photo" : "photos"}
                {activeFilter !== "All" && ` · ${activeFilter}`}
              </p>
            </>
          )}
        </div>
      </section>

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
            className="flex items-center justify-between px-4 py-3 shrink-0 border-b border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="font-semibold text-white text-sm truncate">
                {currentItem.title}
              </p>
              <p className="text-xs text-white/50">{currentItem.category}</p>
            </div>
            <div className="flex items-center gap-3 shrink-0 ml-3">
              {filtered.length > 1 && (
                <span className="text-xs text-white/40">
                  {lightboxIndex + 1} / {filtered.length}
                </span>
              )}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Image */}
          <div
            className="flex-1 flex items-center justify-center p-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={urlFor(currentItem.image).width(1400).url()}
              alt={currentItem.altText ?? currentItem.title}
              width={1400}
              height={1050}
              className="max-w-full max-h-full object-contain rounded-lg"
              style={{ maxHeight: "calc(100dvh - 140px)" }}
              priority
            />
          </div>

          {/* Bottom nav */}
          {filtered.length > 1 && (
            <div
              className="flex items-center justify-between px-6 py-4 shrink-0 border-t border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>

              {/* Dot indicators */}
              {filtered.length <= 12 && (
                <div className="flex gap-1.5 flex-wrap justify-center max-w-[200px]">
                  {filtered.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setLightboxIndex(i)}
                      aria-label={`Image ${i + 1}`}
                      className={`rounded-full transition-all duration-200 ${
                        i === lightboxIndex
                          ? "h-2 w-5 bg-brand-magenta"
                          : "h-2 w-2 bg-white/25 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={goNext}
                aria-label="Next"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
