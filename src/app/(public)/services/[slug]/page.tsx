import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MessageCircle,
  FileText,
  Clock,
  Package,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICE_CATALOGUE } from "@/config/services";
import { buildWhatsAppUrl } from "@/lib/whatsapp/buildMessage";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { sanityClient } from "@/lib/sanity/client";
import {
  SERVICE_BY_SLUG_QUERY,
  ALL_SERVICE_SLUGS_QUERY,
} from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/image";
import type { SanityService } from "@/types/sanity";
import { PortableText } from "@portabletext/react";

export const revalidate = 60;

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  // Generate from both Sanity (if available) and static catalogue
  try {
    const sanityslugs = await sanityClient.fetch<{ slug: string }[]>(
      ALL_SERVICE_SLUGS_QUERY,
    );
    if (sanityslugs.length > 0)
      return sanityslugs.map((s) => ({ slug: s.slug }));
  } catch {
    // fall through to static
  }
  return SERVICE_CATALOGUE.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const service = await sanityClient.fetch<SanityService>(
      SERVICE_BY_SLUG_QUERY,
      { slug },
    );
    if (service) {
      return {
        title: service.seoTitle ?? `${service.name} Printing in Lagos`,
        description:
          service.seoDescription ??
          `Professional ${service.name.toLowerCase()} printing services in Lagos by Klean Image. Quality prints, fast turnaround. Get a free quote today.`,
      };
    }
  } catch {
    /* fall through */
  }
  const staticService = SERVICE_CATALOGUE.find((s) => s.slug === slug);
  if (!staticService) return { title: "Service not found" };
  return {
    title: `${staticService.name} Printing in Lagos`,
    description: `Professional ${staticService.name.toLowerCase()} printing services in Lagos by Klean Image.`,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;

  // Try Sanity first, fall back to static catalogue
  let service: SanityService | null = null;
  try {
    service = await sanityClient.fetch<SanityService>(SERVICE_BY_SLUG_QUERY, {
      slug,
    });
  } catch {
    /* fall through */
  }

  const staticService = SERVICE_CATALOGUE.find((s) => s.slug === slug);
  if (!service && !staticService) notFound();

  const name = service?.name ?? staticService!.name;
  const category = service?.category ?? staticService!.category;
  const turnaround = service?.turnaround ?? "2–5 business days";
  const moq = service?.moq;
  const startingPrice = service?.startingPrice;

  const whatsappUrl = buildWhatsAppUrl({ type: "service", serviceName: name });
  const quoteUrl = `/quote?service=${slug}`;

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-brand-gray-50 border-b border-brand-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-sm text-brand-gray-500"
          >
            <Link
              href="/"
              className="hover:text-brand-magenta min-h-[44px] inline-flex items-center"
            >
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/services"
              className="hover:text-brand-magenta min-h-[44px] inline-flex items-center"
            >
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-brand-dark font-medium" aria-current="page">
              {name}
            </span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-brand-dark text-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1 min-h-[44px] text-sm text-brand-gray-200 hover:text-brand-magenta mb-3"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Services
          </Link>
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-magenta/20 px-3 py-1 text-xs font-semibold text-brand-magenta mb-4">
            {category}
          </div>
          <h1 className="font-display text-3xl font-extrabold sm:text-5xl">
            {name}
          </h1>
          {service?.shortDescription && (
            <p className="mt-4 max-w-xl text-brand-gray-200 text-base sm:text-lg">
              {service.shortDescription}
            </p>
          )}
        </div>
      </section>

      {/* Details */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero image */}
            {service?.thumbnail && (
              <div className="relative h-56 sm:h-72 w-full overflow-hidden rounded-2xl">
                <Image
                  src={urlFor(service.thumbnail).width(800).height(400).url()}
                  alt={
                    (
                      service.thumbnail as SanityService["thumbnail"] & {
                        alt?: string;
                      }
                    ).alt ?? name
                  }
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>
            )}

            {/* Specs */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-brand-gray-200 p-4 sm:p-5">
                <Clock
                  className="h-5 w-5 text-brand-magenta mb-2"
                  aria-hidden="true"
                />
                <p className="text-xs text-brand-gray-500 font-medium uppercase tracking-wide">
                  Turnaround
                </p>
                <p className="mt-1 font-semibold text-brand-dark text-sm">
                  {turnaround}
                </p>
              </div>
              <div className="rounded-xl border border-brand-gray-200 p-4 sm:p-5">
                <Package
                  className="h-5 w-5 text-brand-cyan mb-2"
                  aria-hidden="true"
                />
                <p className="text-xs text-brand-gray-500 font-medium uppercase tracking-wide">
                  Min. Order
                </p>
                <p className="mt-1 font-semibold text-brand-dark text-sm">
                  {moq ? `${moq} units` : "Contact us"}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1 rounded-xl border border-brand-gray-200 p-4 sm:p-5">
                <Layers
                  className="h-5 w-5 text-brand-yellow mb-2"
                  aria-hidden="true"
                />
                <p className="text-xs text-brand-gray-500 font-medium uppercase tracking-wide">
                  Starting from
                </p>
                <p className="mt-1 font-semibold text-brand-dark text-sm">
                  {startingPrice
                    ? `₦${startingPrice.toLocaleString("en-NG")}`
                    : "Request Quote"}
                </p>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
                About this service
              </h2>
              {service?.description && service.description.length > 0 ? (
                <div className="prose prose-sm max-w-none text-brand-gray-700">
                  <PortableText value={service.description} />
                </div>
              ) : (
                <p className="text-brand-gray-700 text-sm leading-relaxed">
                  Klean Image offers professional {name.toLowerCase()} services
                  for businesses, churches, schools, and individuals across
                  Lagos. We use quality materials and modern equipment to
                  deliver results you can be proud of. Contact us to discuss
                  your specific requirements.
                </p>
              )}
            </div>

            {/* Options */}
            {service && (
              <div className="grid gap-6 sm:grid-cols-2">
                {service.sizes && service.sizes.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-brand-dark mb-2 text-sm">
                      Available Sizes
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {service.sizes.map((size) => (
                        <span
                          key={size}
                          className="rounded-full bg-brand-gray-100 px-3 py-1 text-xs text-brand-gray-700"
                        >
                          {size}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {service.paperOptions && service.paperOptions.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-brand-dark mb-2 text-sm">
                      Paper / Material
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {service.paperOptions.map((opt) => (
                        <span
                          key={opt}
                          className="rounded-full bg-brand-gray-100 px-3 py-1 text-xs text-brand-gray-700"
                        >
                          {opt}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {service.finishOptions && service.finishOptions.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-brand-dark mb-2 text-sm">
                      Finish Options
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {service.finishOptions.map((opt) => (
                        <span
                          key={opt}
                          className="rounded-full bg-brand-gray-100 px-3 py-1 text-xs text-brand-gray-700"
                        >
                          {opt}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar CTA */}
          <div className="hidden lg:block">
            <div className="sticky top-20 rounded-2xl border border-brand-gray-200 bg-brand-gray-50 p-6">
              <h3 className="font-display text-lg font-bold text-brand-dark mb-2">
                Interested in {name}?
              </h3>
              <p className="text-sm text-brand-gray-500 mb-6">
                Fill out our quick quote form or chat with us on WhatsApp for
                pricing and availability.
              </p>
              <div className="flex flex-col gap-3">
                <Button asChild size="lg" className="w-full">
                  <Link href={quoteUrl}>
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    Get a Quote for This
                  </Link>
                </Button>
                <Button asChild size="lg" variant="whatsapp" className="w-full">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />

      {/* Mobile sticky quote bar */}
      <div
        className="lg:hidden fixed bottom-16 left-0 right-0 z-30 border-t border-brand-gray-200 bg-white px-4 py-3 shadow-lg flex gap-3"
        style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
      >
        <Button asChild size="default" className="flex-1">
          <Link href={quoteUrl}>
            <FileText className="h-4 w-4" aria-hidden="true" />
            Get a Quote
          </Link>
        </Button>
        <Button asChild size="default" variant="whatsapp" className="flex-1">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
        </Button>
      </div>
    </>
  );
}
