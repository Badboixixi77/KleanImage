import type { Metadata } from "next";
import { sanityClient } from "@/lib/sanity/client";
import { ALL_GALLERY_QUERY } from "@/lib/sanity/queries";
import type { SanityGalleryItem } from "@/types/sanity";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { GalleryClient } from "./GalleryClient";

export const metadata: Metadata = {
  title: "Gallery — Our Work",
  description:
    "View our portfolio of print work — business cards, banners, branded merchandise, packaging, and more from Klean Image in Lagos.",
};

export const revalidate = 60;

export default async function GalleryPage() {
  let items: SanityGalleryItem[] = [];
  try {
    items = await sanityClient.fetch(ALL_GALLERY_QUERY);
  } catch {
    // CMS unavailable — show empty state
  }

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

      {/* Gallery — client component handles filtering + lightbox */}
      <GalleryClient items={items} />

      <CtaBanner />
    </>
  );
}
