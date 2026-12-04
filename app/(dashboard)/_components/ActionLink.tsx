import Link from 'next/link';
import { cn } from '@/lib/utils';

const VARIANTS = {
  light: 'bg-card text-foreground shadow-sm hover:bg-card/70',
  ink: 'bg-brand-ink text-brand-ink-foreground hover:bg-brand-ink/90',
} as const;

type ActionLinkProps = React.ComponentProps<typeof Link> & { variant?: keyof typeof VARIANTS };

/** Compact pill link for page header actions. */
export default function ActionLink({ variant = 'light', className, ...props }: ActionLinkProps) {
  return (
    <Link
      className={cn(
        'inline-flex h-10 items-center gap-2 rounded-[0.625rem] px-4 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 [&_svg]:size-4',
        VARIANTS[variant],
        className,
      )}
      {...props}
    />
  );
}
