import type { DashboardUser } from '@/lib/dashboard/data';
import StatusPill from './StatusPill';

const month = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });
const day = new Intl.DateTimeFormat('en-US', { day: 'numeric', timeZone: 'UTC' });

/** List of recent accounts with a date chip, name, plan and status. */
export default function ActivityList({ users }: { users: readonly DashboardUser[] }) {
  return (
    <ul className="grid gap-4">
      {users.map((user) => {
        const date = new Date(user.joinedAt);
        return (
          <li key={user.id} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-[0.5rem] bg-secondary text-center text-sm leading-none font-medium"
            >
              <span>
                {day.format(date)}
                <span className="mt-0.5 block text-[0.65rem] font-normal text-muted-foreground">
                  {month.format(date)}
                </span>
              </span>
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{user.name}</p>
              <p className="truncate text-xs text-muted-foreground">{user.plan} plan</p>
            </div>
            <StatusPill status={user.status} />
          </li>
        );
      })}
    </ul>
  );
}
