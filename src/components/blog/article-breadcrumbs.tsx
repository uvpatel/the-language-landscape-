import React from "react";
import Link from "next/link";

interface ArticleBreadcrumbsProps {
  categoryTitle: string;
  categorySlug: string;
  articleTitle: string;
}

export function ArticleBreadcrumbs({
  categoryTitle,
  categorySlug,
  articleTitle,
}: ArticleBreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumbs" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 font-body text-xs font-normal text-[#635B53]">
        <li>
          <Link
            href="/"
            className="transition-colors hover:text-[#B32625]"
          >
            Home
          </Link>
        </li>
        <li aria-hidden="true" className="text-[#635B53]/60">
          /
        </li>
        <li>
          <Link
            href="/blog"
            className="transition-colors hover:text-[#B32625]"
          >
            Blog
          </Link>
        </li>
        <li aria-hidden="true" className="text-[#635B53]/60">
          /
        </li>
        <li>
          <Link
            href={`/blog/category/${categorySlug}`}
            className="transition-colors hover:text-[#B32625]"
          >
            {categoryTitle}
          </Link>
        </li>
        <li aria-hidden="true" className="text-[#635B53]/60">
          /
        </li>
        <li
          aria-current="page"
          className="max-w-[240px] truncate text-[#292624] sm:max-w-[360px]"
        >
          {articleTitle}
        </li>
      </ol>
    </nav>
  );
}
