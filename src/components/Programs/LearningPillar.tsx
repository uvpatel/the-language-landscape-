
"use client";

import { motion, useReducedMotion } from "motion/react";

interface LearningPillarProps {
  pillar: {
    number: string;
    title: string;
    description: string;
  };
  index: number;
}

export default function LearningPillar({
  pillar,
  index,
}: LearningPillarProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: "easeOut",
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      className={`group flex min-h-[190px] flex-col justify-between rounded-sm border border-[#E3DED3] bg-[#F7F5EF] p-6 transition-colors duration-300 hover:border-[#B32625]/50 sm:min-h-[210px] md:p-7 ${
        index === 4 ? "sm:col-span-2 lg:col-span-1" : ""
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-body text-xs font-semibold tracking-[0.2em] text-[#000000]">
          {pillar.number}
        </span>

        <span className="h-2 w-2 rounded-full bg-[#D8CFC1] transition-colors duration-300 group-hover:bg-[#B32625]" />
      </div>

      <div className="mt-8 sm:mt-10">
        <h3 className="font-heading text-2xl font-semibold tracking-[-0.03em] text-[#292620] transition-colors duration-300 group-hover:text-[#B32625]">
          {pillar.title}
        </h3>

        <p className="mt-3 font-body text-sm font-normal leading-6 text-[#514A45]">
          {pillar.description}
        </p>
      </div>
    </motion.article>
  );
}
