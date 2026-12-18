import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  compact = false,
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Architectural Geometric Monogram: Abstract "HV" Window / Doorway Silhouette */}
      <svg
        width={compact ? 30 : 38}
        height={compact ? 30 : 38}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer Architectural Frame */}
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          stroke="#C29B61"
          strokeWidth="1.4"
        />
        {/* Inner Window / Portal Arch Hint */}
        <path
          d="M8 32V11C8 9.34315 9.34315 8 11 8H29C30.6569 8 32 9.34315 32 11V32"
          stroke="#C29B61"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        {/* Left & Right Pillars forming 'H' */}
        <path
          d="M13 13V28M20.5 13V28M13 20.5H20.5"
          stroke="#C29B61"
          strokeWidth="1.7"
          strokeLinecap="square"
        />
        {/* Diagonal Perspective Frame forming 'V' */}
        <path
          d="M21 13L25 27.5L29 13"
          stroke={isLight ? "#F7F4EF" : "#1F1A17"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Threshold Baseline */}
        <line
          x1="7"
          y1="32"
          x2="33"
          y2="32"
          stroke="#C29B61"
          strokeWidth="1.3"
        />
      </svg>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-serif text-[19px] sm:text-[21px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 ${
              isLight ? "text-[#F7F4EF]" : "text-[#1F1A17]"
            }`}
          >
            HOME VIEW
          </span>
          <span
            className={`mt-1 font-sans text-[9px] font-medium uppercase tracking-[0.35em] transition-colors duration-300 ${
              isLight ? "text-[#C29B61]" : "text-[#6B5E54]"
            }`}
          >
            INTERIORS &amp; WALLPAPERS
          </span>
        </div>
      )}
    </div>
  );
}
