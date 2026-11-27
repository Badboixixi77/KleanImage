import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { siteConfig } from "@/config/site";
import { sanityClient } from "@/lib/sanity/client";
import {
  FEATURED_GALLERY_QUERY,
  TESTIMONIALS_QUERY,
} from "@/lib/sanity/queries";
import type { SanityTestimonial } from "@/types/sanity";

export const metadata: Metadata = {
  title: `${siteConfig.shortName} — Creative Printing Solutions in Lagos`,
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.shortName} — Creative Printing Solutions in Lagos`,
    description: siteConfig.description,
  },
};

// ISR — revalidate every 60 seconds, or on CMS webhook
export const revalidate = 60;

export default async function HomePage() {
  // Fetch testimonials from Sanity (graceful fallback if unavailable)
  let testimonials: SanityTestimonial[] = [];
  try {
    testimonials = await sanityClient.fetch(TESTIMONIALS_QUERY);
  } catch {
    // CMS unavailable — use placeholder data, served from static build
  }

  return (
    <>
      <Hero />
      <ServicesOverview />
      <HowItWorks />
      <Testimonials testimonials={testimonials} />
      <CtaBanner />
    </>
  );
}
