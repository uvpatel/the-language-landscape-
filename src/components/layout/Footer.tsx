
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IconBrandInstagram, IconBrandLinkedin } from "@tabler/icons-react";
import { motion, useReducedMotion } from "motion/react";
import logo from "../../../public/logo.png";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Blog", href: "/blog" },
  { label: "Say Bonjour", href: "/contact" },
  { label: "FAQs", href: "/contact#faqs" },
  { label: "Legal & Policies", href: "/legal" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Footer() {
  const [year, setYear] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    // Keep the year client-derived so prerendering and hydration stay deterministic.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setYear(new Date().getFullYear());
  }, []);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const reveal = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease },
    },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.08,
      },
    },
  };

  const viewport = {
    once: true,
    amount: 0.15,
  };

  return (
    <footer className="bg-[#F8F5EF] pb-[env(safe-area-inset-bottom)] text-[#514A45]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16">
        <motion.div
          variants={stagger}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "visible"}
          viewport={viewport}
          className="grid grid-cols-1 gap-10 border-t border-[#292624]/10 py-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_1.15fr_1.05fr_1fr] lg:gap-0"
        >
          <motion.div variants={reveal} className="lg:pr-8 xl:pr-10">
            <Link href="/" className="brand-logo-link group inline-flex items-center gap-3">
              <Image
                src={logo}
                alt="The Language Landscapes"
                width={56}
                height={56}
                className="brand-logo-icon h-12 w-12 rounded-full object-contain sm:h-14 sm:w-14"
              />

              <span className="font-heading text-[20px] font-semibold leading-[1.02] tracking-[-0.02em] text-[#292624]">
                The Language
                <br />
                Landscapes Inc<span className="text-[#B32625]">.</span>
              </span>
            </Link>
            <p className="mt-4 max-w-[310px] font-body text-sm font-normal leading-6 text-[#635B53] sm:text-base sm:leading-7">
              Step in curious. Step out multilingual.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { label: "Instagram", Icon: IconBrandInstagram },
                { label: "LinkedIn", Icon: IconBrandLinkedin },
              ].map(({ label, Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="social-icon-link flex h-11 w-11 items-center justify-center rounded-full border border-[#292624]/10 text-[#514A45] hover:border-[#B32625] hover:text-[#B32625]"
                >
                  <Icon size={17} stroke={1.6} className="social-icon" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={reveal} className="border-[#292624]/10 lg:border-l lg:px-8 xl:px-10">
            <h2 className="mb-5 font-heading text-base font-semibold tracking-[-0.01em] text-[#292624]">
              Explore Pages
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 font-body text-sm font-normal text-[#635B53] sm:text-base lg:grid-cols-1 xl:grid-cols-2">
              {navigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href.split("#")[0]);

                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`inline-block py-0.5 transition-colors hover:text-[#B32625] ${
                        isActive ? "text-[#292624] underline decoration-[#B32625]/60 underline-offset-4" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          <motion.div variants={reveal} className="border-[#292624]/10 lg:border-l lg:px-8 xl:px-10">
            <h2 className="mb-5 font-heading text-base font-semibold tracking-[-0.01em] text-[#292624]">
              Let&apos;s Talk Languages
            </h2>
            <div className="space-y-3 font-body text-sm font-normal leading-6 text-[#635B53]">
              <p className="text-sm font-normal text-[#292624] sm:text-base">
                Questions? Ideas? Collaborations?
              </p>
              <a
                href="mailto:connect@thelanguagefoundation.com"
                className="block text-sm font-normal text-[#000000] transition-colors hover:text-[#B32625] hover:underline"
              >
                <span className="[overflow-wrap:anywhere]">connect@thelanguagefoundation.com</span>
              </a>
              <p className="text-sm font-normal leading-6 text-[#635B53]">
                Or simply say bonjour — we&apos;ll take it from there.
              </p>
            </div>
          </motion.div>

          <motion.div variants={reveal} className="border-[#292624]/10 lg:border-l lg:pl-8 xl:pl-10">
            <h2 className="mb-5 font-heading text-base font-semibold tracking-[-0.01em] text-[#292624]">
              Connect With Us
            </h2>
            <div className="space-y-3 font-body text-sm font-normal leading-6 text-[#635B53] sm:text-base">
              <a
                href="https://wa.me/916353145434"
                target="_blank"
                rel="noreferrer"
                className="block transition-colors hover:text-[#B32625]"
              >
                <span>+91 6353 145 434</span>
              </a>
              <a
                href="https://wa.me/3673800601"
                target="_blank"
                rel="noreferrer"
                className="block transition-colors hover:text-[#B32625]"
              >
                <span>+367-380-0601</span>
              </a>
              <p className="pt-1 text-sm font-normal leading-6 text-[#635B53]">
                Available on WhatsApp for inquiries and consultations.
              </p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.6, ease }}
          className="flex flex-col justify-between gap-4 border-t border-[#292624]/10 py-6 font-body text-sm font-normal text-[#635B53] md:flex-row md:items-center"
        >
          <p className="text-sm font-normal">
            © {year ?? 2026} The Language Landscapes Inc. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-normal">
            <Link href="/legal#privacy-policy" className="transition-colors hover:text-[#B32625]">
              Privacy Policy
            </Link>
            <Link href="/legal#terms-and-conditions" className="transition-colors hover:text-[#B32625]">
              Terms &amp; Conditions
            </Link>
            <p className="font-body text-sm font-normal text-[#000000] sm:text-base">
              A world beyond words.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
