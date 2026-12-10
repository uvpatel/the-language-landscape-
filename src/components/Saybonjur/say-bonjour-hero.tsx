
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export default function SayBonjourHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden border-b border-[#D9CFC2]">
      <div className="pointer-events-none absolute -right-40 -top-36 h-[500px] w-[500px] rounded-full border border-[#000000]/10" />
      <div className="pointer-events-none absolute -right-20 -top-16 h-[340px] w-[340px] rounded-full border border-[#000000]/10" />

      <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24 md:px-10 lg:px-16">
        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 25,
          }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl"
        >
          <h1 className="font-heading text-[clamp(2.35rem,5.5vw,5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#292624]">
            Every meaningful connection begins with a{" "}
            <span className="text-[#000000]">hello.</span>
          </h1>

          <div className="mt-8 flex max-w-2xl gap-4">
            <span className="mt-2 h-12 w-px shrink-0 bg-[#A58B64]" />

            <p className="font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base sm:leading-8">
              Have a question about our programs? Looking to collaborate?
              Or simply curious about where a new language could take you?
              We&apos;d love to hear from you.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 sm:mt-10 sm:gap-6">
            <Link
              href="#inquiry"
              className="group inline-flex min-h-12 items-center gap-3 rounded-sm bg-[#000000] px-7 py-3.5 font-body text-sm font-semibold text-white transition-colors hover:bg-[#B32625]"
            >
              Start a Conversation
            </Link>

            <Link
              href="#contact-details"
              className="inline-flex min-h-11 items-center gap-2 font-body text-sm font-semibold text-[#292624] transition-colors hover:text-[#B32625]"
            >
              Explore contact details
            </Link>
          </div>
        </motion.div>

        <div className="mt-14 flex items-center justify-between border-t border-[#D9CFC2] pt-6 sm:mt-20">
          <p className="font-body text-sm font-normal text-[#635B53] sm:text-base">
            A conversation can open a new world.
          </p>
        </div>
      </div>
    </section>
  );
}
