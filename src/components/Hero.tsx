"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Sparkles } from "lucide-react";
import { HERO_IMAGE_URL } from "@/data/homeViewData";

const HERO_STATS = [
  "500+ Spaces Transformed",
  "Imported Korean & China Collections",
  "Custom Wide-Format Mural Printing",
  "Open Daily 12 PM to 12 AM",
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#1C1613] text-[#F7F4EF]"
    >
      {/* Full-Bleed Architectural Background with Subtle Ken Burns Slow Zoom */}
      <div className="absolute inset-0 overflow-hidden bg-[#2A201B]">
        <motion.img
          src={HERO_IMAGE_URL}
          alt="Luxury dark walnut living room interior designed by Home View Karachi"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          initial={{ scale: 1.0 }}
          animate={{ scale: 1.08 }}
          transition={{
            duration: 22,
            ease: "easeOut",
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#1C1613]/85 via-[#1C1613]/55 to-[#1C1613]/85"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_25%_35%,rgba(194,155,97,0.12),transparent_55%)]"
          aria-hidden="true"
        />
      </div>

      {/* Top Spacer for Sticky Navbar */}
      <div className="h-24 sm:h-28" />

      {/* Center Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#C29B61]/35 bg-[#1C1613]/60 px-4 py-1.5 backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C29B61]" />
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-[#E6D5B8]">
              Karachi&apos;s Bespoke Interior Studio
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: "easeOut" }}
            className="mt-6 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.01em] text-[#F7F4EF] sm:text-5xl md:text-6xl lg:text-[68px]"
          >
            Spaces Crafted in{" "}
            <span className="italic text-[#C29B61]">Warmth, Texture</span> &amp;
            Timeless Elegance.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease: "easeOut" }}
            className="mt-6 max-w-2xl font-sans text-base font-light leading-relaxed text-[#F7F4EF]/85 sm:text-lg"
          >
            From full home interiors and walnut joinery to imported Korean &amp;
            China wallpapers, custom wide-format murals, natural fiber shades,
            and turnkey installations across Karachi.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.36, ease: "easeOut" }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <a
              href="#estimator"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C29B61] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1613] shadow-[0_10px_30px_rgba(194,155,97,0.28)] transition-all duration-300 hover:bg-[#A8824A] hover:text-[#F7F4EF]"
            >
              <span>Get Instant Quote</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#collections"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F7F4EF]/30 bg-[#F7F4EF]/10 px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#F7F4EF] backdrop-blur-md transition-all duration-300 hover:border-[#C29B61] hover:bg-[#C29B61]/15"
            >
              <span>Explore Collections</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Luxury Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.48 }}
        className="relative z-10 border-t border-[#C29B61]/22 bg-[#1C1613]/75 backdrop-blur-md"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#C29B61]/15 px-4 sm:grid-cols-2 sm:divide-y-0 sm:divide-x sm:px-6 lg:grid-cols-4 lg:px-8">
          {HERO_STATS.map((stat) => (
            <div
              key={stat}
              className="flex items-center gap-3 py-3.5 sm:px-5 first:sm:pl-0 last:sm:pr-0"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C29B61]" />
              <span className="font-sans text-xs font-medium tracking-[0.06em] text-[#F7F4EF]/85">
                {stat}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
