import { cn } from '@/lib/utils';

const TONES = {
  neutral: 'bg-muted text-foreground',
  white: 'bg-card text-foreground shadow-sm',
  lime: 'bg-brand-lime text-brand-lime-foreground',
  ink: 'bg-brand-ink text-brand-ink-foreground',
} as const;

export type PillTone = keyof typeof TONES;

type PillProps = React.ComponentProps<'span'> & { tone?: PillTone };

/** Small rounded label used for statuses, trends and counts. */
export default function Pill({ tone = 'neutral', className, ...props }: PillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap',
        TONES[tone],
        className,
      )}
      {...props}
    />
  );
}
