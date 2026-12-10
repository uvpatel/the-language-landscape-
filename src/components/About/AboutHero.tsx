"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ease } from "./shared";

const words = ["Bonjour", "Hello", "Hallo", "Hola", "Ciao", "Namaste"];

export default function AboutHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#F8F5EF]">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
        animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease }}
        className="pointer-events-none absolute -left-48 -top-48 h-[520px] w-[520px] rounded-full border border-[#000000]/[0.07]"
      />
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
        animate={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.2, ease }}
        className="pointer-events-none absolute -bottom-40 -right-32 h-[420px] w-[420px] rounded-full border border-[#A58B64]/20"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-16 text-center sm:px-8 sm:pb-20 sm:pt-24 md:px-10 lg:px-16 lg:pb-28 lg:pt-28">
        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.1, ease }}
          className="mx-auto max-w-4xl font-heading text-[clamp(2.35rem,5.5vw,4.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#292624]"
        >
          Language is where the world
          <motion.span
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45, ease }}
            className="mt-1 block text-[#000000]"
          >
            begins to connect.
          </motion.span>
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.55, ease }}
          className="mx-auto mt-6 max-w-2xl font-body text-sm font-normal leading-7 text-[#514A45] sm:mt-8 sm:text-base sm:leading-8"
        >
          A journey into languages, cultures and the many ways we express what
          makes us human.
        </motion.p>

        {/* Greeting ticker */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1 }}
          transition={{ duration: 1, delay: 0.9, ease }}
          className="mx-auto mt-10 flex max-w-2xl flex-wrap items-center justify-center gap-x-5 gap-y-2.5 border-y border-[#E4DDD3] py-4 sm:mt-12 sm:gap-x-6 sm:py-5"
        >
          {words.map((word, i) => (
            <motion.span
              key={word}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 + i * 0.1, ease }}
              whileHover={
                shouldReduceMotion ? undefined : { y: -3, color: "#000000" }
              }
              className={`cursor-default font-body text-base font-normal sm:text-lg ${
                i % 2 === 0 ? "text-[#000000]" : "text-[#635B53]"
              }`}
            >
              {word}.
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5, ease }}
          className="mt-10 flex justify-center sm:mt-14"
        >
          <Link
            href="#our-story"
            aria-label="Scroll to our story"
            className="inline-flex min-h-11 items-center rounded-sm border border-[#D9CFC2] px-6 py-3 font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#292624] transition-colors duration-300 hover:border-[#B32625] hover:bg-[#B32625] hover:text-white"
          >
            Our Story
          </Link>
        </motion.div>
      </div>
    </section>
  );
}