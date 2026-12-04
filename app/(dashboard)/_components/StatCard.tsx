import { ArrowDownRightIcon, ArrowUpRightIcon } from 'lucide-react';
import Card from '@/components/shared_compoents/Card';
import type { Stat } from '@/lib/dashboard/data';
import { cn } from '@/lib/utils';
import Pill from './Pill';

function DeltaPill({ delta }: { delta: number }) {
  const up = delta >= 0;
  const Arrow = up ? ArrowUpRightIcon : ArrowDownRightIcon;
  return (
    <Pill tone={up ? 'lime' : 'neutral'}>
      <Arrow className="size-3" aria-hidden="true" />
      {Math.abs(delta).toFixed(1)}%
      <span className="sr-only"> {up ? 'increase' : 'decrease'} since last month</span>
    </Pill>
  );
}

type StatCardProps = { stat: Stat; tone?: 'light' | 'dark'; compact?: boolean };

export default function StatCard({ stat, tone = 'light', compact = false }: StatCardProps) {
  const { label, value, hint, delta, icon: Icon } = stat;
  const dark = tone === 'dark';

  if (compact) {
    return (
      <Card tone={tone} className="flex items-center gap-3 p-4">
        {Icon && (
          <span className="grid size-10 shrink-0 place-items-center rounded-[0.5rem] bg-secondary">
            <Icon className="size-4" aria-hidden="true" />
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate text-xs text-muted-foreground">{label}</p>
          <p className="text-xl leading-tight font-medium tracking-tight">{value}</p>
        </div>
      </Card>
    );
  }

  return (
    <Card tone={tone} className="grid gap-4 p-4 sm:gap-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p
          className={cn('text-sm', dark ? 'text-brand-ink-foreground/60' : 'text-muted-foreground')}
        >
          {label}
        </p>
        {Icon && (
          <span
            className={cn(
              'grid size-9 place-items-center rounded-[0.5rem]',
              dark ? 'bg-brand-ink-foreground/10' : 'bg-secondary',
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
          </span>
        )}
      </div>
      <p className="text-2xl font-medium tracking-tight sm:text-3xl lg:text-4xl">{value}</p>
      {(hint || delta !== undefined) && (
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="hidden text-muted-foreground sm:inline">{hint}</span>
          {delta !== undefined && <DeltaPill delta={delta} />}
        </div>
      )}
    </Card>
  );
}
