import React from "react";
import Link from "next/link";

export function BlogCTA() {
  return (
    <section className="relative overflow-hidden bg-[#F8F5EF] py-24 sm:py-28 lg:py-32">
      {/* Decorative concentric background rings */}
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[480px] w-[480px] rounded-full border border-[#000000]/10" />
      <div className="pointer-events-none absolute -left-32 -top-32 h-[400px] w-[400px] rounded-full border border-[#A58B64]/10" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16">
        <div className="mx-auto max-w-3xl text-center">
          {/* Headline */}
          <h2 className="font-heading text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.03em] text-[#292624]">
            Stay curious.{" "}
            <span className="text-[#000000]">Keep discovering.</span>
          </h2>

          {/* Supporting text */}
          <p className="mx-auto mt-5 max-w-xl font-body text-sm font-normal leading-7 text-[#514A45] sm:mt-6 sm:text-base sm:leading-8">
            The world of language is constantly evolving. Join us as we explore
            new ideas, perspectives and possibilities.
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:mt-10">
            <Link
              href="/contact"
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm bg-[#000000] px-8 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-[#B32625]"
            >
              <span>Say Bonjour</span>
            </Link>

            <Link
              href="/programs"
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm border border-[#292624]/20 bg-transparent px-8 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-[#292624] transition-all duration-300 hover:border-[#B32625] hover:text-[#B32625]"
            >
              <span>Explore Programs</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
