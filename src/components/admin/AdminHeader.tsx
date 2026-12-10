"use client";

import React from "react";
import Link from "next/link";
import { AdminDropdownMenu, AdminDropdownMenuItem } from "./AdminDropdownMenu";
import { AnimatedChevronIcon } from "@/components/ui/animated-icons";

interface AdminHeaderProps {
  onToggleMobileSidebar: () => void;
  title?: string;
}

export function AdminHeader({
  onToggleMobileSidebar,
  title,
}: AdminHeaderProps) {
  const quickActionItems: AdminDropdownMenuItem[] = [
    {
      label: "New Article",
      href: "/admin/blogs/create",
      description: "Compose a new editorial blog post",
      badge: "Draft",
    },
    {
      label: "New Category",
      href: "/admin/categories",
      description: "Manage and create editorial taxonomies",
    },
    {
      label: "Upload Media",
      href: "/admin/media",
      description: "Add image assets to Cloudinary library",
    },
    {
      label: "View Live Site",
      href: "/blog",
      description: "Open the public blog page in new tab",
      dividerBefore: true,
    },
  ];

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-[#E6E0D5] bg-[#F8F5EF]/95 px-6 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onToggleMobileSidebar}
          aria-label="Open navigation menu"
          className="rounded-sm px-2.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#514A45] transition-colors hover:bg-[#EFE9DF] lg:hidden"
        >
          Menu
        </button>

        {title && (
          <h1 className="font-serif text-lg font-normal tracking-tight text-[#292624] sm:text-xl">
            {title}
          </h1>
        )}
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/blog"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-1.5 rounded-sm border border-[#E6E0D5] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#514A45] transition-colors hover:border-[#292624] sm:inline-flex"
        >
          <span>Live Site</span>
        </Link>

        {/* Quick Actions Dropdown Menu */}
        <AdminDropdownMenu
          align="right"
          trigger={
            <div className="inline-flex items-center gap-1.5 rounded-sm bg-[#000000] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#B32625]">
              <span>Actions</span>
              <AnimatedChevronIcon size={12} className="opacity-85" />
            </div>
          }
          items={quickActionItems}
        />
      </div>
    </header>
  );
}

export default AdminHeader;
