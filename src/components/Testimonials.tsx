"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/homeViewData";

export function Testimonials() {
  return (
    <section className="bg-[#EFEAE1] py-20 text-[#1F1A17] transition-colors duration-300 dark:bg-[#17120F] dark:text-[#F7F4EF] sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-[#A8824A] dark:text-[#C29B61]">
            Client Stories Across Karachi
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1F1A17] dark:text-[#F7F4EF] sm:text-4xl lg:text-5xl">
            Trusted in Homes &amp; Executive Suites{" "}
            <span className="italic text-[#4A3426] dark:text-[#C29B61]">
              Citywide
            </span>
            .
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-2xl border border-[#4A3426]/14 bg-[#FFFFFF] p-7 shadow-[0_12px_35px_rgba(28,22,19,0.04)] transition-colors dark:border-[#C29B61]/20 dark:bg-[#241C18] sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-1 text-[#C29B61]"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#C29B61] text-[#C29B61]"
                      />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-[#C29B61]/45" />
                </div>

                <p className="mt-5 font-serif text-xl italic leading-relaxed text-[#1F1A17] dark:text-[#F7F4EF] sm:text-[22px]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-[#4A3426]/12 pt-5 dark:border-[#C29B61]/18">
                <div>
                  <cite className="block font-sans text-sm font-semibold not-italic text-[#1F1A17] dark:text-[#F7F4EF]">
                    {item.name}
                  </cite>
                  <span className="font-sans text-xs text-[#6B5E54] dark:text-[#C8BEB3]">
                    {item.neighborhood}
                  </span>
                </div>
                <span className="rounded-full border border-[#C29B61]/40 bg-[#F7F4EF] px-3 py-1 font-sans text-[11px] font-medium text-[#4A3426] dark:bg-[#1C1613] dark:text-[#E6D5B8]">
                  {item.project}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
