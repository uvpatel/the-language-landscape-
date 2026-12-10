
"use client";

import { motion, useReducedMotion } from "motion/react";
import LearningPillar from "@/components/Programs/LearningPillar";

const pillars = [
  {
    number: "01",
    title: "Listening",
    description:
      "Learn to understand spoken French in real-life conversations and media references. Improve your grasping power for accents, tones, and everyday phrases.",
  },
  {
    number: "02",
    title: "Speaking",
    description:
      "Gain confidence in speaking through guided practice, role-plays, and conversations with a special focus on pronunciation and fluency.",
  },
  {
    number: "03",
    title: "Reading",
    description:
      "Build your reading skills through simple stories, articles, and texts. Understand meaning, context, and vocabulary with ease.",
  },
  {
    number: "04",
    title: "Writing",
    description:
      "Practice writing sentences, paragraphs, emails, and essays. Express your thoughts clearly and correctly with proper structure and flow.",
  },
  {
    number: "05",
    title: "Grammar",
    description:
      "Master the rules of French grammar in a simple and practical way. Learn tenses, sentence structures, and how to form correct expressions.",
  },
];

export default function OurLearning() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#F1EEE6] px-5 py-16 sm:px-8 sm:py-20 md:px-10 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto mb-12 max-w-2xl text-center md:mb-16"
        >
          <h2 className="font-heading text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#292620]">
            Every language journey begins with a foundation.
          </h2>

          <p className="mx-auto mt-5 max-w-xl font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base sm:leading-8">
            Our learning approach focuses on developing practical language
            abilities through structured lessons, guided practice and
            meaningful interaction.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {pillars.map((pillar, index) => (
            <LearningPillar
              key={pillar.number}
              pillar={pillar}
              index={index}
            />
          ))}
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 flex items-center justify-center gap-3"
        >
          <span className="h-px w-10 bg-[#000000]/30" />
          <span className="font-body text-xs font-normal uppercase tracking-[0.2em] text-[#635B53]">
            Listen · Speak · Read · Write · Understand
          </span>
          <span className="h-px w-10 bg-[#000000]/30" />
        </motion.div>
      </div>
    </section>
  );
}
