import React from "react";
import Link from "next/link";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  actionHref?: string;
}

export function EmptyState({
  title = "Inaugural essays forthcoming",
  description = "Our editorial team is curating thought-provoking perspectives on language, linguistics, and cultural awareness. Join our community to be the first to read them.",
  actionText = "Explore Interest Areas",
  actionHref = "#categories",
}: EmptyStateProps) {
  return (
    <div className="relative overflow-hidden rounded-sm border border-[#292624]/10 bg-[#EFE9DF]/40 px-6 py-14 text-center sm:px-12 sm:py-20">
      <h3 className="font-heading text-2xl font-semibold text-[#292624] sm:text-3xl">
        {title}
      </h3>

      <p className="mx-auto mt-3 max-w-xl font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base">
        {description}
      </p>

      {actionHref && actionText && (
        <div className="mt-8">
          <Link
            href={actionHref}
            className="group inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#000000] px-6 py-3 font-body text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-[#B32625]"
          >
            {actionText}
          </Link>
        </div>
      )}
    </div>
  );
}
