'use client';

import { CheckIcon, ChevronDownIcon, SearchIcon } from 'lucide-react';
import { useId, useMemo, useState } from 'react';
import type { DateRange } from 'react-day-picker';
import Card from '@/components/shared_compoents/Card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { DashboardUser, Plan, UserStatus } from '@/lib/dashboard/data';
import { cn } from '@/lib/utils';
import DataTable, { type Column } from './DataTable';
import DateRangeFilter from './DateRangeFilter';
import Pagination from './Pagination';
import StatusPill from './StatusPill';
import UserActions from './UserActions';
import { usePagination } from './usePagination';

type StatusTab = UserStatus | 'all';

const PLANS: readonly (Plan | 'All')[] = ['All', 'Starter', 'Pro', 'Business'];
const TABS: readonly { id: StatusTab; label: string }[] = [
  { id: 'all', label: 'All users' },
  { id: 'active', label: 'Active' },
  { id: 'trialing', label: 'Trialing' },
  { id: 'churned', label: 'Churned' },
];

const CONTROL =
  'inline-flex h-9 items-center gap-2 rounded-[0.625rem] bg-card px-3 text-[13px] font-medium shadow-none ring-1 ring-muted outline-none focus-visible:ring-2 focus-visible:ring-primary-600';

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

function inRange(iso: string, range: DateRange | undefined): boolean {
  if (!range?.from) return true;
  const t = new Date(iso).getTime();
  const from = Date.UTC(range.from.getFullYear(), range.from.getMonth(), range.from.getDate());
  const end = range.to ?? range.from;
  const to = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  return t >= from && t <= to;
}

export default function UsersTable({ users }: { users: readonly DashboardUser[] }) {
  const searchId = useId();
  const [list, setList] = useState(users);
  const [query, setQuery] = useState('');
  const [plan, setPlan] = useState<Plan | 'All'>('All');
  const [range, setRange] = useState<DateRange | undefined>();
  const [tab, setTab] = useState<StatusTab>('all');

  // Search, plan and date apply to the tab counts; the tab narrows the rows.
  const scoped = useMemo(() => {
    const q = query.trim().toLowerCase();
    return list.filter(
      (u) =>
        (plan === 'All' || u.plan === plan) &&
        inRange(u.joinedAt, range) &&
        (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)),
    );
  }, [list, query, plan, range]);

  const counts = useMemo(
    () => ({
      all: scoped.length,
      active: scoped.filter((u) => u.status === 'active').length,
      trialing: scoped.filter((u) => u.status === 'trialing').length,
      churned: scoped.filter((u) => u.status === 'churned').length,
    }),
    [scoped],
  );

  const rows = useMemo(
    () => (tab === 'all' ? scoped : scoped.filter((u) => u.status === tab)),
    [scoped, tab],
  );

  const paging = usePagination(rows);

  // Any filter change returns to the first page.
  const reset =
    <T,>(set: (v: T) => void) =>
    (v: T) => {
      set(v);
      paging.firstPage();
    };

  const filtered = query !== '' || plan !== 'All' || Boolean(range?.from) || tab !== 'all';
  const clearFilters = () => {
    setQuery('');
    setPlan('All');
    setRange(undefined);
    setTab('all');
    paging.firstPage();
  };

  const remove = (id: string) => setList((prev) => prev.filter((u) => u.id !== id));

  const columns: readonly Column<DashboardUser>[] = [
    {
      id: 'user',
      header: 'User',
      className: 'w-[30%] max-w-0',
      cell: (u) => (
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-7 shrink-0 place-items-center rounded-[0.375rem] bg-secondary text-xs font-medium"
          >
            {u.name[0]}
          </span>
          <div className="min-w-0">
            <p className="truncate font-medium" title={u.name}>
              {u.name}
            </p>
            <p className="truncate text-xs text-muted-foreground" title={u.email}>
              {u.email}
            </p>
          </div>
        </div>
      ),
    },
    { id: 'plan', header: 'Plan', cell: (u) => u.plan },
    { id: 'status', header: 'Status', cell: (u) => <StatusPill status={u.status} /> },
    {
      id: 'forms',
      header: 'Forms',
      align: 'right',
      cellClassName: 'tabular-nums',
      cell: (u) => u.forms,
    },
    {
      id: 'responses',
      header: 'Responses',
      align: 'right',
      cellClassName: 'tabular-nums',
      cell: (u) => u.responses.toLocaleString('en-US'),
    },
    {
      id: 'joined',
      header: 'Joined',
      cellClassName: 'text-muted-foreground',
      cell: (u) => dateFormat.format(new Date(u.joinedAt)),
    },
    {
      id: 'actions',
      header: 'Actions',
      align: 'right',
      sticky: true,
      cell: (u) => (
        <div className="-mr-2 flex justify-end">
          <UserActions user={u} onRemove={remove} />
        </div>
      ),
    },
  ];

  return (
    <div className="grid gap-4">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter by status"
          className="relative flex gap-7 overflow-x-auto before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-foreground/10"
        >
          {TABS.map(({ id, label }) => {
            const selected = tab === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={selected}
                onClick={() => reset(setTab)(id)}
                className={cn(
                  'relative z-10 flex h-10 shrink-0 items-center gap-2 text-[13px] font-medium whitespace-nowrap transition-colors outline-none focus-visible:rounded-[0.375rem] focus-visible:outline-2 focus-visible:outline-primary-600',
                  selected ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {label}
                <span className="text-xs text-muted-foreground tabular-nums">{counts[id]}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-brand-ink transition-opacity',
                    selected ? 'opacity-100' : 'opacity-0',
                  )}
                />
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <label htmlFor={searchId} className="sr-only">
              Search users
            </label>
            <SearchIcon
              className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => reset(setQuery)(e.target.value)}
              onKeyDown={(e) => e.key === 'Escape' && reset(setQuery)('')}
              placeholder="Search users..."
              className={cn(
                CONTROL,
                'w-56 pr-9 placeholder:font-normal placeholder:text-muted-foreground',
              )}
            />
          </div>
          <DateRangeFilter value={range} onChange={reset(setRange)} className={CONTROL} />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" className={CONTROL}>
                Plan: {plan}
                <ChevronDownIcon className="size-3.5" aria-hidden="true" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-44">
              {PLANS.map((p) => (
                <DropdownMenuItem key={p} onSelect={() => reset(setPlan)(p)}>
                  <CheckIcon className={cn(plan !== p && 'invisible')} aria-hidden="true" />
                  {p === 'All' ? 'All plans' : p}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <Card as="section" className="overflow-hidden rounded-[0.75rem] p-0">
        <DataTable
          caption="Users"
          columns={columns}
          rows={paging.visible}
          rowKey={(u) => u.id}
          empty={
            <>
              <p>No users match your filters.</p>
              {filtered && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="h-9 rounded-[0.5rem] bg-secondary px-3 text-[13px] font-medium text-foreground hover:bg-muted"
                >
                  Clear filters
                </button>
              )}
            </>
          }
        />

        <div className="px-4 py-3">
          <Pagination
            page={paging.page}
            pageSize={paging.pageSize}
            total={rows.length}
            onPageChange={paging.setPage}
            onPageSizeChange={paging.setPageSize}
          />
        </div>
      </Card>
    </div>
  );
}
