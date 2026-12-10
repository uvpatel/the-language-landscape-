"use client";

import { Reveal } from "./shared";

const paragraphs = [
  "The Language Landscapes, originating from India - a land of unparalleled linguistic diversity - was founded with the aim of understanding the profound connection between language and life.",
  "TLL is the result of a deep, human curiosity: What does it truly mean to speak, to be heard, and to belong? This question inspired further exploration into traditions, culture, and human interaction, ultimately revealing that language is at the very root of human existence.",
  "For the founder, what began as a challenge became a source of empowerment through the study of foreign languages. Her lifelong passion for languages reshaped her identity, transforming what was once foreign into an integral part of her inner dialogue - almost a second mother tongue.",
  "At The Language Landscapes, we embrace the power of language in shaping thoughts, forming narratives, and preserving heritage.",
];

export default function OurStory() {
  return (
    <section id="our-story" className="bg-[#F8F5EF] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          {/* Left: pull question */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={0.15}>
              <blockquote className="mt-10 border-l-2 border-[#000000] pl-6 font-body text-base font-normal leading-8 text-[#514A45]">
                What does it truly mean to speak, to be heard and to belong?
              </blockquote>
            </Reveal>
          </div>

          {/* Right: story */}
          <div className="space-y-6">
            {paragraphs.map((text, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base sm:leading-8">
                  {text}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.1}>
              <div className="mt-4 rounded-sm border border-[#E4DDD3] bg-[#EFE9DF] p-7 sm:p-9">
                <span className="block font-body text-xs font-semibold uppercase tracking-[0.2em] text-[#635B53]">
                  Our pursuit
                </span>
                <p className="mt-3 font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base sm:leading-8">
                  Our pursuit is to make language learning accessible, support
                  linguistic preservation, and encourage creative expression
                  across cultures and communities.
                </p>
                <p className="mt-5 font-body text-sm font-normal text-[#000000] sm:text-base">
                  Whether you’re a curious beginner or a professional seeking
                  fluency, TLL is a space where your voice matters.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}