
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import type { Program } from "@/data/programs";
import { AnimatedPlusMinusIcon } from "@/components/ui/animated-icons";

interface ProgramCardProps {
  program: Program;
  index: number;
}


const programImages = [
  "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=85",
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1400&q=85",
];

export default function ProgramCard({
  program,
  index,
}: ProgramCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const isReversed = index % 2 !== 0;
  const image = programImages[index % programImages.length];
  const detailsId = `program-details-${program.id}`;

  return (
    <motion.article
      initial={
        shouldReduceMotion
          ? false
          : {
              opacity: 0,
              y: 50,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: "easeOut",
      }}
      className="group relative"
    >
      <div className="grid grid-cols-1 items-stretch lg:grid-cols-2">
        {/* Program Image */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  x: isReversed ? 40 : -40,
                }
          }
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.9,
            ease: "easeOut",
          }}
          className={`relative flex min-h-[380px] flex-col justify-between overflow-hidden bg-cover bg-center p-6 sm:min-h-[440px] sm:p-8 md:min-h-[500px] md:p-10 lg:min-h-[580px] lg:p-12 ${
            isReversed ? "lg:order-2" : "lg:order-1"
          }`}
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(25, 22, 19, 0.68) 0%, rgba(25, 22, 19, 0.35) 35%, rgba(25, 22, 19, 0.88) 100%), url("${image}")`,
          }}
        >
          {/* Image Overlay */}
          <div className="absolute inset-0 bg-black/5 transition-colors duration-700 group-hover:bg-black/0" />

          {/* Program Number */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-white/85">
              The Language Landscapes
            </span>

            <span className="font-body text-xs font-normal text-white/85">
              {program.number} / 06
            </span>
          </div>

          {/* Oversized Background Number */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-10 z-0 select-none font-body text-[140px] font-semibold leading-none text-white/[0.09] sm:text-[180px] md:text-[240px] ${
              isReversed ? "left-5" : "right-5"
            }`}
          >
            0{index + 1}
          </span>

          {/* Image Content */}
          <div
            className={`relative z-10 mt-16 sm:mt-20 ${
              isReversed ? "lg:text-right" : ""
            }`}
          >
            <span className="mb-4 block font-body text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
              Discover your potential
            </span>

            <h3 className={`max-w-lg font-heading text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl md:text-5xl lg:text-6xl ${
              isReversed ? "lg:ml-auto" : ""
            }`}>
              {program.title}
            </h3>

            <p
              className={`mt-4 max-w-md font-body text-sm font-normal leading-7 text-white/85 sm:mt-5 sm:text-base ${
                isReversed ? "lg:ml-auto" : ""
              }`}
            >
              {program.description}
            </p>

            <Link
              href="/contact"
              className={`group/link mt-6 inline-flex min-h-11 items-center gap-3 border-b border-white/50 pb-1.5 font-body text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-white sm:mt-8 ${
                isReversed ? "lg:flex-row-reverse" : ""
              }`}
            >
              Explore this program
            </Link>
          </div>
        </motion.div>

        {/* Program Details */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  x: isReversed ? -40 : 40,
                }
          }
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.9,
            delay: shouldReduceMotion ? 0 : 0.1,
            ease: "easeOut",
          }}
          className={`flex flex-col justify-between border-b border-[#E6E0D5] bg-[#FBFAF6] p-6 sm:p-8 md:p-10 lg:min-h-[580px] lg:p-12 ${
            isReversed ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-[#635B53]">
                The learning experience
              </span>

              <span className="h-2 w-2 rounded-full bg-[#000000]" />
            </div>

            <h4 className="mt-8 font-heading text-2xl font-semibold leading-tight tracking-tight text-[#292620] md:text-3xl lg:mt-10">
              What you will learn
            </h4>

            <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 sm:mt-8 sm:grid-cols-2 sm:gap-y-5">
              {program.features.map((feature, featureIndex) => (
                <div
                  key={featureIndex}
                  className="flex items-start gap-3"
                >
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#000000]" />

                  <span className="font-body text-sm font-normal leading-6 text-[#514A45] sm:text-base sm:leading-7">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Expandable Details */}
          <div className="mt-10 border-t border-[#E6E0D5] pt-6 lg:mt-12">
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              aria-expanded={isExpanded}
              aria-controls={detailsId}
              className="group flex min-h-11 w-full items-center justify-between gap-4 text-left"
            >
              <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#292620] transition-colors hover:text-[#B32625]">
                {isExpanded
                  ? "Close program details"
                  : "Discover the learning journey"}
              </span>

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6E0D5] text-[#000000] transition-[border-color,color,transform] duration-200 ease-[var(--ease-out)] group-hover:border-[#B32625] group-active:scale-95">
                <AnimatedPlusMinusIcon isOpen={isExpanded} size={14} />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  id={detailsId}
                  initial={
                    shouldReduceMotion
                      ? false
                      : {
                          opacity: 0,
                          height: 0,
                        }
                  }
                  animate={{
                    opacity: 1,
                    height: "auto",
                  }}
                  exit={{
                    opacity: 0,
                    height: 0,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.35,
                  }}
                  className="overflow-hidden"
                >
                  <div className="space-y-8 pt-8">
                    {/* Why step into this path */}
                    {program.whyStepIn && (
                      <div>
                        <h5 className="mb-3 font-heading text-lg font-semibold text-[#292620]">
                          Why step into this path
                        </h5>
                        <p className="font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base">
                          {program.whyStepIn}
                        </p>
                      </div>
                    )}

                    {/* What this course offers */}
                    {program.whatOffers && (
                      <div>
                        <h5 className="mb-3 font-heading text-lg font-semibold text-[#292620]">
                          What this course offers
                        </h5>
                        <p className="font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base">
                          {program.whatOffers}
                        </p>
                      </div>
                    )}

                    {/* Step by Step with TLL */}
                    <div>
                      <h5 className="mb-4 font-heading text-lg font-semibold text-[#292620]">
                        Step by Step with TLL
                      </h5>

                      <div className="space-y-3.5">
                        {program.journey.map((step, stepIndex) => (
                          <div
                            key={stepIndex}
                            className="flex items-start gap-4"
                          >
                            <span className="pt-0.5 font-body text-xs font-semibold tabular-nums text-[#000000]">
                              {String(stepIndex + 1).padStart(2, "0")}
                            </span>

                            <p className="font-body text-sm font-normal leading-6 text-[#514A45] sm:text-base sm:leading-7">
                              {step}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Beyond the classroom */}
                    <div>
                      <h5 className="mb-4 font-heading text-lg font-semibold text-[#292620]">
                        Beyond the classroom
                      </h5>

                      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        {program.outcomes.map((outcome, outcomeIndex) => (
                          <div
                            key={outcomeIndex}
                            className="flex items-start gap-3"
                          >
                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#000000]" />

                            <p className="font-body text-sm font-normal leading-6 text-[#514A45]">
                              {outcome}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Success Stories */}
                    {program.testimonials.length > 0 && (
                      <div>
                        <h5 className="mb-4 font-heading text-lg font-semibold text-[#292620]">
                          Success Stories
                        </h5>

                        <div className="space-y-5">
                          {program.testimonials.map(
                            (testimonial, testimonialIndex) => (
                              <blockquote
                                key={testimonialIndex}
                                className="border-l border-[#000000]/40 pl-5"
                              >
                                <p className="font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base">
                                  {testimonial.quote}
                                </p>

                                <cite className="mt-3 block font-body text-sm font-normal not-italic text-[#292620]">
                                  — {testimonial.name || testimonial.author}
                                </cite>
                              </blockquote>
                            ),
                          )}
                        </div>
                      </div>
                    )}

                    {/* Closing CTA */}
                    <div>
                      <p className="mb-4 font-body text-sm font-normal text-[#292620]">
                        Your language journey begins with a conversation. Let’s get started!
                      </p>

                      <Link
                        href="/contact"
                        className="group/cta inline-flex min-h-11 items-center gap-3 rounded-sm bg-[#000000] px-6 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#B32625]"
                      >
                        {program.cta}
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}
