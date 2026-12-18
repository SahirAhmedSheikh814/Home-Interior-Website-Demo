"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useTheme } from "./ThemeProvider";
import { BUSINESS_INFO } from "@/data/homeViewData";

const NAV_LINKS = [
  { label: "HOME", href: "/#home" },
  { label: "SERVICES", href: "/#services" },
  { label: "COLLECTIONS", href: "/#collections" },
  { label: "ESTIMATOR", href: "/#estimator" },
  { label: "PROCESS", href: "/#process" },
  { label: "CONTACT", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { theme, toggleTheme } = useTheme();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY >= 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const overHeroTransparent = isHome && !scrolled;
  const brandVariant: "light" | "dark" = overHeroTransparent
    ? "light"
    : theme === "dark"
    ? "light"
    : "dark";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-400 ${
          overHeroTransparent
            ? "bg-gradient-to-b from-[#1C1613]/75 to-transparent py-5"
            : "bg-[#F7F4EF]/95 dark:bg-[#1C1613]/95 backdrop-blur-md border-b border-[#4A3426]/12 dark:border-[#C29B61]/20 py-3.5 shadow-[0_8px_30px_rgba(28,22,19,0.08)]"
        }`}
      >
        <div className="mx-auto grid w-full max-w-[1400px] grid-cols-[auto_auto] items-center justify-between px-5 sm:px-6 lg:grid-cols-[auto_1fr_auto] lg:px-10">
          {/* Far Left: Brand Logo */}
          <Link
            href="/#home"
            aria-label="Home View Karachi Home"
            className="shrink-0"
          >
            <BrandLogo variant={brandVariant} />
          </Link>

          {/* Dead Center: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-center gap-7 xl:gap-9 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[12px] font-medium tracking-[0.14em] uppercase transition-colors duration-200 whitespace-nowrap ${
                  overHeroTransparent
                    ? "text-[#F7F4EF]/90 hover:text-[#C29B61]"
                    : "text-[#1F1A17]/85 hover:text-[#A8824A] dark:text-[#F7F4EF]/85 dark:hover:text-[#C29B61]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Far Right: Theme Toggler + Book Consultation (Desktop) */}
          <div className="hidden items-center justify-end gap-4 lg:flex">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to Light Theme"
                  : "Switch to Dark Theme"
              }
              title={
                theme === "dark"
                  ? "Switch to Light Theme"
                  : "Switch to Dark Theme"
              }
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 ${
                overHeroTransparent
                  ? "border-[#F7F4EF]/25 bg-[#1C1613]/40 text-[#F7F4EF] hover:border-[#C29B61] hover:text-[#C29B61]"
                  : "border-[#4A3426]/18 bg-[#EFEAE1]/70 text-[#1F1A17] hover:border-[#C29B61] hover:text-[#A8824A] dark:border-[#C29B61]/30 dark:bg-[#241C18] dark:text-[#C29B61] dark:hover:bg-[#2B221D]"
              }`}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C29B61] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1C1613] shadow-sm transition-all duration-200 hover:bg-[#A8824A] hover:text-[#F7F4EF] whitespace-nowrap"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Header Right: Strictly Hamburger Menu Only */}
          <div className="flex items-center justify-end lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                overHeroTransparent
                  ? "border-[#F7F4EF]/30 bg-[#1C1613]/40 text-[#F7F4EF]"
                  : "border-[#4A3426]/20 bg-[#EFEAE1]/70 text-[#1F1A17] dark:border-[#C29B61]/30 dark:bg-[#241C18] dark:text-[#F7F4EF]"
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-[#1C1613]/70 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="absolute top-0 right-0 bottom-0 flex w-[85%] max-w-sm flex-col justify-between border-l border-[#4A3426]/15 bg-[#F7F4EF] p-6 text-[#1F1A17] shadow-2xl dark:border-[#C29B61]/25 dark:bg-[#1C1613] dark:text-[#F7F4EF]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#4A3426]/15 pb-5 dark:border-[#C29B61]/20">
                  <BrandLogo variant={theme === "dark" ? "light" : "dark"} />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#4A3426]/20 text-[#1F1A17] hover:border-[#C29B61] dark:border-[#C29B61]/30 dark:text-[#F7F4EF]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1">
                  {NAV_LINKS.map((link, index) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between border-b border-[#4A3426]/10 py-3.5 font-serif text-2xl transition-colors hover:text-[#A8824A] dark:border-[#C29B61]/12 dark:hover:text-[#C29B61]"
                    >
                      <span>{link.label}</span>
                      <span className="font-sans text-[11px] tracking-widest text-[#C29B61]">
                        0{index + 1}
                      </span>
                    </Link>
                  ))}
                </nav>

                {/* Mobile Theme Toggler Inside Drawer */}
                <div className="mt-6 flex items-center justify-between rounded-xl border border-[#4A3426]/14 bg-[#EFEAE1] px-4 py-3 dark:border-[#C29B61]/25 dark:bg-[#241C18]">
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#4A3426] dark:text-[#E6D5B8]">
                    {theme === "dark" ? "Dark Theme Active" : "Light Theme Active"}
                  </span>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label="Toggle Light and Dark theme"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1C1613] px-3.5 py-1.5 font-sans text-xs font-medium text-[#F7F4EF] dark:bg-[#C29B61] dark:text-[#1C1613]"
                  >
                    {theme === "dark" ? (
                      <>
                        <Sun className="h-3.5 w-3.5" />
                        <span>Light</span>
                      </>
                    ) : (
                      <>
                        <Moon className="h-3.5 w-3.5" />
                        <span>Dark</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-4 border-t border-[#4A3426]/15 pt-5 dark:border-[#C29B61]/20">
                <div className="text-xs leading-relaxed text-[#6B5E54] dark:text-[#C8BEB3]">
                  <p className="mb-1 font-medium uppercase tracking-[0.2em] text-[#A8824A] dark:text-[#C29B61]">
                    Karachi Showroom
                  </p>
                  <p>{BUSINESS_INFO.shortAddress}</p>
                  <p className="mt-1">{BUSINESS_INFO.hours}</p>
                </div>

                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C29B61] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1613]"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
