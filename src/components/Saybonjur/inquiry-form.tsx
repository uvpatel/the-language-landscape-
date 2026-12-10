
"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";

import { programOptions, proficiencyOptions } from "@/data/say-bonjur/data";
import PremiumSelect from "./premium-select";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  program: "",
  proficiency: "",
  message: "",
};

export default function InquiryForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Connect this handler to your enquiry API before production.
    // Currently this only displays the frontend success state.
    setSubmitted(true);
  }

  function updateField(
    field: keyof typeof formData,
    value: string
  ) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  const inputClass =
    "w-full border-b border-[#D9CFC2] bg-transparent px-0 py-3.5 font-body text-base font-normal text-[#292624] outline-none transition-colors placeholder:text-[#635B53] focus:border-[#000000]";

  return (
    <div className="rounded-sm border border-[#D9CFC2] bg-[#F8F5EF] p-5 sm:p-9 lg:p-11">
      {submitted ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex min-h-[380px] flex-col items-center justify-center text-center sm:min-h-[440px]"
        >
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#788477]/10 font-body text-base font-semibold text-[#788477]">
            Sent
          </div>

          <h3 className="font-heading text-3xl font-semibold text-[#292624] sm:text-4xl">
            Thank you for reaching out.
          </h3>

          <p className="mt-5 max-w-md font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base">
            We&apos;ve received your enquiry and look forward to connecting
            with you.
          </p>

          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFormData(initialFormData);
            }}
            className="mt-8 min-h-11 font-body text-sm font-semibold text-[#000000] underline underline-offset-4"
          >
            Send another enquiry
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-9">
          <div className="grid gap-7 sm:grid-cols-2 sm:gap-8">
            <div>
              <label
                htmlFor="name"
                className="font-body text-sm font-semibold text-[#514A45]"
              >
                Full Name <span className="text-[#000000]">*</span>
              </label>

              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                required
                value={formData.name}
                onChange={(e) => updateField("name", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="font-body text-sm font-semibold text-[#514A45]"
              >
                Email Address <span className="text-[#000000]">*</span>
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                value={formData.email}
                onChange={(e) => updateField("email", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="font-body text-sm font-semibold text-[#514A45]"
              >
                Phone Number <span className="text-[#000000]">*</span>
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91 00000 00000"
                required
                value={formData.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="program"
                className="font-body text-sm font-semibold text-[#514A45]"
              >
                Program of Interest{" "}
                <span className="text-[#000000]">*</span>
              </label>

              <PremiumSelect
                id="program"
                name="program"
                required
                value={formData.program}
                onChange={(val) => updateField("program", val)}
                options={programOptions}
                placeholder="Select a program"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="proficiency"
                className="font-body text-sm font-semibold text-[#514A45]"
              >
                Current Language Proficiency
              </label>

              <PremiumSelect
                id="proficiency"
                name="proficiency"
                value={formData.proficiency}
                onChange={(val) => updateField("proficiency", val)}
                options={proficiencyOptions}
                placeholder="Select your current level"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="message"
                className="font-body text-sm font-semibold text-[#514A45]"
              >
                Your Message <span className="text-[#000000]">*</span>
              </label>

              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Tell us a little about your goals, questions or ideas..."
                value={formData.message}
                onChange={(e) => updateField("message", e.target.value)}
                className={`${inputClass} resize-none`}
              />
            </div>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xs font-body text-sm font-normal leading-6 text-[#635B53]">
              Your information will only be used to respond to your enquiry.
            </p>

            <button
              type="submit"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-sm bg-[#000000] px-8 py-3.5 font-body text-sm font-semibold text-white transition-colors hover:bg-[#B32625]"
            >
              Send Your Enquiry
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
