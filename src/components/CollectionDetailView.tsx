"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Calculator,
  Check,
  ChevronRight,
  MapPin,
  Maximize2,
  MessageCircle,
  X,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  type PortfolioItem,
} from "@/data/homeViewData";

interface CollectionDetailViewProps {
  item: PortfolioItem;
  related: PortfolioItem[];
}

export function CollectionDetailView({
  item,
  related,
}: CollectionDetailViewProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const currentPhoto = item.gallery[activeIndex] ?? item.gallery[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomOpen(false);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % item.gallery.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => (prev - 1 + item.gallery.length) % item.gallery.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item.gallery.length]);

  useEffect(() => {
    if (zoomOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [zoomOpen]);

  const specRows = [
    { label: "Material / Finish", value: item.specifications.materialFinish },
    { label: "Origin / Grade", value: item.specifications.originGrade },
    { label: "Ideal Spaces", value: item.specifications.idealSpaces },
    {
      label: "Installation Time",
      value: item.specifications.installationTime,
    },
    {
      label: "Durability & Care",
      value: item.specifications.durabilityMaintenance,
    },
    {
      label: "Starting Price (PKR)",
      value: item.specifications.startingPricePkr,
    },
  ];

  const whatsappInquiryUrl = buildWhatsAppUrl(
    `Salam Home View! I explored "${item.title}" (${item.category} — ${item.neighborhood}) on your website and would like to inquire about samples and installation for my space.`
  );

  const estimatorHref = `/?service=${encodeURIComponent(
    item.estimatorService
  )}#estimator`;

  return (
    <div className="min-h-screen bg-[#F7F4EF] pt-28 pb-20 text-[#1F1A17] transition-colors duration-300 dark:bg-[#1C1613] dark:text-[#F7F4EF] sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Back Link */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#4A3426]/14 pb-5 dark:border-[#C29B61]/20">
          <Link
            href="/#collections"
            className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#4A3426] transition-colors hover:text-[#A8824A] dark:text-[#C29B61] dark:hover:text-[#E6D5B8]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Collections</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 font-sans text-xs text-[#6B5E54] dark:text-[#C8BEB3]"
          >
            <Link href="/" className="hover:text-[#A8824A] dark:hover:text-[#C29B61]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            <Link
              href="/#collections"
              className="hover:text-[#A8824A] dark:hover:text-[#C29B61]"
            >
              Collections
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            <span className="font-medium text-[#1F1A17] dark:text-[#F7F4EF]">
              {item.title}
            </span>
          </nav>
        </div>

        {/* Main 2-Column Showcase */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Interactive Multi-Image Gallery */}
          <div className="lg:col-span-7">
            <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[#4A3426]/14 bg-[#2A201B] shadow-lg dark:border-[#C29B61]/25">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPhoto.banner}
                  initial={{ opacity: 0.45 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.45 }}
                  transition={{ duration: 0.3 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={currentPhoto.banner}
                    alt={`${item.title} — ${currentPhoto.caption}`}
                    fill
                    loading="eager"
                    decoding="async"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Open full-screen photo view"
                className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full border border-[#C29B61]/40 bg-[#1C1613]/80 px-4 py-2 font-sans text-xs font-medium text-[#F7F4EF] backdrop-blur-md transition-all hover:bg-[#C29B61] hover:text-[#1C1613]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Expand View</span>
              </button>

              <div className="pointer-events-none absolute bottom-4 left-4 max-w-[65%] rounded-xl bg-[#1C1613]/75 px-3.5 py-2 backdrop-blur-sm">
                <p className="font-sans text-xs text-[#F7F4EF]/90">
                  {currentPhoto.caption}
                </p>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="mt-4 grid grid-cols-4 gap-3 sm:gap-4">
              {item.gallery.map((photo, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={photo.thumb + index}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`View gallery photo ${index + 1}`}
                    className={`relative aspect-[16/10] overflow-hidden rounded-xl border-2 bg-[#2A201B] transition-all duration-200 ${
                      isActive
                        ? "border-[#C29B61] ring-2 ring-[#C29B61]/35"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={photo.thumb}
                      alt={photo.caption}
                      fill
                      loading="eager"
                      decoding="async"
                      sizes="180px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Project Details Panel */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[#C29B61]/55 bg-[#EFEAE1] px-3.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4A3426] dark:bg-[#241C18] dark:text-[#C29B61]">
                  {item.category}
                </span>
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#A8824A] dark:text-[#E6D5B8]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{item.neighborhood}</span>
                </span>
              </div>

              <h1 className="mt-4 font-serif text-3xl font-medium leading-tight text-[#1F1A17] dark:text-[#F7F4EF] sm:text-4xl lg:text-[42px]">
                {item.title}
              </h1>

              <div className="mt-5 space-y-4 font-sans text-sm leading-relaxed text-[#6B5E54] dark:text-[#C8BEB3] sm:text-[15px]">
                <p>{item.overview[0]}</p>
                <p>{item.overview[1]}</p>
              </div>

              {/* Architectural Highlights */}
              <div className="mt-7 rounded-2xl border border-[#4A3426]/14 bg-[#EFEAE1]/70 p-5 dark:border-[#C29B61]/20 dark:bg-[#241C18]">
                <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#4A3426] dark:text-[#C29B61]">
                  Architectural Highlights
                </h2>
                <ul className="mt-3.5 space-y-2.5">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2.5 font-sans text-xs leading-relaxed text-[#1F1A17] dark:text-[#F7F4EF]/90"
                    >
                      <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#C29B61]/20 text-[#A8824A] dark:text-[#C29B61]">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Conversion CTAs */}
            <div className="mt-7 flex flex-col gap-3">
              <a
                href={whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#C29B61] px-6 py-4 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1613] shadow-[0_10px_25px_rgba(194,155,97,0.28)] transition-all hover:bg-[#A8824A] hover:text-[#F7F4EF]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Inquire About This Look on WhatsApp</span>
              </a>

              <Link
                href={estimatorHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#4A3426]/25 bg-[#FFFFFF] px-6 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1A17] transition-colors hover:border-[#C29B61] hover:text-[#A8824A] dark:border-[#C29B61]/35 dark:bg-[#241C18] dark:text-[#F7F4EF] dark:hover:bg-[#2B221D]"
              >
                <Calculator className="h-4 w-4 text-[#C29B61]" />
                <span>Calculate Cost for This Style</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Luxury Specifications Grid */}
        <section className="mt-16 rounded-2xl border border-[#4A3426]/14 bg-[#FFFFFF] p-6 shadow-sm dark:border-[#C29B61]/22 dark:bg-[#241C18] sm:p-8">
          <div className="border-b border-[#4A3426]/12 pb-4 dark:border-[#C29B61]/18">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A8824A] dark:text-[#C29B61]">
              Technical &amp; Material Dossier
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#1F1A17] dark:text-[#F7F4EF] sm:text-3xl">
              Collection Specifications
            </h2>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {specRows.map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl border border-[#4A3426]/10 bg-[#F7F4EF]/70 p-4 dark:border-[#C29B61]/15 dark:bg-[#1C1613]"
              >
                <dt className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B5E54] dark:text-[#C8BEB3]">
                  {spec.label}
                </dt>
                <dd className="mt-1.5 font-sans text-sm font-medium text-[#1F1A17] dark:text-[#F7F4EF]">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Related Collections Section */}
        <section className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#4A3426]/14 pb-6 dark:border-[#C29B61]/20">
            <div>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A8824A] dark:text-[#C29B61]">
                Continue Exploring
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#1F1A17] dark:text-[#F7F4EF]">
                Related Karachi Collections
              </h2>
            </div>

            <Link
              href="/#collections"
              className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#4A3426] hover:text-[#A8824A] dark:text-[#C29B61]"
            >
              <span>View All Collections</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.id}
                href={`/collections/${rel.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#4A3426]/14 bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1 hover:border-[#C29B61]/70 hover:shadow-lg dark:border-[#C29B61]/20 dark:bg-[#241C18]"
              >
                <div className="relative h-60 w-full overflow-hidden bg-[#2A201B]">
                  <Image
                    src={rel.image}
                    alt={rel.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1613]/85 via-[#1C1613]/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-[#F7F4EF]">
                    <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C29B61]">
                      {rel.category} • {rel.neighborhood}
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-medium">
                      {rel.title}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Optional Full-Screen Photo Zoom Modal */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#1C1613]/92 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${item.title} full screen image`}
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close full-screen preview"
              className="absolute top-5 right-5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C29B61]/40 bg-[#1C1613] text-[#F7F4EF] hover:bg-[#C29B61] hover:text-[#1C1613]"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative aspect-[16/10] w-full max-w-5xl overflow-hidden rounded-2xl border border-[#C29B61]/30 bg-[#2A201B]"
            >
              <Image
                src={currentPhoto.banner}
                alt={currentPhoto.caption}
                fill
                sizes="95vw"
                className="object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
