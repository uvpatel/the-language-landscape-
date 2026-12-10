"use client";

import Link from "next/link";
import { MotionConfig, motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <section className="border-b border-[#292624]/10 bg-[#F8F5EF] text-[#292624]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 md:px-10 lg:px-16 lg:py-36">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="max-w-4xl"
          >
            <h1 className="font-heading text-[clamp(2.4rem,6vw,5.25rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#292624]">
              <span className="block">Step in curious,</span>
              <span className="block text-[#000000]">
                step out multilingual.
              </span>
            </h1>

            <p className="mt-6 max-w-xl font-body text-sm font-normal leading-7 text-[#514A45] sm:mt-8 sm:text-base sm:leading-8">
              French courses, exam preparation, and multilingual learning built
              around real communication.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6 sm:mt-10 sm:gap-8">
              <Link
                href="/programs"
                className="inline-flex min-h-11 items-center rounded-sm bg-[#000000] px-7 py-3.5 font-body text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#B32625]"
              >
                Explore Our Programs
              </Link>

              <Link
                href="/about"
                className="inline-flex min-h-11 items-center font-body text-sm font-normal text-[#292624] underline decoration-[#292624]/30 underline-offset-4 transition-colors duration-300 hover:text-[#B32625] hover:decoration-[#B32625]"
              >
                Discover Our Story
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
