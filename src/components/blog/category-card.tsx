import React from "react";
import Link from "next/link";
import { BlogCategory } from "@/types/blog";

interface CategoryCardProps {
  category: BlogCategory;
  index: number;
  count?: number;
}

export function CategoryCard({ category, index, count }: CategoryCardProps) {
  const indexFormatted = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/blog/category/${category.slug}`}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-sm border border-[#292624]/10 bg-[#FFFFFF] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#B32625]/40 hover:shadow-[0_16px_36px_rgba(41,38,36,0.06)] sm:p-8 ${
        index === 4 ? "sm:col-span-2 lg:col-span-1" : ""
      }`}
    >
      {/* Subtle top indicator bar */}
      <div
        className="absolute left-0 top-0 h-1 w-0 transition-all duration-500 group-hover:w-full"
        style={{ backgroundColor: category.accentColor || "#000000" }}
      />

      <div>
        {/* Top meta */}
        <div className="mb-6 flex items-center justify-between">
          <span className="font-body text-xs font-semibold tracking-wider text-[#7A6340]">
            {indexFormatted}
          </span>
          {typeof count === "number" && (
            <span className="rounded-sm bg-[#EFE9DF] px-2.5 py-0.5 font-body text-xs font-normal tracking-wide text-[#514A45]">
              {count} {count === 1 ? "Article" : "Articles"}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-heading text-2xl font-semibold tracking-[-0.01em] text-[#292624] transition-colors duration-300 group-hover:text-[#B32625]">
          {category.title}
        </h3>

        {/* Subtitle */}
        {category.subtitle && (
          <span className="mt-1 block font-body text-xs font-normal uppercase tracking-[0.16em] text-[#635B53]">
            {category.subtitle}
          </span>
        )}

        {/* Description */}
        <p className="mt-4 font-body text-sm font-normal leading-7 text-[#514A45]">
          {category.description}
        </p>
      </div>

      {/* CTA footer */}
      <div className="mt-8 flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#292624] transition-colors duration-300 group-hover:text-[#B32625]">
        <span>Explore Category</span>
      </div>
    </Link>
  );
}
