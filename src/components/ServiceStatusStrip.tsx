interface ServiceStatusStripProps {
  /** Guests currently seated across the floor. */
  seated: number;
  /** Covers expected in the next 15 minutes. */
  dueSoon: number;
  /** Average dining time, pre-formatted (e.g. "47 min"). */
  avgDiningTime: string;
}

export function ServiceStatusStrip({
  seated,
  dueSoon,
  avgDiningTime,
}: ServiceStatusStripProps) {
  return (
    <div className="flex w-full max-w-[768px] items-center gap-3 rounded-2xl bg-accent-container p-4">
      <div className="flex items-center gap-2">
        <div className="flex h-2 w-2 flex-none items-start rounded-full bg-success-fill" />
        <span className="text-caption font-caption text-primary-text">
          Service in progress
        </span>
      </div>
      <div className="flex h-3 w-px flex-none items-start bg-neutral-border" />
      <div className="flex items-center gap-3">
        <span className="text-data-caption font-data-caption text-neutral-700">
          Seated {seated}
        </span>
        <div className="flex h-3 w-px flex-none items-start bg-accent-border-emphasis" />
        <span className="text-data-caption font-data-caption text-neutral-700">
          Due in 15m {dueSoon}
        </span>
        <div className="flex h-3 w-px flex-none items-start bg-accent-border-emphasis" />
        <span className="text-data-caption font-data-caption text-neutral-700">
          Avg {avgDiningTime}
        </span>
      </div>
    </div>
  );
}
