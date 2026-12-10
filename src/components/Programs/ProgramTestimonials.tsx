import React from "react";
import type { ProgramTestimonial } from "@/data/programs";

interface ProgramTestimonialsProps {
  testimonials: ProgramTestimonial[];
}

export function ProgramTestimonials({ testimonials }: ProgramTestimonialsProps) {
  // Only display verified and approved testimonials
  const approvedTestimonials = testimonials.filter((t) => t.approved);

  if (approvedTestimonials.length === 0) {
    return null;
  }

  return (
    <div className="mt-16 border-t border-[#D9CFC2] pt-12">
      <div className="grid gap-8 md:grid-cols-2">
        {approvedTestimonials.map((item, idx) => (
          <div
            key={idx}
            className="relative rounded-sm border border-[#D9CFC2] bg-[#F8F5EF] p-8 shadow-sm"
          >
            <blockquote className="font-body text-lg leading-relaxed text-[#292624] sm:text-xl">
              {item.quote}
            </blockquote>

            <div className="mt-6 flex items-center gap-2 border-t border-[#D9CFC2]/70 pt-4">
              <span className="h-px w-4 bg-[#A58B64]" />
              <p className="text-xs font-normal uppercase tracking-[0.18em] text-[#635B53]">
                {item.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
