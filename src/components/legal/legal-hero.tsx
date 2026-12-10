"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export function LegalHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#F7F5F0] px-5 pb-14 pt-20 sm:px-8 sm:pb-20 sm:pt-28 md:px-10 lg:px-16 lg:pt-32">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          {/* Heading */}
          <h1 className="font-heading text-[clamp(2.35rem,5.5vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#292724]">
            Legal &amp; Policies
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-2xl font-body text-sm font-normal leading-7 text-[#514A45] sm:mt-6 sm:text-base sm:leading-8">
            Terms, privacy and the principles that guide our relationship with you.
            Experience our official legal repository as an interactive digital book.
          </p>
        </motion.div>

        {/* Editorial Quick Chapter Cards */}
        <div className="mt-10 grid gap-5 border-t border-[#292724]/10 pt-8 sm:mt-12 sm:grid-cols-2 sm:pt-10 lg:gap-8">
          <Link
            href="#terms-and-conditions"
            className="group relative flex flex-col justify-between rounded-sm border border-[#292724]/10 bg-[#FFFFFF] p-6 transition-all duration-300 hover:border-[#B32625] hover:shadow-[0_10px_28px_rgba(41,39,36,0.05)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B32625] sm:p-8"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="font-body text-2xl font-semibold text-[#000000] sm:text-3xl">
                  01
                </span>
              </div>

              <span className="mt-4 block font-body text-xs font-semibold uppercase tracking-[0.2em] text-[#635B53]">
                CHAPTER 01 / TERMS OF SERVICE
              </span>

              <h2 className="mt-1.5 font-heading text-2xl font-semibold text-[#292724] transition-colors group-hover:text-[#B32625]">
                Terms &amp; Conditions
              </h2>
            </div>

            <p className="mt-5 border-t border-[#292724]/10 pt-3.5 font-body text-sm font-normal leading-6 text-[#514A45]">
              12 binding clauses governing course enrolment, fees, intellectual property, and international jurisdiction.
            </p>
          </Link>

          <Link
            href="#privacy-policy"
            className="group relative flex flex-col justify-between rounded-sm border border-[#292724]/10 bg-[#FFFFFF] p-6 transition-all duration-300 hover:border-[#B32625] hover:shadow-[0_10px_28px_rgba(41,39,36,0.05)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B32625] sm:p-8"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="font-body text-2xl font-semibold text-[#000000] sm:text-3xl">
                  02
                </span>
              </div>

              <span className="mt-4 block font-body text-xs font-semibold uppercase tracking-[0.2em] text-[#635B53]">
                CHAPTER 02 / DATA &amp; PRIVACY
              </span>

              <h2 className="mt-1.5 font-heading text-2xl font-semibold text-[#292724] transition-colors group-hover:text-[#B32625]">
                Privacy Policy
              </h2>
            </div>

            <p className="mt-5 border-t border-[#292724]/10 pt-3.5 font-body text-sm font-normal leading-6 text-[#514A45]">
              12 transparent provisions detailing academic data collection, security, PIPEDA &amp; DPDPA compliance, and user rights.
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}
