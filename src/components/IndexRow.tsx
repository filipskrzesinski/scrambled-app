import Link from "next/link";
import { FeatherChevronRight } from "@subframe/core";

interface IndexRowProps {
  href: string;
  label: string;
  description: string;
  /** Short live metric shown on the right, or "—" when the section has none. */
  metric: string;
  /** Hides the bottom rule on the last row of the index. */
  isLast?: boolean;
}

export function IndexRow({
  href,
  label,
  description,
  metric,
  isLast = false,
}: IndexRowProps) {
  return (
    <Link href={href} className="group w-full no-underline">
      <div
        className={`flex w-full items-center pr-1 py-5 ${
          isLast ? "" : "border-b border-solid border-neutral-border"
        }`}
      >
        <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1">
          <span className="w-full text-editorial-subtitle-1 font-editorial-subtitle-1 text-primary-text">
            {label}
          </span>
          <span className="w-full text-support font-support text-secondary-text">
            {description}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-data-body font-data-body text-neutral-500">
            {metric}
          </span>
          <FeatherChevronRight className="text-[16px] text-neutral-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-neutral-600" />
        </div>
      </div>
    </Link>
  );
}
