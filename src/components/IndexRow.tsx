import Link from "next/link";
import { FeatherChevronRight } from "@subframe/core";

interface IndexRowProps {
  href: string;
  label: string;
  description: string;
  /** Short live metric shown on the right; omitted when the section has none. */
  metric?: string;
  /** Hairline rule above the row; set on every row but the first of the index. */
  divided?: boolean;
}

export function IndexRow({
  href,
  label,
  description,
  metric,
  divided,
}: IndexRowProps) {
  return (
    <Link href={href} className="group block w-full no-underline">
      {divided && <div className="mx-5 h-px bg-neutral-border" />}
      <div className="flex w-full items-center gap-x-4 px-5 py-4 transition-colors duration-150 group-hover:bg-neutral-container">
        <div className="flex min-w-0 grow shrink items-baseline gap-x-3">
          <span className="whitespace-nowrap text-editorial-subtitle-1 font-editorial-subtitle-1 text-primary-text">
            {label}
          </span>
          <span className="truncate text-support font-support text-primary-text">
            {description}
          </span>
        </div>
        <div className="flex flex-none items-center gap-x-3">
          {metric && (
            <span className="text-support font-support text-neutral-500">
              {metric}
            </span>
          )}
          <FeatherChevronRight className="text-[16px] text-neutral-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-neutral-600" />
        </div>
      </div>
    </Link>
  );
}
