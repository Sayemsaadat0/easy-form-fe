import type { LucideIcon } from 'lucide-react';
import Card from '@/components/shared_compoents/Card';
import { cn } from '@/lib/utils';

type DashCardProps = {
  title: string;
  icon?: LucideIcon;
  description?: string;
  /** Right-aligned header slot, for a pill or a link. */
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

/** White card with a standard icon, title and optional action header. */
export default function DashCard({
  title,
  icon: Icon,
  description,
  action,
  className,
  children,
}: DashCardProps) {
  return (
    <Card as="section" className={cn('grid min-w-0 content-start gap-5', className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="grid gap-1">
          <h2 className="flex items-center gap-2.5 text-base font-medium">
            {Icon && <Icon className="size-4 text-muted-foreground" aria-hidden="true" />}
            {title}
          </h2>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </Card>
  );
}
