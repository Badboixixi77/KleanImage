"use client";
import React, { useState } from "react";
import type { Metadata } from "next";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { SERVICE_CATEGORIES } from "@/config/services";

// Note: metadata must be in a separate server component when using "use client".
// For now the page title is set via the layout default. A server wrapper can be
// added in TASK-16 when real gallery data is wired.

const ALL_CATEGORIES = ["All", ...SERVICE_CATEGORIES] as const;
type FilterCategory = (typeof ALL_CATEGORIES)[number];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");

  return (
    <>
      {/* Hero */}
      <section className="bg-brand-dark text-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
            Our <span className="text-brand-magenta">Work</span>
          </h1>
          <p className="mt-4 max-w-2xl text-brand-gray-200">
            A selection of projects we&apos;ve printed for businesses, churches,
            schools, and events across Lagos.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-14 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter pills — proper <button> elements, min 44px */}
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
              </button>
            ))}
          </div>

          {/* Placeholder grid — TODO TASK-35: replace with real CMS photos */}
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="relative aspect-square overflow-hidden rounded-xl bg-brand-gray-100"
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-3">
                  <div className="h-8 w-8 rounded-full bg-brand-magenta/20 mb-2 flex items-center justify-center">
                    <span className="text-brand-magenta text-xs font-bold">
                      {i + 1}
                    </span>
                  </div>
                  <p className="text-xs text-brand-gray-500 leading-tight">
                    TODO: Real photo
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-brand-gray-500">
            More work photos coming soon.
          </p>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
