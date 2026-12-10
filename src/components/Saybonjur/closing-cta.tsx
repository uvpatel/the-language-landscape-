
import Link from "next/link";

export default function ClosingCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#040708] px-5 py-20 sm:px-8 sm:py-28 md:px-10 lg:px-16 lg:py-32">
      <div className="pointer-events-none absolute -right-40 -top-48 h-[600px] w-[600px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-20 -top-28 h-[400px] w-[400px] rounded-full border border-white/10" />

      <div className="relative z-10 mx-auto max-w-[1440px] text-center">
        <h2 className="mx-auto max-w-5xl font-heading text-[clamp(2.25rem,5vw,4.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#FFFFFF]">
          Or simply say{" "}
          <span className="text-[#B32625]">bonjour.</span>

          <span className="mt-3 block text-[clamp(1.5rem,3vw,2.75rem)] text-[#FFFFFF]/80">
            We&apos;ll take it from there.
          </span>
        </h2>

        <Link
          href="#inquiry"
          className="group mt-10 inline-flex min-h-12 items-center gap-3 rounded-sm bg-[#FFFFFF] px-8 py-4 font-body text-sm font-semibold text-[#040708] transition-colors hover:bg-[#B32625] hover:text-[#FFFFFF] sm:mt-12"
        >
          Start a Conversation
        </Link>

        <p className="mt-8 font-body text-sm font-normal text-[#FFFFFF]/75 sm:mt-10 sm:text-base">
          Step in curious. Step out multilingual.
        </p>
      </div>
    </section>
  );
}
