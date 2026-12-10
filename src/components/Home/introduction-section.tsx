
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

const expressions = [
  {
    number: "01",
    title: "Spoken",
    description: "Words, conversations and voices that bring ideas to life.",
  },
  {
    number: "02",
    title: "Unspoken",
    description: "Gestures, expressions and the language of silence.",
  },
  {
    number: "03",
    title: "Artistic",
    description: "Music, dance, film and theatre as forms of expression.",
  },
  {
    number: "04",
    title: "Cultural",
    description: "Traditions, identity and the stories that connect us.",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const cardContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.15,
    },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function IntroductionSection() {
  const shouldReduceMotion = useReducedMotion();

  const revealVariants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : reveal;

  const cardVariants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : cardReveal;

  const containerVariants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : cardContainer;

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F8F5EF] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16">

        {/* Main editorial layout */}
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

          {/* Left column */}
          <div>
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              className="max-w-2xl font-heading text-[clamp(2rem,4.5vw,4rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#292624]"
            >
              <motion.span variants={revealVariants} className="block">
                Language is not just what we speak.
              </motion.span>

              <motion.span
                variants={revealVariants}
                className="mt-2 block text-[#000000]"
              >
                It is everything we express.
              </motion.span>
            </motion.h2>

            {/* Supporting statement */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={revealVariants}
              className="mt-8 flex items-start gap-5 sm:mt-10"
            >
              <motion.span
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{ originY: 0 }}
                className="mt-1.5 h-14 w-[2px] shrink-0 bg-[#000000]"
              />

              <p className="max-w-lg font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base sm:leading-8">
                Language, in all its forms — spoken and unspoken — serves as a
                bridge to understanding oneself and the world.
              </p>
            </motion.div>

            {/* Description and CTA */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={revealVariants}
              className="mt-8 sm:mt-10"
            >
              <p className="max-w-lg font-body text-sm font-normal leading-7 text-[#635B53] sm:text-base sm:leading-8">
                From music to gestures, dance, film, theatre and even silence,
                every form of human expression carries the depth of language.
                It’s what transforms experience into meaning, and meaning into
                understanding. Join us and start your journey to find yourself.
              </p>

              <Link
                href="/programs"
                className="group mt-8 inline-flex min-h-11 items-center gap-2 font-body text-sm font-semibold text-[#000000] underline decoration-[#000000]/30 underline-offset-4 transition-colors hover:text-[#B32625] hover:decoration-[#B32625]"
              >
                Discover what we offer
              </Link>
            </motion.div>
          </div>

          {/* Right column: expression cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {expressions.map((item) => {
              return (
                <motion.article
                  key={item.number}
                  variants={cardVariants}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: -7,
                          transition: {
                            duration: 0.3,
                            ease: [0.22, 1, 0.36, 1],
                          },
                        }
                  }
                  className="group flex min-h-[168px] flex-col justify-between rounded-sm border border-[#E4DDD3] bg-[#EFE9DF] p-6 transition-colors duration-500 hover:border-[#B32625]/40 hover:bg-white sm:min-h-[205px] sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-body text-xs font-semibold tracking-widest text-[#7A6340]">
                      {item.number}
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-heading text-2xl font-semibold text-[#292624] transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 font-body text-sm font-normal leading-6 text-[#635B53]">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
