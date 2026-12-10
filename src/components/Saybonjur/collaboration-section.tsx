"use client";

import Link from "next/link";

export default function CollaborationSection() {
  return (
    <section className="bg-[#EFE9DF] px-5 py-16 sm:px-8 sm:py-24 md:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 lg:flex-row lg:items-end lg:gap-16">
        <div className="max-w-2xl">
          <h2 className="font-heading text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#292624]">
            Ideas, conversations and{" "}
            <span className="text-[#000000]">collaborations.</span>
          </h2>

          <p className="mt-6 max-w-xl font-body text-sm font-normal leading-7 text-[#514A45] sm:mt-7 sm:text-base sm:leading-8">
            We believe language brings people together. If you are an
            educator, researcher, artist or organisation interested in
            collaborating with us, we&apos;d love to hear from you.
          </p>
        </div>

        <div className="shrink-0">
          <Link
            href="#inquiry"
            className="group inline-flex min-h-12 items-center gap-3 rounded-sm bg-[#292624] px-7 py-4 font-body text-sm font-semibold text-white transition-colors hover:bg-[#B32625]"
          >
            Let&apos;s Collaborate
          </Link>
        </div>
      </div>
    </section>
  );
}