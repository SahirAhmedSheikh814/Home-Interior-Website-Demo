"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
} from "@/data/homeViewData";

export function Portfolio() {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("All");

  const filteredItems =
    activeCategory === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="collections"
      className="bg-[#EFEAE1] py-20 text-[#1F1A17] transition-colors duration-300 dark:bg-[#17120F] dark:text-[#F7F4EF] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-[#A8824A] dark:text-[#C29B61]">
              Curated Portfolio &amp; Collections
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1F1A17] dark:text-[#F7F4EF] sm:text-4xl lg:text-5xl">
              Installed Across{" "}
              <span className="italic text-[#4A3426] dark:text-[#C29B61]">
                Karachi&apos;s
              </span>{" "}
              Finest Addresses.
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed text-[#6B5E54] dark:text-[#C8BEB3]">
            Browse signature transformations from DHA, Clifton, PECHS, and
            Bahadurabad. Select any project to explore full multi-angle views
            and specifications.
          </p>
        </div>

        {/* Animated Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter portfolio collections"
          className="mt-10 flex flex-wrap gap-2 border-b border-[#4A3426]/12 pb-6 dark:border-[#C29B61]/20"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-4 py-2 font-sans text-xs font-medium tracking-[0.06em] transition-colors duration-200 ${
                  isActive
                    ? "text-[#F7F4EF] dark:text-[#1C1613]"
                    : "text-[#4A3426] hover:bg-[#4A3426]/8 dark:text-[#C8BEB3] dark:hover:bg-[#C29B61]/12"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="collections-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#1C1613] dark:bg-[#C29B61]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* 3-Column Luxury Gallery Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <Link
                  href={`/collections/${item.slug}`}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#4A3426]/14 bg-[#FFFFFF] text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C29B61]/70 hover:shadow-[0_20px_45px_rgba(28,22,19,0.12)] focus:outline-none focus:ring-2 focus:ring-[#C29B61] dark:border-[#C29B61]/22 dark:bg-[#241C18]"
                >
                  <div className="relative h-72 w-full overflow-hidden bg-[#2A201B]">
                    <Image
                      src={item.image}
                      alt={`${item.title} — ${item.neighborhood}`}
                      fill
                      loading={idx < 6 ? "eager" : "lazy"}
                      decoding="async"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#1C1613]/85 via-[#1C1613]/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95"
                      aria-hidden="true"
                    />

                    {/* Top Category & Open Pill */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="rounded-full border border-[#C29B61]/40 bg-[#1C1613]/75 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E6D5B8] backdrop-blur-sm">
                        {item.category}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F4EF]/90 text-[#1C1613] opacity-90 transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#C29B61]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    {/* Hover Caption Overlay */}
                    <div className="absolute bottom-4 left-5 right-5 text-[#F7F4EF]">
                      <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#C29B61]">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span>{item.neighborhood}</span>
                      </div>
                      <h3 className="mt-1 font-serif text-xl font-medium leading-snug text-[#F7F4EF]">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-sans text-[11px] text-[#E6D5B8]/80">
                        View {item.gallery.length} Angles &amp; Specifications
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
