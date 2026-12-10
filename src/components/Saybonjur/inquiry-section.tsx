
import InquiryForm from "./inquiry-form";

export default function InquirySection() {
  return (
    <section
      id="inquiry"
      className="scroll-mt-24 bg-[#EFE9DF] px-5 py-16 sm:px-8 sm:py-24 md:px-10 lg:px-16 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-28">
          <h2 className="font-heading text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#292624]">
            Tell us what you&apos;re{" "}
            <span className="text-[#000000]">looking for.</span>
          </h2>

          <p className="mt-6 max-w-md font-body text-sm font-normal leading-7 text-[#514A45] sm:mt-7 sm:text-base sm:leading-8">
            Share a little about yourself and your learning goals. Our team
            will help you find the right way forward.
          </p>

          <div className="mt-10 hidden border-l border-[#000000]/40 pl-6 lg:block">
            <blockquote className="font-body text-base font-normal text-[#000000]">
              Every great journey begins with a first step.
            </blockquote>
          </div>
        </div>

        <InquiryForm />
      </div>
    </section>
  );
}
