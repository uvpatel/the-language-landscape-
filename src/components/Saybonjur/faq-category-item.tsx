"use client";

interface FAQCategoryItemProps {
  index: number;
  category: string;
  questionCount: number;
  isActive: boolean;
  onClick: () => void;
}

export default function FAQCategoryItem({
  index,
  category,
  questionCount,
  isActive,
  onClick,
}: FAQCategoryItemProps) {
  const formattedIndex = String(index + 1).padStart(2, "0");

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      aria-controls={`faq-panel-${index}`}
      id={`faq-tab-${index}`}
      onClick={onClick}
      className={`group relative flex w-full items-center justify-between rounded-sm border px-5 py-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000000] focus-visible:ring-offset-2 ${
        isActive
          ? "border-[#000000] bg-[#000000] text-[#F8F5EF] shadow-sm"
          : "border-[#D9CFC2] bg-[#EFE9DF] text-[#292624] hover:border-[#B32625]/40 hover:bg-[#E8E1D5]"
      }`}
    >
      <div className="flex items-center gap-3.5">
        <span
          className={`font-body text-xs font-semibold tracking-wider transition-colors ${
            isActive ? "text-[#D9C6A5]" : "text-[#635B53] group-hover:text-[#B32625]"
          }`}
        >
          {formattedIndex}
        </span>
        <span className="font-body text-sm font-semibold tracking-wide sm:text-base">
          {category}
        </span>
      </div>

      <span
        className={`rounded-sm px-2 py-0.5 font-body text-xs font-normal tabular-nums transition-colors ${
          isActive
            ? "bg-[#B32625] text-[#FFFFFF]"
            : "bg-[#D9CFC2]/60 text-[#514A45] group-hover:bg-[#D9CFC2]"
        }`}
      >
        {questionCount}
      </span>
    </button>
  );
}
