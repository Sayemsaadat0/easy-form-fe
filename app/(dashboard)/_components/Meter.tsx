type MeterProps = { label: string; value: number; display: string; caption?: string };

/** Horizontal progress bar. `value` is 0-100. */
export default function Meter({ label, value, display, caption }: MeterProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className="grid gap-2 rounded-[0.625rem] bg-secondary p-4">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="text-xl font-medium">{display}</span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(clamped)}
        className="h-2 overflow-hidden rounded-full bg-card"
      >
        <div className="h-full rounded-full bg-brand-ink" style={{ width: `${clamped}%` }} />
      </div>
      {caption && <p className="text-xs text-muted-foreground">{caption}</p>}
    </div>
  );
}
