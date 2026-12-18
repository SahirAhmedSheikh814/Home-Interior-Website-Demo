"use client";

import React from "react";
import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/homeViewData";

export function Process() {
  return (
    <section
      id="process"
      className="bg-[#F7F4EF] py-20 text-[#1F1A17] transition-colors duration-300 dark:bg-[#1C1613] dark:text-[#F7F4EF] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#4A3426]/14 pb-10 dark:border-[#C29B61]/20 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-[#A8824A] dark:text-[#C29B61]">
              Craftsmanship &amp; Execution
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1F1A17] dark:text-[#F7F4EF] sm:text-4xl lg:text-5xl">
              From First Sample to{" "}
              <span className="italic text-[#4A3426] dark:text-[#C29B61]">
                Zero-Mess
              </span>{" "}
              Installation.
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed text-[#6B5E54] dark:text-[#C8BEB3]">
            A disciplined four-step workflow designed around your schedule in
            Karachi—transparent timelines, precision measurement, and bespoke
            finishing.
          </p>
        </div>

        {/* Horizontal Timeline on Desktop / Vertical on Mobile */}
        <div className="relative mt-14">
          {/* Desktop Connecting Brass Line */}
          <div
            className="pointer-events-none absolute top-11 left-0 right-0 hidden h-px bg-gradient-to-r from-[#C29B61]/15 via-[#C29B61]/60 to-[#C29B61]/15 lg:block"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.numeral}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="relative flex flex-col rounded-2xl border border-[#4A3426]/14 bg-[#FFFFFF] p-6 shadow-[0_10px_30px_rgba(28,22,19,0.03)] transition-colors dark:border-[#C29B61]/20 dark:bg-[#241C18] sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#C29B61]/55 bg-[#F7F4EF] font-serif text-xl font-semibold text-[#4A3426] dark:bg-[#1C1613] dark:text-[#C29B61]">
                    {step.numeral}
                  </span>
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A8824A] dark:text-[#C29B61]">
                    Step {step.numeral}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-2xl font-semibold text-[#1F1A17] dark:text-[#F7F4EF]">
                  {step.title}
                </h3>
                <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-[#6B5E54] dark:text-[#C8BEB3]">
                  {step.description}
                </p>

                <div className="mt-5 border-t border-[#4A3426]/10 pt-3.5 dark:border-[#C29B61]/18">
                  <span className="font-sans text-[11px] font-medium tracking-wide text-[#4A3426] dark:text-[#E6D5B8]">
                    {step.detail}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
