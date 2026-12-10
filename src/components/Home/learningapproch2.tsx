
"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

const pillars = [
  {
    number: "01",
    title: "Listening",
    description:
      "Learn to understand spoken French in real-life conversations and media references. Improve your grasping power for accents, tones, and everyday phrases.",
    detail: "Understand the world around you.",
  },
  {
    number: "02",
    title: "Speaking",
    description:
      "Gain confidence in speaking through guided practice, role-plays, and conversations with a special focus on pronunciation and fluency.",
    detail: "Find the confidence to express.",
  },
  {
    number: "03",
    title: "Reading",
    description:
      "Build your reading skills through simple stories, articles, and texts. Understand meaning, context, and vocabulary with ease.",
    detail: "Discover meaning in every word.",
  },
  {
    number: "04",
    title: "Writing",
    description:
      "Practice writing sentences, paragraphs, emails, and essays. Express your thoughts clearly and correctly with proper structure and flow.",
    detail: "Give your thoughts a voice.",
  },
  {
    number: "05",
    title: "Grammar",
    description:
      "Master the rules of French grammar in a simple and practical way. Learn tenses, sentence structures, and how to form correct expressions.",
    detail: "Build a strong language foundation.",
  },
];

function BookPage({
  pillar,
  index,
  progress,
}: {
  pillar: (typeof pillars)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const rotateY = useTransform(
    progress,
    [index / pillars.length, (index + 1) / pillars.length],
    [0, -180],
  );

  return (
    <motion.article
      style={{
        rotateY,
        zIndex: pillars.length - index,
        transformOrigin: "left center",
        backfaceVisibility: "hidden",
        transformStyle: "preserve-3d",
      }}
      className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-r-sm border border-[#DED5C9] bg-[#F8F5EF] p-7 shadow-[8px_8px_25px_rgba(41,38,36,0.08)] sm:p-10 lg:p-14"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.7),transparent_55%,rgba(217,198,165,0.12))]" />

      <div className="relative flex items-center justify-between">
        <span className="font-[family-name:var(--font-body)] text-xs font-semibold tracking-[0.25em] text-[#7A6340]">
          CHAPTER {pillar.number}
        </span>
      </div>

      <div className="relative">
        <span className="mb-4 block font-body text-xs font-normal uppercase tracking-[0.24em] text-[#635B53]">
          THE FIVE PILLARS OF LANGUAGE
        </span>

        <h3 className="font-heading text-4xl font-semibold leading-tight tracking-[-0.03em] text-[#292624] lg:text-5xl">
          {pillar.title}
          <span className="mt-2 block h-[2px] w-16 bg-[#000000]" />
        </h3>

        <p className="mt-6 max-w-md font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base sm:leading-8">
          {pillar.description}
        </p>

        <p className="mt-6 font-body text-base font-normal text-[#000000]">
          {pillar.detail}
        </p>
      </div>

      <div className="relative flex items-center justify-between border-t border-[#DED5C9] pt-5">
        <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-[#635B53]">
          THE LANGUAGE LANDSCAPES
        </span>

        <span className="font-body text-sm font-normal text-[#635B53]">
          {pillar.number}
        </span>
      </div>
    </motion.article>
  );
}

function StaticPillar({
  pillar,
}: {
  pillar: (typeof pillars)[number];
}) {
  return (
    <article className="flex min-h-[240px] flex-col justify-between rounded-sm border border-[#DED5C9] bg-[#F8F5EF] p-6 shadow-sm sm:min-h-[280px] sm:p-8">
      <div className="flex items-center justify-between">
        <span className="font-body text-xs font-semibold tracking-[0.2em] text-[#7A6340]">
          CHAPTER {pillar.number}
        </span>
      </div>

      <div className="mt-6">
        <h3 className="font-heading text-2xl font-semibold text-[#292624] sm:text-3xl">
          {pillar.title}
        </h3>

        <p className="mt-3 font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base">
          {pillar.description}
        </p>

        <p className="mt-4 font-body text-sm font-normal text-[#000000] sm:text-base">
          {pillar.detail}
        </p>
      </div>
    </article>
  );
}

export function LearningApproachSection2() {
  const shouldReduceMotion = useReducedMotion();
  const bookRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: bookRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="approach"
      className="bg-[#EFE9DF] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16">
        {/* Introduction */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <h2 className="max-w-2xl font-heading text-[clamp(2rem,4.5vw,4rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#292624]">
            A language is learned by
            <span className="block text-[#000000]">
              living it.
            </span>
          </h2>

          <p className="max-w-xl font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base sm:leading-8 lg:justify-self-end">
            Meaningful language learning happens when understanding meets
            expression. Our approach brings together five essential skills,
            helping learners move beyond textbooks and develop the ability
            to use language in real-life situations.
          </p>
        </div>
      </div>

      {/* Mobile & Reduced Motion stacked/grid cards */}
      <div
        className={`mx-auto mt-12 grid max-w-[1440px] gap-4 px-5 sm:mt-16 sm:grid-cols-2 sm:px-8 md:px-10 lg:px-16 ${
          shouldReduceMotion ? "lg:grid-cols-3" : "md:hidden"
        }`}
      >
        {pillars.map((pillar) => (
          <StaticPillar
            key={pillar.number}
            pillar={pillar}
          />
        ))}
      </div>

      {/* Desktop interactive book experience */}
      {!shouldReduceMotion && (
        <div
          ref={bookRef}
          className="relative mt-16 hidden h-[520vh] md:block"
        >
          <div className="sticky top-[82px] flex h-[calc(100dvh-82px)] items-center justify-center px-6 lg:px-16">
            <div className="relative mx-auto grid h-[min(600px,76dvh)] w-full max-w-6xl grid-cols-2 [perspective:2200px]">
              {/* Left page */}
              <div className="relative flex flex-col justify-between overflow-hidden rounded-l-sm border border-r-0 border-[#DED5C9] bg-[#F3EEE5] p-8 shadow-[-8px_8px_25px_rgba(41,38,36,0.06)] lg:p-12">
                <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#D9CFC2]/40 to-transparent" />

                <div className="relative">
                  <span className="font-body text-xs font-semibold tracking-[0.25em] text-[#7A6340]">
                    THE LANGUAGE LANDSCAPES
                  </span>

                  <div className="mt-8 h-px w-12 bg-[#000000]" />
                </div>

                <div className="relative">
                  <span className="block font-body text-xs font-normal uppercase tracking-[0.22em] text-[#635B53]">
                    A JOURNEY THROUGH LANGUAGE
                  </span>

                  <h3 className="mt-5 font-heading text-4xl font-semibold leading-[1.15] text-[#292624] lg:text-5xl">
                    Five skills.
                    <span className="mt-2 block text-[#000000]">
                      One language.
                    </span>
                  </h3>

                  <p className="mt-6 max-w-sm font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base sm:leading-8">
                    Every language is a world waiting to be discovered.
                    Turn each page and explore the skills that bring
                    that world to life.
                  </p>
                </div>

                <div className="relative flex items-center justify-between border-t border-[#DED5C9] pt-5">
                  <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-[#635B53]">
                    OPEN YOUR WORLD
                  </span>

                  <span className="font-body text-sm font-normal text-[#000000]">
                    01 — 05
                  </span>
                </div>
              </div>

              {/* Right pages */}
              <div className="relative min-h-0 [transform-style:preserve-3d]">
                {pillars.map((pillar, index) => (
                  <BookPage
                    key={pillar.number}
                    pillar={pillar}
                    index={index}
                    progress={scrollYProgress}
                  />
                ))}
              </div>

              {/* Book spine */}
              <div className="pointer-events-none absolute bottom-0 left-1/2 top-0 z-20 w-px -translate-x-1/2 bg-[#D1C3B2] shadow-[0_0_8px_rgba(41,38,36,0.12)]" />
            </div>
          </div>
        </div>
      )}

      {/* Closing statement */}
      <div className="mx-auto mt-16 flex max-w-[1440px] flex-col items-center border-y border-[#D9CFC2] px-5 py-12 text-center sm:px-8 sm:py-16 md:px-10 lg:mt-24 lg:px-16">
        <span className="font-body text-xs font-normal uppercase tracking-[0.22em] text-[#635B53]">
          Five skills. One journey.
        </span>

        <h3 className="mt-4 font-heading text-3xl font-semibold text-[#000000] sm:text-4xl lg:text-5xl">
          Understand. Express. Connect.
        </h3>

        <p className="mt-4 max-w-xl font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base sm:leading-8">
          We don&apos;t just teach you to learn a language.
          We help you find your voice in it.
        </p>

        <Link
          href="/programs"
          className="group mt-7 inline-flex min-h-11 items-center gap-2 font-body text-sm font-semibold text-[#000000] underline decoration-[#000000]/30 underline-offset-4 transition-colors hover:text-[#B32625] hover:decoration-[#B32625]"
        >
          Find your learning path
        </Link>
      </div>
    </section>
  );
}
