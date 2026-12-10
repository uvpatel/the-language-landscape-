import React from "react";
import Image from "next/image";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownContentProps {
  content: string;
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className="editorial-prose font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base sm:leading-8">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => {
            const id =
              typeof children === "string"
                ? children.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-")
                : undefined;
            return (
              <h1
                id={id}
                className="mb-6 mt-12 scroll-mt-28 font-heading text-3xl font-bold tracking-tight text-[#292624] sm:text-4xl"
              >
                {children}
              </h1>
            );
          },

          h2: ({ children }) => {
            const id =
              typeof children === "string"
                ? children.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-")
                : undefined;
            return (
              <h2
                id={id}
                className="group relative mb-5 mt-12 scroll-mt-28 font-heading text-2xl font-semibold tracking-tight text-[#292624] sm:text-3xl"
              >
                <span className="mr-2 -ml-6 select-none font-body text-xl text-[#000000] opacity-0 transition-opacity group-hover:opacity-100">
                  #
                </span>
                {children}
              </h2>
            );
          },

          h3: ({ children }) => {
            const id =
              typeof children === "string"
                ? children.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-")
                : undefined;
            return (
              <h3
                id={id}
                className="mb-4 mt-8 scroll-mt-28 font-heading text-xl font-semibold tracking-tight text-[#292624] sm:text-2xl"
              >
                {children}
              </h3>
            );
          },

          h4: ({ children }) => (
            <h4 className="mb-3 mt-6 font-heading text-lg font-semibold text-[#292624]">
              {children}
            </h4>
          ),

          em: ({ children }) => (
            <em className="not-italic">{children}</em>
          ),

          p: ({ children }) => (
            <p className="mb-6 font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base sm:leading-8">
              {children}
            </p>
          ),

          blockquote: ({ children }) => (
            <figure className="my-10 border-l-2 border-[#000000] pl-6 sm:pl-8">
              <blockquote className="font-body text-base font-normal leading-8 text-[#292624]">
                {children}
              </blockquote>
            </figure>
          ),

          ul: ({ children }) => (
            <ul className="my-6 space-y-3 pl-6 list-disc marker:text-[#000000]">
              {children}
            </ul>
          ),

          ol: ({ children }) => (
            <ol className="my-6 space-y-3 pl-6 list-decimal marker:text-[#000000]">
              {children}
            </ol>
          ),

          li: ({ children }) => (
            <li className="font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base sm:leading-8">
              {children}
            </li>
          ),

          hr: () => (
            <hr className="my-12 border-t border-[#D9CFC2]/60" />
          ),

          a: ({ href, children }) => {
            const isExternal = href?.startsWith("http");
            if (isExternal) {
              return (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#000000] underline decoration-[#000000]/40 underline-offset-4 hover:text-[#B32625] hover:decoration-[#B32625]"
                >
                  {children}
                </a>
              );
            }
            return (
              <Link
                href={href || "#"}
                className="font-semibold text-[#000000] underline decoration-[#000000]/40 underline-offset-4 hover:decoration-[#000000]"
              >
                {children}
              </Link>
            );
          },

          img: ({ src, alt }) => {
            if (!src || typeof src !== "string") return null;

            return (
              <figure className="my-10 overflow-hidden rounded-sm border border-[#D9CFC2] bg-[#FBFAF6]">
                <div className="relative aspect-video w-full bg-[#EFE9DF]">
                  <Image
                    src={src}
                    alt={alt || "Article illustration"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 900px"
                  />
                </div>
                {alt && (
                  <figcaption className="border-t border-[#D9CFC2]/70 bg-[#F8F5EF] px-5 py-3 text-center text-xs text-[#635B53]">
                    {alt}
                  </figcaption>
                )}
              </figure>
            );
          },

          table: ({ children }) => (
            <div className="my-8 overflow-x-auto rounded-sm border border-[#D9CFC2]">
              <table className="w-full text-left text-sm text-[#514A45]">
                {children}
              </table>
            </div>
          ),

          thead: ({ children }) => (
            <thead className="border-b border-[#D9CFC2] bg-[#EFE9DF] text-xs font-semibold uppercase tracking-[0.1em] text-[#292624]">
              {children}
            </thead>
          ),

          th: ({ children }) => (
            <th className="px-4 py-3">{children}</th>
          ),

          td: ({ children }) => (
            <td className="border-b border-[#D9CFC2]/50 px-4 py-3 text-xs sm:text-sm">
              {children}
            </td>
          ),

          code: ({ children, className }) => {
            const isBlock = className?.includes("language-");
            if (isBlock) {
              return (
                <div className="my-6 overflow-x-auto rounded-sm bg-[#292624] p-5 text-sm text-[#F8F5EF] font-body">
                  <code>{children}</code>
                </div>
              );
            }
            return (
              <code className="rounded-sm bg-[#EFE9DF] px-1.5 py-0.5 font-body text-xs text-[#000000]">
                {children}
              </code>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

export default MarkdownContent;
