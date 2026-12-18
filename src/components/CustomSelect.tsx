"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

export interface CustomSelectOption {
  value: string;
  label: string;
  hint?: string;
}

interface CustomSelectProps {
  id?: string;
  label: string;
  value: string;
  options: CustomSelectOption[];
  onChange: (value: string) => void;
}

export function CustomSelect({
  id,
  label,
  value,
  options,
  onChange,
}: CustomSelectProps) {
  const generatedId = useId();
  const controlId = id || generatedId;
  const listboxId = `${controlId}-listbox`;

  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(() =>
    Math.max(
      0,
      options.findIndex((o) => o.value === value)
    )
  );

  const containerRef = useRef<HTMLDivElement | null>(null);

  const selectedOption =
    options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  function openMenu() {
    const currentIdx = Math.max(
      0,
      options.findIndex((o) => o.value === value)
    );
    setHighlightedIndex(currentIdx);
    setOpen(true);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLButtonElement>) {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openMenu();
      }
      return;
    }

    switch (e.key) {
      case "Escape":
        e.preventDefault();
        setOpen(false);
        break;
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) => (prev + 1) % options.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) => (prev - 1 + options.length) % options.length);
        break;
      case "Home":
        e.preventDefault();
        setHighlightedIndex(0);
        break;
      case "End":
        e.preventDefault();
        setHighlightedIndex(options.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (options[highlightedIndex]) {
          onChange(options[highlightedIndex].value);
        }
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  }

  return (
    <div ref={containerRef} className="relative">
      <label
        htmlFor={controlId}
        className="mb-1.5 block font-sans text-[11px] font-semibold uppercase tracking-wider text-[#4A3426] dark:text-[#E6D5B8]"
      >
        {label}
      </label>

      <button
        id={controlId}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleKeyDown}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left font-sans text-sm transition-all duration-200 ${
          open
            ? "border-[#C29B61] bg-[#FFFFFF] ring-2 ring-[#C29B61]/20 dark:bg-[#1C1613]"
            : "border-[#4A3426]/20 bg-[#F7F4EF]/70 hover:border-[#C29B61]/70 dark:border-[#C29B61]/25 dark:bg-[#1C1613]/85"
        } text-[#1F1A17] dark:text-[#F7F4EF] focus:border-[#C29B61] focus:outline-none focus:ring-2 focus:ring-[#C29B61]/20`}
      >
        <span className="truncate font-medium">{selectedOption?.label}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 text-[#A8824A] dark:text-[#C29B61]"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listboxId}
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="absolute right-0 left-0 z-30 mt-2 max-h-64 overflow-y-auto rounded-xl border border-[#4A3426]/18 bg-[#FFFFFF] p-1.5 shadow-[0_18px_45px_rgba(28,22,19,0.16)] dark:border-[#C29B61]/30 dark:bg-[#241C18] dark:shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
          >
            {options.map((opt, index) => {
              const isSelected = opt.value === value;
              const isHighlighted = index === highlightedIndex;
              return (
                <li
                  key={opt.value}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 font-sans text-xs transition-colors ${
                    isSelected
                      ? "bg-[#C29B61]/18 font-semibold text-[#1F1A17] dark:bg-[#C29B61]/22 dark:text-[#F7F4EF]"
                      : isHighlighted
                      ? "bg-[#EFEAE1] text-[#1F1A17] dark:bg-[#2B221D] dark:text-[#F7F4EF]"
                      : "text-[#4A3426] dark:text-[#C8BEB3]"
                  }`}
                >
                  <div className="flex flex-col">
                    <span>{opt.label}</span>
                    {opt.hint && (
                      <span className="mt-0.5 text-[10px] text-[#6B5E54] dark:text-[#C8BEB3]/75">
                        {opt.hint}
                      </span>
                    )}
                  </div>
                  {isSelected && (
                    <Check className="h-4 w-4 shrink-0 text-[#A8824A] dark:text-[#C29B61]" />
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
