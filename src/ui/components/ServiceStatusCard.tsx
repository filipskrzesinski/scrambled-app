"use client";

import React from "react";
import * as SubframeUtils from "../utils";

export interface ServiceStatusCardRootProps
  extends React.HTMLAttributes<HTMLDivElement> {
  statusLabel?: React.ReactNode;
  seatedCount?: React.ReactNode;
  dueIn?: React.ReactNode;
  avgTime?: React.ReactNode;
  tablesBehind?: React.ReactNode;
  children?: React.ReactNode;
  inProgress?: boolean;
  className?: string;
}

const ServiceStatusCardRoot = React.forwardRef<
  HTMLDivElement,
  ServiceStatusCardRootProps
>(function ServiceStatusCardRoot(
  {
    statusLabel,
    seatedCount,
    dueIn,
    avgTime,
    tablesBehind,
    children,
    inProgress = false,
    className,
    ...otherProps
  }: ServiceStatusCardRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "flex w-full max-w-[768px] cursor-pointer flex-col items-start gap-3 rounded-xl bg-secondary-background px-4 py-4 transition-colors hover:bg-accent-container",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      {children ? (
        <div className="flex items-center gap-2">{children}</div>
      ) : statusLabel ? (
        <div className="flex items-center gap-2">
          <div
            className={SubframeUtils.twClassNames(
              "flex h-2 w-2 flex-none items-start rounded-full shrink-0",
              inProgress ? "bg-accent-fill" : "bg-beta-fill"
            )}
          />
          <span className="text-caption font-caption text-primary-text normal-nums">
            {statusLabel}
          </span>
        </div>
      ) : null}
      <div className="flex items-center gap-3">
        {seatedCount ? (
          <span className="text-data-caption font-data-caption text-neutral-700 tracking-[-0.6px] normal-nums">
            {seatedCount}
          </span>
        ) : null}
        <div className="flex h-3 w-px flex-none items-start bg-accent-border-emphasis shrink-0" />
        {dueIn ? (
          <span className="text-data-caption font-data-caption text-neutral-700 tracking-[-0.6px] normal-nums">
            {dueIn}
          </span>
        ) : null}
        <div className="flex h-3 w-px flex-none items-start bg-accent-border-emphasis shrink-0" />
        {avgTime ? (
          <span className="text-data-caption font-data-caption text-neutral-700 tracking-[-0.6px] normal-nums">
            {avgTime}
          </span>
        ) : null}
        <div className="flex h-3 w-px flex-none items-start bg-accent-border-emphasis shrink-0" />
        {tablesBehind ? (
          <span className="text-data-caption font-data-caption text-neutral-700 tracking-[-0.6px] normal-nums">
            {tablesBehind}
          </span>
        ) : null}
      </div>
    </div>
  );
});

export const ServiceStatusCard = ServiceStatusCardRoot;
