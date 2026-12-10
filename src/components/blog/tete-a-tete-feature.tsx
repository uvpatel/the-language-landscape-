import React from "react";
import Link from "next/link";

export function TeteATeteFeature() {
  return (
    <section className="relative isolate overflow-hidden bg-[#040708] py-24 text-[#FFFFFF] sm:py-28 lg:py-32">
      {/* Decorative concentric background circles */}
      <div className="pointer-events-none absolute -left-36 -top-36 h-[460px] w-[460px] rounded-full border border-white/[0.07]" />
      <div className="pointer-events-none absolute -bottom-48 -right-40 h-[520px] w-[520px] rounded-full border border-white/[0.07]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Left: Text & Content */}
          <div>
            {/* Headline */}
            <h2 className="font-heading text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#FFFFFF]">
              Conversations that go beyond words.
            </h2>

            {/* Paragraphs */}
            <div className="mt-6 space-y-4 font-body text-sm font-normal leading-7 text-[#FFFFFF]/80 sm:mt-8 sm:space-y-5 sm:text-base sm:leading-8">
              <p>
                Tête-à-tête is dedicated to expert-led discussions on linguistic
                awareness, language science and cultural diversity.
              </p>
              <p>
                Beyond language education, our goal is to spark wider awareness
                and appreciation for the richness of languages and cultures.
              </p>
              <p>
                Through thoughtful conversations and shared perspectives, we
                invite you to look at language from new angles.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-8 sm:mt-10">
              <Link
                href="/blog/category/tete-a-tete"
                className="group inline-flex min-h-11 items-center gap-2.5 rounded-sm bg-[#FFFFFF] px-7 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.18em] text-[#040708] transition-all duration-300 hover:bg-[#B32625] hover:text-[#FFFFFF] hover:shadow-lg"
              >
                <span>Discover Tête-à-tête</span>
              </Link>
            </div>
          </div>

          {/* Right: Editorial Typography Composition */}
          <div className="relative">
            <div className="relative rounded-sm border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm sm:p-10 lg:p-12">
              <blockquote className="font-body text-base font-normal leading-8 text-[#FFFFFF]">
                To understand someone&rsquo;s language is to step into their shoes;
                to understand their nuances is to walk with them.
              </blockquote>

              <div className="mt-7 border-t border-white/10 pt-5 sm:mt-8 sm:pt-6">
                <div>
                  <span className="block font-body text-xs font-semibold uppercase tracking-[0.18em] text-[#D9C6A5]">
                    Linguistic Dialogue
                  </span>
                  <p className="mt-1 font-body text-sm font-normal text-[#FFFFFF]/75">
                    Curated conversations with linguists, educators &amp; speakers
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
