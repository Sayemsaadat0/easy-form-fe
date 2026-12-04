import { cn } from '@/lib/utils';

const TONES = [
  'bg-brand-lime text-brand-lime-foreground',
  'bg-brand-ink text-brand-ink-foreground',
  'bg-muted text-foreground',
] as const;

/** Initial in a circle; the tone is derived from the name so it stays stable. */
export default function Avatar({ name, className }: { name: string; className?: string }) {
  const tone = TONES[[...name].reduce((n, c) => n + c.charCodeAt(0), 0) % TONES.length];
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid size-9 shrink-0 place-items-center rounded-full text-xs font-medium',
        tone,
        className,
      )}
    >
      {name[0]}
    </span>
  );
}
