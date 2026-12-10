"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export function LegalCta() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="mt-4 bg-[#040708] px-5 py-16 sm:px-8 sm:py-24 md:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-8 md:flex-row md:items-end md:gap-10"
        >
          <div className="max-w-2xl">
            <h2 className="font-heading text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-tight text-[#FFFFFF]">
              Questions about our policies?
            </h2>

            <p className="mt-4 max-w-xl font-body text-sm font-normal leading-7 text-[#FFFFFF]/85 sm:mt-5 sm:text-base sm:leading-8">
              We&apos;re here to help. If you have questions about our terms or how
              we handle your personal information, get in touch with our team.
            </p>

            <div className="mt-6 font-body text-sm font-semibold text-[#FFFFFF]/85">
              <a
                href="mailto:connect@thelanguagefoundation.com"
                className="underline underline-offset-4 transition-colors hover:text-[#B32625] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
              >
                connect@thelanguagefoundation.com
              </a>
            </div>
          </div>

          <div className="flex shrink-0 items-center">
            <Link
              href="/contact"
              className="group inline-flex min-h-12 items-center gap-2.5 rounded-sm border border-[#FFFFFF] bg-[#FFFFFF] px-7 py-4 font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#040708] transition-all hover:border-[#B32625] hover:bg-[#B32625] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
