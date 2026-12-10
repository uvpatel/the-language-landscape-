import React from "react";

interface SectionHeaderProps {
  heading: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeader({
  heading,
  description,
  align = "left",
  light = false,
  as = "h2",
  className = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const HeadingTag = as;

  return (
    <div
      className={`max-w-3xl ${
        isCenter ? "mx-auto text-center" : ""
      } ${className}`}
    >
      <HeadingTag
        className={`font-heading tracking-[-0.03em] ${
          as === "h1"
            ? "text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08]"
            : "text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-[1.12]"
        } ${light ? "text-[#F8F5EF]" : "text-[#292624]"}`}
      >
        {heading}
      </HeadingTag>

      {description && (
        <p
          className={`mt-4 font-body text-sm font-normal leading-7 sm:mt-5 sm:text-base sm:leading-8 ${
            light ? "text-[#EFE9DF]/85" : "text-[#514A45]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
