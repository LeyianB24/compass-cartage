// src/components/Footer.tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import BrandMark from "@/components/BrandMark";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Fleet & Equipment", href: "/#fleet" },
  { label: "Pricing & Calculator", href: "/calculator" },
  { label: "Moving FAQ", href: "/faq" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Get a Free Quote", href: "/quote" },
];

const MOVING_TOOLS = [
  { label: "Inventory Planner", href: "/inventory" },
  { label: "Moving Checklist", href: "/checklist" },
  { label: "Coverage Map", href: "/service-area" },
  { label: "Work Gallery", href: "/gallery" },
  { label: "Instant Cost Calculator", href: "/calculator" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      aria-labelledby="footer-heading"
      className="relative overflow-hidden bg-navy-deep dark:bg-[#030d14] text-paper border-t border-gold/20"
    >
      <h2 id="footer-heading" className="sr-only">
        Site Footer
      </h2>

      {/* Signature route-line motif — draws itself in once scrolled into view */}
      <svg
        className="pointer-events-none absolute -top-6 left-0 h-16 w-full opacity-40"
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <motion.path
          d="M0 60 C 200 10, 380 90, 600 40 S 1000 10, 1200 55"
          stroke="#ff6e42"
          strokeWidth="1.5"
          strokeDasharray="2 10"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />
        <motion.circle
          cx="600"
          cy="40"
          r="4"
          fill="#ff6e42"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.3, duration: 0.3 }}
        />
      </svg>

      <div className="section-padding mx-auto max-w-content pt-16">
        <div className="grid gap-12 pb-12 sm:grid-cols-2 md:grid-cols-5">
          {/* Brand Column */}
          <div className="sm:col-span-2 md:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm"
              aria-label={`${BUSINESS?.name || "Compass Cartage"} - Home`}
            >
              <BrandMark className="h-9 w-9" />
              <span className="font-display text-lg font-semibold tracking-tight text-white">
                {BUSINESS?.name || "Compass Cartage"}
              </span>
            </Link>

            <p className="mt-3 text-xs leading-relaxed text-white/80 md:text-sm">
              {BUSINESS?.tagline || "Fast • Reliable • Affordable"}. Fully licensed and insured
              relocation services across Edmonton and Alberta.
            </p>

            <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-gold-soft dark:text-gold">
              <span className="rounded-xs border border-gold/30 bg-gold/10 px-2 py-0.5">
                100% Insured Cargo
              </span>
              <span className="rounded-xs border border-gold/30 bg-gold/10 px-2 py-0.5">
                Upfront Pricing
              </span>
              <span className="rounded-xs border border-gold/30 bg-gold/10 px-2 py-0.5">
                Dedicated Single Crew
              </span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <p className="eyebrow mb-4 text-gold-soft dark:text-gold">Navigation</p>
            <ul className="space-y-2.5 text-xs lg:text-sm text-white/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block transition-colors duration-200 hover:text-white dark:hover:text-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-xs"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools & Planning Column */}
          <div>
            <p className="eyebrow mb-4 text-gold-soft dark:text-gold">Moving Tools</p>
            <ul className="space-y-2.5 text-xs lg:text-sm text-white/80">
              {MOVING_TOOLS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block transition-colors duration-200 hover:text-white dark:hover:text-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-xs"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <p className="eyebrow mb-4 text-gold-soft dark:text-gold">Contact Us</p>
            <ul className="space-y-3 text-xs lg:text-sm text-white/80">
              {BUSINESS?.phone && (
                <li className="flex items-center gap-2.5">
                  <Phone size={15} className="shrink-0 text-gold-soft dark:text-gold" aria-hidden="true" />
                  <a
                    href={BUSINESS.phoneHref || `tel:${BUSINESS.phone}`}
                    className="transition-colors duration-200 hover:text-white dark:hover:text-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-xs"
                  >
                    {BUSINESS.phone}
                  </a>
                </li>
              )}
              {BUSINESS?.email && (
                <li className="flex items-center gap-2.5">
                  <Mail size={15} className="shrink-0 text-gold-soft dark:text-gold" aria-hidden="true" />
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="transition-colors duration-200 hover:text-white dark:hover:text-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-xs"
                  >
                    {BUSINESS.email}
                  </a>
                </li>
              )}
              {BUSINESS?.serviceAreaShort && (
                <li className="flex items-start gap-2.5">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-gold-soft dark:text-gold" aria-hidden="true" />
                  <span>{BUSINESS.serviceAreaShort}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Sub-Footer / Copyright & Legal */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/60 md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 md:justify-start">
            <p>
              © {currentYear} {BUSINESS?.name || "Compass Cartage"}. All rights reserved.
            </p>
            <span className="hidden text-white/30 md:inline">|</span>
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white dark:hover:text-gold-soft"
            >
              Privacy Policy
            </Link>
            <span className="text-white/30">·</span>
            <Link
              href="/terms"
              className="transition-colors hover:text-white dark:hover:text-gold-soft"
            >
              Terms of Service
            </Link>
          </div>
          <p className="flex items-center gap-1">
            <span>Site built by</span>
            <a
              href="https://bezalel-tech.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="Bezalel Technologies | Global Software Engineering & Infrastructure"
              className="font-medium text-gold-soft transition-colors duration-200 hover:text-white dark:hover:text-gold-soft focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold rounded-xs"
            >
              Bezalel Technologies
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}