import { cn } from '@/lib/utils';

type CardProps = React.ComponentProps<'div'> & {
  as?: 'div' | 'section' | 'article';
  /** `light` is a white card on a gray page, `dark` an ink card. */
  tone?: 'light' | 'dark';
};

/** The rounded surface used by every card in the app. */
export default function Card({ as: Tag = 'div', tone = 'light', className, ...props }: CardProps) {
  return (
    <Tag
      className={cn(
        'rounded-[var(--card-radius,var(--radius-3xl))] p-6',
        tone === 'dark'
          ? 'bg-brand-ink text-brand-ink-foreground'
          : 'bg-card text-card-foreground shadow-sm',
        className,
      )}
      {...props}
    />
  );
}
