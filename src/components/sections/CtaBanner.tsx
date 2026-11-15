import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/whatsapp/buildMessage";
import { MessageCircle, FileText } from "lucide-react";

export function CtaBanner() {
  const whatsappUrl = buildWhatsAppUrl({ type: "default" });

  return (
    <section className="bg-brand-magenta py-14 md:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white md:text-4xl">
          Ready to Bring Your Vision to Life?
        </h2>
        <p className="mt-4 text-base text-white/80 sm:text-lg">
          Get a free quote today — or chat with us on WhatsApp for instant help.
        </p>

        {/* Full-width buttons on mobile, auto on sm+ */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto bg-white text-brand-magenta hover:bg-brand-gray-100"
          >
            <Link href="/quote">
              <FileText className="h-5 w-5" aria-hidden="true" />
              Request a Quote
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="whatsapp"
            className="w-full sm:w-auto"
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
