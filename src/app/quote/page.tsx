// src/app/quote/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import QuoteForm from "@/components/QuoteForm";
import PageHero from "@/components/PageHero";
import { BUSINESS } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { Phone, Mail } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "/quote" },
  title: "Get a Free Quote | Compass Cartage",
  description: "Request a free, no-obligation moving quote from Compass Cartage.",
};

export default function QuotePage() {
  return (
    <main className="relative w-full overflow-hidden -mt-20">
      <PageHero
        image={IMAGES.moversWorking}
        eyebrow="Get a Free Quote"
        title="Let's plan your move"
        lead="Fill out the form below and we'll follow up with a free, no-obligation quote — usually within one business day."
      >
        {/* Right-aligned contact aside inside the hero */}
        <div className="space-y-3.5 rounded-card border border-white/15 bg-white/5 p-6 backdrop-blur-md">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-gold">Direct Dispatch</p>
          <a
            href={BUSINESS.phoneHref}
            className="flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-gold-soft"
          >
            <Phone size={16} className="text-gold" />
            {BUSINESS.phone}
          </a>
          <a
            href={`mailto:${BUSINESS.email}`}
            className="flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-gold-soft"
          >
            <Mail size={16} className="text-gold" />
            {BUSINESS.email}
          </a>
        </div>
      </PageHero>

      <section className="relative border-b border-hairline bg-paper py-16 dark:border-white/10 dark:bg-[#070c14] md:py-24">
        <div className="section-padding mx-auto max-w-content py-16 md:py-20">
          <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr] lg:grid-cols-[0.6fr_1.4fr] md:gap-12">
            {/* Aside: a framed photo + reassurance copy beside the form,
                so the left column stays useful instead of empty. */}
            <aside className="md:pt-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm ring-1 ring-hairline dark:ring-white/10">
                <Image
                  src={IMAGES.detailTexture.src}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="-scale-x-100 object-cover opacity-40"
                />
              </div>
              <h2 className="mt-6 font-display text-xl font-semibold text-navy-deep dark:text-white">
                No surprise fees. Ever.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate dark:text-gray-300">
                The quote you receive is the price you pay. We&apos;ll walk
                through access, stairs, and any oversized items up front so
                there are no surprises on moving day.
              </p>
            </aside>

            <QuoteForm />
          </div>
        </div>
      </section>
    </main>
  );
}
