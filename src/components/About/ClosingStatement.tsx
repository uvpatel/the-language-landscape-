"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ease, Reveal } from "./shared";

const floating = [
  { word: "Bonjour.", className: "left-[6%] top-[14%] -rotate-6" },
  { word: "Hello.", className: "right-[8%] top-[10%] rotate-6" },
  { word: "Hola.", className: "left-[10%] bottom-[16%] rotate-3" },
  { word: "Ciao.", className: "right-[10%] bottom-[18%] -rotate-3" },
];

export default function ClosingStatement() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#040708] text-[#FFFFFF]">
      {floating.map((item, i) => (
        <motion.span
          key={item.word}
          aria-hidden
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 + i * 0.15, ease }}
          className={`pointer-events-none absolute hidden font-body text-2xl text-white/15 md:block ${item.className}`}
        >
          {item.word}
        </motion.span>
      ))}

      <div className="relative mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 lg:py-32">
        <Reveal delay={0.05}>
          <h2 className="font-heading text-[clamp(2rem,4.5vw,4.25rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
            Language connects
            <span className="mt-1 block text-[#B32625]">
              what the world keeps apart.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mx-auto mt-8 max-w-xl font-body text-sm font-normal leading-7 text-white/80 sm:text-base sm:leading-8">
            Every language carries a story. Every culture offers a perspective.
            Every conversation creates an opportunity to understand one
            another.
          </p>
          <p className="mx-auto mt-4 max-w-xl font-body text-sm font-normal leading-7 text-white/80 sm:text-base sm:leading-8">
            Join us in celebrating the richness of human expression.
          </p>
        </Reveal>

        <Reveal delay={0.25}>
          <motion.div
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            transition={{ duration: 0.3, ease }}
            className="mt-10 inline-block"
          >
            <Link
              href="/contact"
              className="group inline-flex min-h-11 items-center gap-3 rounded-sm bg-[#FFFFFF] px-8 py-4 font-body text-sm font-semibold text-[#040708] transition-colors duration-300 hover:bg-[#B32625] hover:text-[#FFFFFF]"
            >
              Say Bonjour
            </Link>
          </motion.div>
        </Reveal>

        <span className="mt-14 block font-body text-xs font-normal uppercase tracking-[0.2em] text-white/50">
          Step in curious. Step out multilingual.
        </span>
      </div>
    </section>
  );
}