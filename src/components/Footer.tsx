import React from "react";
import Link from "next/link";
import { MapPin, Phone, Clock, MessageCircle, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import {
  BUSINESS_INFO,
  SERVICES,
  buildWhatsAppUrl,
} from "@/data/homeViewData";

const QUICK_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/#services" },
  { label: "Collections", href: "/#collections" },
  { label: "Cost Estimator", href: "/#estimator" },
  { label: "Our Process", href: "/#process" },
  { label: "Contact Showroom", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="bg-[#1C1613] text-[#F7F4EF] border-t border-[#C29B61]/22">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="mt-5 max-w-sm font-sans text-sm leading-relaxed text-[#F7F4EF]/70">
              {BUSINESS_INFO.tagline}. Crafting warm residential sanctuaries and
              executive interiors across {BUSINESS_INFO.serviceArea}.
            </p>
            <div className="mt-6">
              <a
                href={buildWhatsAppUrl(
                  "Salam Home View! I visited your website and would like to inquire about interior design and wallpapers."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#C29B61]/45 bg-[#C29B61]/15 px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#E6D5B8] transition-all hover:bg-[#C29B61] hover:text-[#1C1613]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Studio</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[#C29B61]">
              Navigation
            </h4>
            <ul className="mt-5 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-[#F7F4EF]/75 transition-colors hover:text-[#C29B61]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services List */}
          <div className="lg:col-span-3">
            <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[#C29B61]">
              Specialties
            </h4>
            <ul className="mt-5 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/#services"
                    className="font-sans text-sm text-[#F7F4EF]/75 transition-colors hover:text-[#C29B61]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom Details */}
          <div className="lg:col-span-3">
            <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[#C29B61]">
              Showroom &amp; Hours
            </h4>
            <div className="mt-5 space-y-4 font-sans text-sm text-[#F7F4EF]/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C29B61]" />
                <span>{BUSINESS_INFO.address}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C29B61]" />
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="font-medium text-[#F7F4EF] hover:text-[#C29B61]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C29B61]" />
                <span>{BUSINESS_INFO.hours}</span>
              </div>

              <a
                href={BUSINESS_INFO.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#C29B61] hover:underline"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#C29B61]/18 pt-7 text-center sm:flex-row sm:text-left">
          <p className="font-sans text-xs text-[#F7F4EF]/55">
            &copy; 2026 Home View. All rights reserved.
          </p>
          <p className="font-sans text-xs text-[#F7F4EF]/55">
            Bespoke Interiors &amp; Architectural Wall Finishes — Karachi,
            Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}
