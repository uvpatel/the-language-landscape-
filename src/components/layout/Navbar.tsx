
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "../../../public/logo.png";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Blog", href: "/blog" },
  { label: "Say Bonjour", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#292624]/10 bg-[#F8F5EF]/95 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-5 sm:px-8 md:px-10 lg:px-16"
        aria-label="Main navigation"
      >
        {/* Brand */}
        <Link
          href="/"
          className="brand-logo-link group flex shrink-0 items-center gap-3"
          aria-label="The Language Landscapes home"
        >
          <Image
            src={logo}
            alt="The Language Landscapes logo"
            width={52}
            height={52}
            priority
            className="brand-logo-icon h-11 w-11 rounded-full object-contain md:h-[52px] md:w-[52px]"
          />

          <span className="font-heading text-[18px] font-semibold leading-[1.02] tracking-[-0.02em] text-[#292624] sm:text-[20px] md:text-[22px]">
            The Language
            <br />
            Landscapes Inc<span className="text-[#B32625]">.</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navLinks.map((link) => {
            const isActive = pathname?.startsWith(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`group relative py-2 font-body text-sm font-normal tracking-wide transition-colors duration-300 hover:text-[#B32625] ${
                  isActive ? "text-[#B32625]" : "text-[#514A45]"
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 h-px bg-[#B32625] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}

          <Link
            href="/contact#inquiry"
            className="group inline-flex items-center gap-2 rounded-sm bg-[#000000] px-5 py-3 font-body text-sm font-semibold text-white transition-all duration-300 hover:bg-[#B32625]"
          >
            Let&apos;s Talk
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="flex h-11 items-center justify-center px-3 font-body text-sm font-semibold uppercase tracking-[0.14em] text-[#292624] transition-colors hover:text-[#B32625] lg:hidden"
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {/* Mobile navigation */}
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-in-out lg:hidden ${
          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0">
          <div className="border-t border-[#292624]/10 bg-[#F8F5EF] px-5 pb-7 pt-4 sm:px-8">
            <div className="flex flex-col">
              {navLinks.map((link, index) => {
                const isActive = pathname?.startsWith(link.href);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between border-b border-[#292624]/10 py-4 font-body text-base font-normal transition-colors hover:text-[#B32625] ${
                      isActive ? "text-[#B32625]" : "text-[#292624]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-sm font-normal text-[#635B53]">
                      0{index + 1}
                    </span>
                  </Link>
                );
              })}
            </div>

            <Link
              href="/contact#inquiry"
              onClick={() => setIsOpen(false)}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-sm bg-[#000000] px-5 py-4 font-body text-sm font-semibold text-white transition-colors hover:bg-[#B32625]"
            >
              Let&apos;s Talk
            </Link>

            <p className="mt-6 text-center font-body text-sm font-normal tracking-[0.12em] text-[#635B53]">
              LANGUAGE · CULTURE · CONNECTION
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
