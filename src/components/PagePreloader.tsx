"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";
import {
  HERO_IMAGE_URL,
  PORTFOLIO_ITEMS,
  SERVICES,
} from "@/data/homeViewData";

const SESSION_PRELOAD_KEY = "hv_preloaded";
const MAX_PRELOAD_MS = 2200;

export function PagePreloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(14);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_PRELOAD_KEY) === "1") {
        const fastTimer = window.setTimeout(() => setVisible(false), 0);
        return () => window.clearTimeout(fastTimer);
      }
    } catch {
      // Proceed with preloader if sessionStorage is unavailable
    }

    let cancelled = false;
    const criticalUrls = [
      HERO_IMAGE_URL,
      ...SERVICES.map((s) => s.image),
      ...PORTFOLIO_ITEMS.slice(0, 6).map((p) => p.image),
    ];

    const total = criticalUrls.length;
    let loaded = 0;

    const finishPreload = () => {
      if (cancelled) return;
      cancelled = true;
      setProgress(100);
      try {
        sessionStorage.setItem(SESSION_PRELOAD_KEY, "1");
        document.documentElement.setAttribute("data-preloaded", "1");
      } catch {
        // Ignore storage errors
      }
      window.setTimeout(() => {
        setVisible(false);
      }, 220);
    };

    // Strict max cap of 2.2 seconds so the site never hangs on slow internet
    const maxCapTimer = window.setTimeout(finishPreload, MAX_PRELOAD_MS);

    criticalUrls.forEach((src) => {
      const img = new window.Image();
      img.decoding = "async";
      try {
        (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority =
          "high";
      } catch {
        // Ignore if unsupported
      }

      const onSettle = () => {
        if (cancelled) return;
        loaded += 1;
        const pct = Math.min(96, Math.round((loaded / total) * 92) + 8);
        setProgress(pct);
        if (loaded >= total) {
          window.clearTimeout(maxCapTimer);
          finishPreload();
        }
      };

      img.onload = onSettle;
      img.onerror = onSettle;
      img.src = src;
    });

    return () => {
      cancelled = true;
      window.clearTimeout(maxCapTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          aria-hidden="true"
          className="hv-preloader-curtain fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1C1613] px-6 text-[#F7F4EF]"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center"
          >
            <BrandLogo variant="light" />
            <div className="mt-7 h-[2px] w-52 overflow-hidden rounded-full bg-[#C29B61]/20">
              <div
                className="h-full rounded-full bg-[#C29B61] transition-all duration-200 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-3 font-sans text-[10px] font-medium uppercase tracking-[0.32em] text-[#C29B61]/80">
              Preparing Karachi Studio Gallery
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
