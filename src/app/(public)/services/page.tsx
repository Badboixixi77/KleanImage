import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Printer,
  Megaphone,
  Shirt,
  Package,
  Palette,
  Star,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SERVICE_CATEGORIES, SERVICE_CATALOGUE } from "@/config/services";
import type { ServiceCategory } from "@/config/services";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { sanityClient } from "@/lib/sanity/client";
import { ALL_SERVICES_QUERY } from "@/lib/sanity/queries";
import type { SanityService } from "@/types/sanity";
import { urlFor } from "@/lib/sanity/image";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore Klean Image's full range of printing and branding services in Lagos — business cards, banners, branded merchandise, packaging, design, and more.",
};

export const revalidate = 60;

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  Print: Printer,
  "Large Format": Megaphone,
  "Branded Merchandise": Shirt,
  Packaging: Package,
  "Design Services": Palette,
  Events: Star,
};

export default async function ServicesPage() {
  // Fetch from Sanity, fall back to static catalogue
  let services: SanityService[] = [];
  try {
    services = await sanityClient.fetch(ALL_SERVICES_QUERY);
  } catch {
    // CMS unavailable — fallback to static list below
  }

  // If Sanity returned data, group it; otherwise use the static catalogue
  const grouped = SERVICE_CATEGORIES.map((cat) => {
    const sanityServices = services.filter((s) => s.category === cat);
    if (sanityServices.length > 0) {
      return {
        category: cat as ServiceCategory,
        services: sanityServices,
        source: "sanity" as const,
      };
    }
    // Fallback: use static catalogue
    const staticServices = SERVICE_CATALOGUE.filter((s) => s.category === cat);
    return {
      category: cat as ServiceCategory,
      services: staticServices,
      source: "static" as const,
    };
  }).filter((g) => g.services.length > 0);

  return (
    <>
      {/* Hero */}
      <section className="bg-brand-dark text-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
            Our <span className="text-brand-magenta">Services</span>
          </h1>
          <p className="mt-4 max-w-2xl text-brand-gray-200">
            Everything you need for print, branding, and design — all under one
            roof in Shomolu, Lagos.
          </p>
        </div>
      </section>

      {/* Service categories */}
      <section className="py-14 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {grouped.map(({ category, services: catServices, source }) => {
            const Icon = CATEGORY_ICONS[category] ?? Printer;
            return (
              <div key={category}>
                <div className="flex items-center gap-3 mb-8">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-magenta/10">
                    <Icon
                      className="h-5 w-5 text-brand-magenta"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-brand-dark">
                    {category}
                  </h2>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {catServices.map((service) => {
                    const slug =
                      source === "sanity"
                        ? (service as SanityService).slug.current
                        : (service as (typeof SERVICE_CATALOGUE)[number]).slug;
                    const name = service.name;
                    const shortDescription =
                      source === "sanity"
                        ? (service as SanityService).shortDescription
                        : `Professional ${name.toLowerCase()} printing services.`;
                    const thumbnail =
                      source === "sanity"
                        ? (service as SanityService).thumbnail
                        : null;

                    return (
                      <Link
                        key={slug}
                        href={`/services/${slug}`}
                        className="group"
                      >
                        <Card className="h-full transition-all hover:shadow-md hover:border-brand-magenta/40">
                          {thumbnail && (
                            <div className="relative h-40 w-full overflow-hidden rounded-t-xl">
                              <Image
                                src={urlFor(thumbnail)
                                  .width(400)
                                  .height(160)
                                  .url()}
                                alt={
                                  (
                                    thumbnail as SanityService["thumbnail"] & {
                                      alt?: string;
                                    }
                                  ).alt ?? name
                                }
                                fill
                                className="object-cover transition-transform group-hover:scale-105"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              />
                            </div>
                          )}
                          <CardContent className="pt-5">
                            <h3 className="font-display font-bold text-brand-dark mb-2">
                              {name}
                            </h3>
                            <p className="text-sm text-brand-gray-500 mb-4 leading-relaxed">
                              {shortDescription}
                            </p>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-magenta group-hover:gap-2 transition-all">
                              Learn more & get a quote
                              <ArrowRight
                                className="h-3 w-3"
                                aria-hidden="true"
                              />
                            </span>
                          </CardContent>
                        </Card>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
