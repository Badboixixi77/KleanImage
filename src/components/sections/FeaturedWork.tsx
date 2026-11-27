import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { SanityGalleryItem } from "@/types/sanity";
import { urlFor } from "@/lib/sanity/image";

interface FeaturedWorkProps {
  items: SanityGalleryItem[];
}

export function FeaturedWork({ items }: FeaturedWorkProps) {
  // Don't render section if no featured items yet
  if (items.length === 0) return null;

  return (
    <section className="py-14 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-brand-dark sm:text-4xl">
              Featured Work
            </h2>
            <p className="mt-2 text-brand-gray-500 text-sm sm:text-base">
              A glimpse of what we&apos;ve printed for our clients.
            </p>
          </div>
          <Link
            href="/gallery"
            className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-brand-magenta hover:underline shrink-0 ml-4"
          >
            View all work
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-3">
          {items.slice(0, 6).map((item) => (
            <Link
              key={item._id}
              href="/gallery"
              className="group relative aspect-square overflow-hidden rounded-xl bg-brand-gray-100"
              aria-label={`View ${item.altText ?? item.title} in gallery`}
            >
              <Image
                src={urlFor(item.image).width(500).height(500).url()}
                alt={item.altText ?? item.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, 33vw"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/50 transition-colors duration-300 flex items-end p-3">
                <span className="translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 text-xs font-semibold text-white leading-tight">
                  {item.title}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile view all link */}
        <div className="mt-6 text-center sm:hidden">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-magenta hover:underline"
          >
            View all our work
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
