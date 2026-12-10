
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

export default function FinalCTA() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="bg-[#040708] px-5 py-16 sm:px-8 sm:py-20 md:px-10 lg:px-16">
            <div className="mx-auto max-w-[1440px]">
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mx-auto flex max-w-4xl flex-col items-center text-center"
                >
                    <span className="mb-5 font-body text-xs font-semibold tracking-[0.2em] text-white/75 uppercase">
                        Your next chapter starts here
                    </span>

                    <h2 className="font-heading text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.12] tracking-tight text-white">
                        Your goals. Your language. Your journey.
                    </h2>

                    <p className="mt-6 max-w-2xl font-body text-sm font-normal leading-7 text-white/80 sm:text-base sm:leading-8">
                        Find the right learning program and take your next step
                        towards a world of opportunities.
                    </p>

                    <Link
                        href="/contact"
                        className="group mt-9 inline-flex min-h-11 items-center gap-3 rounded-sm bg-[#FFFFFF] px-7 py-4 font-body text-sm font-semibold text-[#000000] transition-all duration-300 hover:bg-[#B32625] hover:text-[#FFFFFF]"
                    >
                        Say Bonjour
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
