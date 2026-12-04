import type { Stat } from '@/lib/dashboard/data';
import StatCard from './StatCard';

type StatGridProps = {
  stats: readonly Stat[];
  tone?: 'light' | 'dark';
  /** Smaller cards with the icon beside the number. */
  compact?: boolean;
  label?: string;
};

/** Responsive row of stat cards. */
export default function StatGrid({ stats, tone, compact, label }: StatGridProps) {
  return (
    <section aria-label={label} className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.label} stat={stat} tone={tone} compact={compact} />
      ))}
    </section>
  );
}
