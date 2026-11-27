import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { siteConfig } from "@/config/site";
import { sanityClient } from "@/lib/sanity/client";
import {
  FEATURED_GALLERY_QUERY,
  TESTIMONIALS_QUERY,
} from "@/lib/sanity/queries";
import type { SanityGalleryItem, SanityTestimonial } from "@/types/sanity";

export const metadata: Metadata = {
  title: `${siteConfig.shortName} — Creative Printing Solutions in Lagos`,
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.shortName} — Creative Printing Solutions in Lagos`,
    description: siteConfig.description,
  },
};

export const revalidate = 60;

export default async function HomePage() {
  // Fetch both in parallel
  let testimonials: SanityTestimonial[] = [];
  let featuredWork: SanityGalleryItem[] = [];

  try {
    [testimonials, featuredWork] = await Promise.all([
      sanityClient.fetch<SanityTestimonial[]>(TESTIMONIALS_QUERY),
      sanityClient.fetch<SanityGalleryItem[]>(FEATURED_GALLERY_QUERY),
    ]);
  } catch {
    // CMS unavailable — pages served from static build cache
  }

  return (
    <>
      <Hero />
      <ServicesOverview />
      <HowItWorks />
      <FeaturedWork items={featuredWork} />
      <Testimonials testimonials={testimonials} />
      <CtaBanner />
    </>
  );
}
