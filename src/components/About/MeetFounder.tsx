
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ease, Reveal } from "./shared";

export default function MeetFounder() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="overflow-hidden bg-[#EFE9DF] py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16">
        <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Portrait */}
          <Reveal>
            <div className="relative mx-auto w-full max-w-[420px]">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }}
                whileInView={
                  shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }
                }
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.3, ease }}
                className="pointer-events-none absolute -left-6 -top-6 h-32 w-32 rounded-full border border-[#000000]/20 sm:-left-8 sm:-top-8 sm:h-36 sm:w-36"
              />

              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[50%] rounded-b-sm bg-[#E4DDD3]">
                {/* Replace with the approved founder photo */}
                <Image
                  src="/banasarithakkar.png"
                  alt="Dr. Bansari Thakkar, founder of The Language Landscapes"
                  fill
                  sizes="(min-width: 1024px) 420px, 90vw"
                  className="object-cover grayscale"
                />
              </div>

              <motion.div
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                transition={{ duration: 0.3, ease }}
                className="absolute bottom-3 right-3 rounded-sm border border-[#E4DDD3] bg-[#F8F5EF] px-4 py-3 shadow-lg shadow-[#292624]/5 sm:-bottom-5 sm:-right-6 sm:px-5 sm:py-4"
              >
                <span className="block font-body text-xs font-normal uppercase tracking-[0.16em] text-[#635B53]">
                  The vision behind TLL
                </span>
                <p className="mt-1 font-body text-sm font-normal text-[#000000] sm:text-base">
                  One language at a time.
                </p>
              </motion.div>
            </div>
          </Reveal>

          {/* Copy */}
          <div>
            <Reveal>
              <span className="block font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#000000]">
                The mind behind the vision
              </span>

              <h2 className="mt-4 font-heading text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#292624]">
                Bansari Thakkar
              </h2>

              <p className="mt-3 font-body text-sm font-normal text-[#000000] sm:text-base">
                Linguist | Cultural Explorer | Eternal Go-Getter
              </p>
            </Reveal>

            <div className="mt-6 max-w-[62ch] space-y-4 font-body text-sm font-normal leading-7 text-[#514A45] sm:mt-8 sm:space-y-5 sm:text-base sm:leading-8">
              <Reveal delay={0.08}>
                <p>
                  Known for her intellectual depth and gentle presence, she is
                  an individual who has spent her life collecting languages
                  and cultural experiences. Born with an insatiable curiosity
                  and a deep love for the world’s linguistic diversity, she
                  has dedicated her life to unraveling the magic of
                  communication.
                </p>
              </Reveal>

              <Reveal delay={0.14}>
                <p>
                  Naturally, this passion led her to pursue a Ph.D. in French,
                  focusing on aiding visually impaired students in foreign
                  language education in India.
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <p>
                  Minimalist at heart, spiritual by nature, and enterprising
                  in spirit, she finds joy in building, creating, and
                  inspiring.
                </p>
              </Reveal>

              <Reveal delay={0.26}>
                <p>
                  Outside of work, she thrives on sunlight, beaches, nature,
                  clean food, and conversations that are both witty and
                  intelligent - because life’s too short for small talk.
                  Solitude is her best brainstorming partner, and
                  perseverance is her secret weapon. A true Aquarius, she
                  believes in helping others, standing her ground, and
                  carving her own path - even when it means going against
                  the tide.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.34}>
              <blockquote className="mt-8 border-l-2 border-[#000000] pl-5 font-body text-sm font-normal leading-7 text-[#292624] sm:mt-9 sm:pl-6 sm:text-base sm:leading-8">
                At the core of it all, she is here to make a difference - one
                language, one idea, and one meaningful connection at a time.
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
