
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ease, Reveal } from "./shared";

const team = [
  {
    name: "Janki Thakkar",
    image: "/banasarithakkar.png",
    role: "Head of Operations | Writer | Curator",
    bio: "An avid reader and writer, she uses stories to make sense of life and connect gently with the world. At The Language Landscapes, she helps shape voices that celebrate diversity, learning, and human expression.",
    quote:
      "All you need is a little delusion and audacity, and you can do anything in life.",
  },
  {
    name: "Shailja Lekhadia",
    image: "/banasarithakkar.png",
    role: "Design Strategist | Researcher",
    bio: "An interior architect working between research and imagination, she brings design thinking to educational spaces and storytelling. At The Language Landscapes, she turns ideas into immersive, intuitive learning experiences.",
    quote:
      "Design is not just a subject, but a living, breathing journey.",
  },
];

export default function People() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#F8F5EF] py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16">
        <Reveal>
          <h2 className="max-w-3xl font-heading text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#292624]">
            The People behind
            <span className="mt-1 block text-[#000000]">
              the Purpose
            </span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 sm:mt-16 lg:grid-cols-2 lg:gap-16">
          {team.map((person, i) => (
            <Reveal key={person.name} delay={i * 0.12} className="h-full">
              <motion.article
                whileHover={
                  shouldReduceMotion ? undefined : { y: -6 }
                }
                transition={{ duration: 0.35, ease }}
                className="group flex h-full flex-col"
              >
                <div className="flex flex-col items-center rounded-sm border border-[#E4DDD3] bg-[#EFE9DF] p-6 sm:p-8">
                  <div className="relative h-[260px] w-full max-w-[240px] overflow-hidden rounded-t-[50%] rounded-b-sm border-[6px] border-[#F8F5EF] bg-[#D9C6A5] shadow-[0_15px_40px_rgba(41,38,36,0.10)] sm:h-[320px] sm:max-w-[290px]">
                    <Image
                      src={person.image}
                      alt={`Portrait of ${person.name}`}
                      fill
                      sizes="(max-width: 640px) 240px, 290px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-6 text-center sm:mt-7">
                    <h3 className="font-heading text-2xl font-semibold text-[#292624] sm:text-3xl">
                      {person.name}
                    </h3>

                    <p className="mt-2 font-body text-sm font-normal leading-6 text-[#635B53]">
                      {person.role}
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-6 px-2 pt-6 sm:gap-8 sm:px-4 sm:pt-7">
                  <p className="font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base sm:leading-8">
                    {person.bio}
                  </p>

                  <blockquote className="border-t border-[#D9CFC2] pt-5 font-body text-sm font-normal leading-7 text-[#000000] sm:pt-6 sm:text-base sm:leading-8">
                    {person.quote}
                  </blockquote>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
