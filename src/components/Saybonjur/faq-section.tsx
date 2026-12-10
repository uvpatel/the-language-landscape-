"use client";

import { useState } from "react";
import Link from "next/link";

import { faqGroups } from "@/data/say-bonjur/data";
import FAQCategoryNavigation from "./faq-category-navigation";
import FAQAccordion from "./faq-accordion";


export default function FAQSection() {
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0);

  // Default first question of selected category open
  const [activeQuestion, setActiveQuestion] = useState<string | null>(
    faqGroups[0]?.questions[0]?.question ?? null,
  );

  const currentCategory = faqGroups[selectedCategoryIndex] ?? faqGroups[0];

  const handleSelectCategory = (index: number) => {
    setSelectedCategoryIndex(index);
    // Reset active question to the first question of the newly selected category
    const nextCategory = faqGroups[index];
    setActiveQuestion(nextCategory?.questions[0]?.question ?? null);
  };

  const handleToggleQuestion = (question: string) => {
    setActiveQuestion((current) => (current === question ? null : question));
  };

  return (
    <section
      id="faqs"
      aria-label="Frequently Asked Questions"
      className="scroll-mt-24 bg-[#F8F5EF] px-5 py-16 sm:px-8 sm:py-24 md:px-10 lg:px-16 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Editorial Header */}
        <div className="mb-12 grid gap-6 border-b border-[#D9CFC2] pb-10 lg:mb-16 lg:grid-cols-2 lg:items-end lg:gap-16 lg:pb-12">
          <div>
            <h2 className="font-heading text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#292624]">
              Curious? We&apos;ve got{" "}
              <span className="text-[#000000]">answers.</span>
            </h2>
          </div>

          <p className="max-w-lg font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base sm:leading-8 lg:justify-self-end">
            A few things you might want to know before beginning your
            language journey. Can&apos;t find your answer? We&apos;re always
            happy to help.
          </p>
        </div>

        {/* Asymmetric 2-Column Main Layout */}
        <div className="grid gap-10 lg:grid-cols-[360px_1fr] lg:gap-14 xl:grid-cols-[400px_1fr] xl:gap-20">
          {/* Left Column: Category Navigation */}
          <div className="flex flex-col gap-8">
            <div>
              <span className="mb-3 block font-body text-xs font-normal uppercase tracking-[0.2em] text-[#635B53]">
                Explore By Topic
              </span>
              <FAQCategoryNavigation
                categories={faqGroups}
                selectedIndex={selectedCategoryIndex}
                onSelectCategory={handleSelectCategory}
              />
            </div>
          </div>

          {/* Right Column: Selected Category Accordion */}
          <div className="min-w-0">
            <FAQAccordion
              category={currentCategory.category}
              categoryIndex={selectedCategoryIndex}
              questions={currentCategory.questions}
              activeQuestion={activeQuestion}
              onToggle={handleToggleQuestion}
            />
          </div>
        </div>

        {/* Closing Editorial Detail */}
        <div className="mt-14 border-t border-[#D9CFC2] pt-8 sm:mt-20">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="font-body text-sm font-normal text-[#635B53]">
              The Language Landscapes — Inquiries &amp; Guidance
            </p>

            <Link
              href="#inquiry"
              className="group inline-flex min-h-11 items-center gap-1.5 font-body text-sm font-semibold text-[#000000] underline decoration-[#000000]/30 underline-offset-4 transition-colors hover:text-[#B32625] hover:decoration-[#B32625]"
            >
              <span>Have a different query? Contact our academic team</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
