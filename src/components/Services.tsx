"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/homeViewData";
import type { EstimatorServiceKey } from "@/lib/pricing";

interface ServicesProps {
  onSelectService: (service: EstimatorServiceKey) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="services"
      className="relative bg-[#F7F4EF] py-20 text-[#1F1A17] transition-colors duration-300 dark:bg-[#1C1613] dark:text-[#F7F4EF] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#4A3426]/15 pb-10 dark:border-[#C29B61]/20 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-[#A8824A] dark:text-[#C29B61]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Signature Craftsmanship</span>
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1F1A17] dark:text-[#F7F4EF] sm:text-4xl lg:text-5xl">
              Six Disciplines of{" "}
              <span className="italic text-[#4A3426] dark:text-[#C29B61]">
                Architectural
              </span>{" "}
              Living.
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed text-[#6B5E54] dark:text-[#C8BEB3]">
            Every texture, wallcovering, shade, and custom wood detail is curated
            for Karachi&apos;s climate and lifestyle—measured free and installed
            by our in-house artisans.
          </p>
        </div>

        {/* Strict Symmetrical 50/50 Grid */}
        <div className="mt-14 grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {SERVICES.map((service: ServiceItem, index: number) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.55, delay: (index % 2) * 0.08 }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#4A3426]/14 bg-[#EFEAE1]/70 transition-all duration-300 hover:border-[#C29B61]/70 hover:bg-[#FFFFFF] hover:shadow-[0_20px_50px_rgba(28,22,19,0.08)] dark:border-[#C29B61]/20 dark:bg-[#241C18] dark:hover:border-[#C29B61]/60 dark:hover:bg-[#2B221D]"
            >
              {/* Uniform 16:10 Image Container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#2A201B]">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  loading="eager"
                  decoding="async"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#1C1613]/80 via-[#1C1613]/20 to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="rounded-full border border-[#C29B61]/40 bg-[#1C1613]/75 px-3 py-1 font-sans text-[11px] font-medium tracking-[0.2em] text-[#C29B61] backdrop-blur-sm">
                    {service.number}
                  </span>
                  <span className="rounded-full bg-[#F7F4EF]/90 px-3 py-1 font-sans text-[11px] font-semibold text-[#1F1A17] backdrop-blur-sm">
                    {service.startingHint}
                  </span>
                </div>

                <div className="absolute bottom-4 left-5 right-5 flex flex-wrap gap-2">
                  {service.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#F7F4EF]/20 bg-[#1C1613]/65 px-2.5 py-0.5 font-sans text-[11px] text-[#F7F4EF]/90 backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Body with Aligned Footer Action */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1F1A17] dark:text-[#F7F4EF] sm:text-[26px]">
                    {service.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[#6B5E54] dark:text-[#C8BEB3]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#4A3426]/12 pt-5 dark:border-[#C29B61]/18">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.estimatorLabel)}
                    className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#4A3426] transition-colors group-hover:text-[#A8824A] dark:text-[#E6D5B8] dark:group-hover:text-[#C29B61]"
                  >
                    <span>Request Sample / Quote</span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#C29B61]/45 bg-[#C29B61]/10 text-[#A8824A] transition-all duration-300 group-hover:bg-[#C29B61] group-hover:text-[#1C1613] dark:text-[#C29B61]">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
