import Link from 'next/link';
import { ArrowUpRightIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

type CtaButtonProps = React.ComponentProps<typeof Link> & {
  variant?: 'lime' | 'glass' | 'ink' | 'outline';
};

const VARIANTS: Record<NonNullable<CtaButtonProps['variant']>, string> = {
  lime: 'bg-brand-lime text-brand-lime-foreground hover:bg-brand-lime/90',
  glass: 'border border-white/60 bg-white/35 text-brand-ink backdrop-blur-md hover:bg-white/55',
  ink: 'bg-brand-ink text-brand-ink-foreground hover:bg-brand-ink/90',
  outline: 'border border-border bg-background text-foreground hover:bg-muted',
};

/** Pill button used for primary calls to action. Lime and ink variants end with a circular arrow. */
export default function CtaButton({
  children,
  variant = 'lime',
  className,
  ...props
}: CtaButtonProps) {
  const withArrow = variant === 'lime' || variant === 'ink';

  return (
    <Link
      {...props}
      className={cn(
        'group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 font-mono text-sm font-medium whitespace-nowrap uppercase transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
        withArrow && 'pr-2',
        VARIANTS[variant],
        className,
      )}
    >
      {children}
      {withArrow && (
        <span
          aria-hidden="true"
          className={cn(
            'grid size-8 shrink-0 place-items-center rounded-full transition-transform duration-200 group-hover:rotate-45',
            variant === 'lime'
              ? 'bg-brand-ink text-brand-lime'
              : 'bg-brand-lime text-brand-lime-foreground',
          )}
        >
          <ArrowUpRightIcon className="size-4" />
        </span>
      )}
    </Link>
  );
}
