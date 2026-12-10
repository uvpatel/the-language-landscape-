
interface ContactCardProps {
  indexLabel?: string;
  label: string;
  value: string;
  href: string;
  description: string;
}

export default function ContactCard({
  indexLabel,
  label,
  value,
  href,
  description,
}: ContactCardProps) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="group flex items-start gap-4 rounded-sm border border-[#D9CFC2] bg-[#F8F5EF] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B32625]/50 hover:shadow-[0_15px_40px_rgba(41,38,36,0.06)] sm:gap-5 sm:p-7"
    >
      {indexLabel && (
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#EFE9DF] font-body text-sm font-semibold text-[#000000] transition-colors group-hover:bg-[#B32625] group-hover:text-white sm:h-12 sm:w-12 sm:text-base">
          {indexLabel}
        </span>
      )}

      <div className="min-w-0 flex-1">
        <span className="block font-body text-xs font-semibold uppercase tracking-[0.18em] text-[#635B53]">
          {label}
        </span>

        <p className="mt-2 [overflow-wrap:anywhere] font-body text-base font-normal text-[#292624]">
          {value}
        </p>

        <p className="mt-1.5 font-body text-sm font-normal leading-6 text-[#635B53]">
          {description}
        </p>
      </div>
    </a>
  );
}
