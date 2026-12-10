
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export default function ProgramHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#F7F5EF] px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-28 md:px-10 lg:px-16 lg:pb-24 lg:pt-36">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto max-w-4xl text-center"
        >
          <h1 className="font-heading text-[clamp(2.35rem,5.5vw,5.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#292620]">
            Find your path.
            <span className="block text-[#000000]">
              Discover a language.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-[56ch] font-body text-sm font-normal leading-7 text-[#514A45] sm:mt-7 sm:text-base sm:leading-8">
            Every learner has a different reason to learn. Whether your goal
            is immigration, education, professional growth or personal
            exploration, discover a program that takes you closer to it.
          </p>

          <div className="mt-8 flex justify-center sm:mt-9">
            <Link
              href="#all-programs"
              className="group inline-flex min-h-11 items-center gap-4 rounded-sm bg-[#000000] px-7 py-4 font-body text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#B32625]"
            >
              Find Your Program
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full border border-[#000000]/10" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full border border-[#000000]/10" />
    </section>
  );
}
