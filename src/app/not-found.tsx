
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-[#F8F6F1] px-6 py-24 text-[#29251F]">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#DCCFC0]/50" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#DCCFC0]/50" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full border border-[#DCCFC0]/50" />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
        <span className="mb-5 font-body text-xs font-semibold uppercase tracking-[0.3em] text-[#A45E43]">
          The Language Landscape
        </span>

        {/* 404 */}
        <h1 className="font-heading text-[clamp(5.5rem,18vw,11rem)] font-bold leading-none tracking-[-0.06em] text-[#A45E43]">
          404
        </h1>

        <h2 className="mt-6 font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          Lost in translation?
        </h2>

        <p className="mt-5 max-w-md font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base sm:leading-8">
          It seems this page has wandered beyond our landscape.
          Sometimes, even words take unexpected turns.
          Let&apos;s help you find your way back.
        </p>

        {/* Actions */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#A45E43] px-7 py-3.5 font-body text-sm font-semibold text-white transition-all duration-300 hover:bg-[#854832] hover:shadow-lg"
          >
            Back to homepage
          </Link>

          <Link
            href="/programs"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-[#D9C7B5] px-7 py-3.5 font-body text-sm font-semibold text-[#66594D] transition-colors duration-300 hover:border-[#A45E43] hover:text-[#A45E43]"
          >
            Explore TLL
          </Link>
        </div>

        {/* Footer note */}
        <div className="mt-16 flex items-center gap-3 sm:mt-20">
          <span className="h-px w-10 bg-[#D9C7B5]" />
          <p className="font-body text-sm font-normal text-[#635B53]">
            Every journey begins with a word.
          </p>
          <span className="h-px w-10 bg-[#D9C7B5]" />
        </div>
      </div>
    </main>
  );
}
