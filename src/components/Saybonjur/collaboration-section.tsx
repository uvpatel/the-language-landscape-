"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

import SectionLabel from "./section-label";

// French word shown large, English counterpart shown beneath
const GREETINGS = [
  { fr: "Bonjour.", en: "Hello" },
  { fr: "Bienvenue.", en: "Welcome" },
  { fr: "Ensemble.", en: "Together" },
  { fr: "Merci.", en: "Thank you" },
  { fr: "Langue.", en: "Language" },
  { fr: "Amitié.", en: "Friendship" },
  { fr: "Partage.", en: "Share" },
  { fr: "À bientôt.", en: "See you soon" },
];

// Floating words around the card (alternating French / English)
const FLOATERS = [
  { text: "Voix", className: "left-[8%] top-[14%]", delay: 0, depth: 18 },
  { text: "Voices", className: "right-[10%] top-[18%]", delay: 0.8, depth: 26 },
  { text: "Idées", className: "left-[12%] bottom-[18%]", delay: 1.6, depth: 22 },
  { text: "Ideas", className: "right-[14%] bottom-[16%]", delay: 2.4, depth: 30 },
  { text: "Conversation", className: "left-[40%] top-[6%]", delay: 3.2, depth: 14 },
  { text: "Connexion", className: "right-[36%] bottom-[6%]", delay: 4, depth: 16 },
];

function Floater({
  text,
  className,
  delay,
  depth,
  px,
  py,
  reduce,
}: {
  text: string;
  className: string;
  delay: number;
  depth: number;
  px: ReturnType<typeof useSpring>;
  py: ReturnType<typeof useSpring>;
  reduce: boolean;
}) {
  // Parallax: each floater moves a different amount with the pointer
  const x = useTransform(px, (v) => v * depth);
  const y = useTransform(py, (v) => v * depth);

  return (
    <motion.span
      style={{ x, y }}
      className={`pointer-events-none absolute z-10 ${className}`}
    >
      <motion.span
        initial={{ opacity: 0, scale: 0.8 }}
        animate={
          reduce
            ? { opacity: 0.5, scale: 1 }
            : { opacity: [0, 0.65, 0.65, 0], y: [8, -10, -22, -34], scale: 1 }
        }
        transition={
          reduce
            ? { duration: 0.6 }
            : {
                duration: 7,
                delay,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.25, 0.75, 1],
              }
        }
        className="block rounded-full border border-white/15 bg-white/5 px-3 py-1 font-[family-name:var(--font-heading)] text-sm text-[#E8D9C7] backdrop-blur-sm sm:text-base"
      >
        {text}
      </motion.span>
    </motion.span>
  );
}



export default function CollaborationSection() {
  return (
    <section className="bg-[#EFE9DF] px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionLabel>Beyond the classroom</SectionLabel>

          <h2 className="font-[family-name:var(--font-heading)] text-5xl leading-[1.05] tracking-tight text-[#292624] sm:text-6xl">
            Ideas, conversations and{" "}
            <span className="text-[#B32526]">collaborations.</span>
          </h2>

          <p className="mt-7 max-w-xl text-sm leading-8 text-[#514A45]">
            We believe language brings people together. If you are an
            educator, researcher, artist or organisation interested in
            collaborating with us, we&apos;d love to hear from you.
          </p>

          <Link
            href="#inquiry"
            className="group mt-9 inline-flex min-h-14 items-center gap-3 bg-[#292624] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#781E24]"
          >
            Let&apos;s Collaborate
            <IconArrowUpRight
              size={18}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

       
      </div>
    </section>
  );
}