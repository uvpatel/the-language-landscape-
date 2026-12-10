"use client";

import { motion, useReducedMotion } from "motion/react";
import { ease, Reveal } from "./shared";

const pillars = [
  "Listen",
  "Speak",
  "Read",
  "Write",
  "Explore",
];

const layers = [
  {
    title: "Structured education",
    text: "Clear frameworks and guided lessons that build real foundations.",
  },
  {
    title: "Practical application",
    text: "Conversation, role-play and everyday use of the language.",
  },
  {
    title: "Cultural understanding",
    text: "Context, stories and traditions that give words their meaning.",
  },
];

export default function OurApproach() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#F8F5EF] py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          {/* Left */}
          <div>
            <Reveal>
              <h2 className="font-heading text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#292624]">
                Learning
                <span className="mt-1 block text-[#000000]">
                  beyond words.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl font-body text-sm font-normal leading-7 text-[#514A45] sm:mt-8 sm:text-base sm:leading-8">
                We believe that language is more than a collection of words,
                rules and expressions. It is an experience shaped by
                communication, culture and human connection.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-4 max-w-xl font-body text-sm font-normal leading-7 text-[#514A45] sm:mt-5 sm:text-base sm:leading-8">
                We encourage learners to listen, read, write, speak and explore
                language in its many forms.
              </p>
            </Reveal>

            {/* Pillar chips */}
            <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
              {pillars.map((label, i) => (
                <Reveal key={label} delay={0.25 + i * 0.06} y={14}>
                  <motion.span
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : { y: -3, borderColor: "#000000" }
                    }
                    transition={{ duration: 0.3, ease }}
                    className="inline-flex items-center rounded-sm border border-[#D9CFC2] px-5 py-2.5 font-body text-sm font-normal text-[#292624]"
                  >
                    {label}
                  </motion.span>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: three layers */}
          <div className="relative">
            <div className="absolute bottom-6 left-[19px] top-6 w-px bg-[#E4DDD3]" />
            <ul className="space-y-8">
              {layers.map((layer, i) => (
                <Reveal key={layer.title} delay={i * 0.12}>
                  <li className="relative flex gap-5 sm:gap-6">
                    <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#000000]/30 bg-[#F8F5EF] font-body text-xs font-semibold text-[#000000]">
                      0{i + 1}
                    </span>
                    <div className="pt-1">
                      <h3 className="font-heading text-2xl font-semibold text-[#292624]">
                        {layer.title}
                      </h3>
                      <p className="mt-2 max-w-sm font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base">
                        {layer.text}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}