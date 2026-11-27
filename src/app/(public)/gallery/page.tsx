import type { Metadata } from "next";
import { sanityClient } from "@/lib/sanity/client";
import { ALL_GALLERY_QUERY } from "@/lib/sanity/queries";
import type { SanityGalleryItem } from "@/types/sanity";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { GalleryClient } from "./GalleryClient";

export const metadata: Metadata = {
  title: "Our Work — Gallery",
  description:
    "Browse our portfolio — business cards, banners, branded merchandise, packaging, event materials and more from Klean Image in Lagos.",
};

export const revalidate = 60;

export default async function GalleryPage() {
  let items: SanityGalleryItem[] = [];
  try {
    items = await sanityClient.fetch(ALL_GALLERY_QUERY);
  } catch {
    // CMS unavailable — empty state shown
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-brand-dark text-white py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-magenta/30 bg-brand-magenta/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-magenta">
              Portfolio
            </p>
            <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
              Work We&apos;re{" "}
              <span className="text-brand-magenta">Proud Of</span>
            </h1>
            <p className="mt-4 text-brand-gray-200 text-base sm:text-lg">
              Every piece is printed with care. Browse our work across business
              print, branding, merchandise, events, and packaging.
            </p>
            <p className="mt-2 text-brand-gray-500 text-sm">
              {items.length > 0
                ? `${items.length} photos · tap any to view full size`
                : "Tap any photo to view full size"}
            </p>
          </div>
        </div>
      </section>

      {/* Gallery — sticky filter bar + grid */}
      <GalleryClient items={items} />

      <CtaBanner />
    </>
  );
}
