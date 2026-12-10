
"use client";

import { motion, useReducedMotion } from "motion/react";

export default function ProgramIntro() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#F7F5EF] px-5 py-16 sm:px-8 sm:py-20 md:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_1fr] md:items-end md:gap-16 lg:gap-20"
        >
          <div>
            <h2 className="max-w-xl font-heading text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#292620]">
              Learning journeys designed around you.
            </h2>
          </div>

          <div className="max-w-xl pb-1">
            <p className="font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base sm:leading-8">
              At The Language Landscapes, we believe language learning should
              be purposeful, practical and meaningful.
            </p>

            <p className="mt-5 font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base sm:leading-8">
              Our programs are designed for different learning needs, age
              groups and aspirations, helping learners build language skills
              while developing confidence and cultural understanding.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <span className="h-px w-12 bg-[#000000]/40" />
              <span className="font-body text-xs font-normal uppercase tracking-[0.2em] text-[#635B53]">
                Learn · Connect · Discover
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
