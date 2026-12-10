
import ContactCard from "./contact-card";

export default function ContactInformation() {
  return (
    <section
      id="contact-details"
      className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24 md:px-10 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="max-w-md font-heading text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#292624]">
              Let&apos;s start a{" "}
              <span className="text-[#000000]">
                conversation.
              </span>
            </h2>

            <p className="mt-6 max-w-md font-body text-sm font-normal leading-7 text-[#514A45] sm:mt-7 sm:text-base sm:leading-8">
              Whether it&apos;s a question, an idea or the beginning of a
              new learning journey, we&apos;re just a message away.
            </p>

            <p className="mt-8 font-body text-sm font-normal text-[#635B53] sm:mt-10">
              We look forward to hearing from you.
            </p>
          </div>

          <div className="grid gap-4">
            <ContactCard
              indexLabel="01"
              label="WhatsApp · India"
              value="+91 6353 145 434"
              href="https://wa.me/916353145434"
              description="Connect with us directly on WhatsApp."
            />

            <ContactCard
              indexLabel="02"
              label="International Contact"
              value="+367-380-0601"
              href="tel:+3673800601"
              description="Reach out from outside India."
            />

            <ContactCard
              indexLabel="03"
              label="Write to us"
              value="connect@thelanguagefoundation.com"
              href="mailto:connect@thelanguagefoundation.com"
              description="For questions, ideas and collaborations."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
