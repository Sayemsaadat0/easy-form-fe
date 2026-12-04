'use client';

import {
  ChevronLeftIcon,
  ChevronsUpDownIcon,
  GlobeIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  LifeBuoyIcon,
  UsersIcon,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/shared_compoents/Logo';
import LogoMark from '@/components/shared_compoents/LogoMark';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { users } from '@/lib/dashboard/data';
import { ROUTES } from '@/lib/site';
import { cn } from '@/lib/utils';
import { useSidebarOpen } from './useSidebarOpen';

type NavItem = { label: string; href: string; icon: LucideIcon; count?: number };

const NAV: readonly { group: string; items: readonly NavItem[] }[] = [
  {
    group: 'Workspace',
    items: [
      { label: 'Overview', href: '/dashboard', icon: LayoutDashboardIcon },
      { label: 'Users', href: '/dashboard/users', icon: UsersIcon, count: users.length },
      { label: 'Support', href: '/dashboard/support', icon: LifeBuoyIcon },
    ],
  },
];

/**
 * Text fades in only when the sidebar is open and the screen is `lg` or wider.
 * Layout never changes between states: the sidebar just clips to its width, so
 * nothing jumps while the width animates.
 */
const LABEL =
  'whitespace-nowrap opacity-0 transition-opacity duration-200 group-data-[open=true]/sb:lg:opacity-100 motion-reduce:transition-none';

/** Dark left sidebar. An icon rail below `lg`; from `lg` up it can be collapsed to the rail. */
export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useSidebarOpen();

  return (
    <aside
      data-open={open}
      className="group/sb sticky top-0 h-svh w-18 shrink-0 transition-[width] duration-300 ease-out data-[open=true]:lg:w-60 motion-reduce:transition-none"
    >
      <div className="flex h-full flex-col gap-6 overflow-hidden bg-brand-ink px-3 py-4 text-brand-ink-foreground">
        <div className="relative h-11">
          <LogoMark
            light
            className={cn(
              'absolute top-[11.5px] left-[13.5px] size-[19px] transition-opacity duration-200',
              'group-data-[open=true]/sb:lg:opacity-0',
            )}
          />
          <Logo
            light
            className={cn('absolute top-1 left-4 [&_img]:h-9 [&_img]:max-w-none', LABEL)}
          />
        </div>

        <nav aria-label="Dashboard" className="grid grid-cols-[minmax(0,1fr)] gap-5">
          {NAV.map(({ group, items }) => (
            <div key={group} className="grid grid-cols-[minmax(0,1fr)] gap-0.5">
              <p
                className={cn('mb-1 h-4 px-4 text-xs text-brand-ink-foreground/50', LABEL)}
                aria-hidden="true"
              >
                {group}
              </p>
              {items.map(({ label, href, icon: Icon, count }) => {
                const active = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    title={label}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex h-9 min-w-0 items-center gap-3 overflow-hidden rounded-[0.5rem] px-4 text-[13px] outline-none focus-visible:ring-2 focus-visible:ring-brand-lime',
                      active
                        ? 'bg-brand-lime font-medium text-brand-lime-foreground'
                        : 'text-brand-ink-foreground/70 hover:bg-brand-ink-foreground/10 hover:text-brand-ink-foreground',
                    )}
                  >
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    <span className={LABEL}>{label}</span>
                    {count !== undefined && (
                      <span
                        className={cn(
                          'ml-auto rounded-full px-2 py-0.5 text-xs',
                          active
                            ? 'bg-brand-ink text-brand-ink-foreground'
                            : 'bg-brand-ink-foreground/15',
                          LABEL,
                        )}
                      >
                        {count}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Account menu"
              className="mt-auto flex w-full items-center gap-3 rounded-[0.75rem] bg-brand-ink-foreground/10 p-1.5 text-left transition-colors outline-none hover:bg-brand-ink-foreground/15 focus-visible:ring-2 focus-visible:ring-brand-lime data-[state=open]:bg-brand-ink-foreground/15"
            >
              <span
                aria-hidden="true"
                className="grid size-9 shrink-0 place-items-center rounded-[0.5rem] bg-brand-ink-foreground text-xs font-medium text-brand-ink"
              >
                A
              </span>
              <span className={cn('min-w-0 flex-1 text-sm leading-tight', LABEL)}>
                <span className="block font-medium">Admin</span>
                <span className="block text-xs text-brand-ink-foreground/60">Owner</span>
              </span>
              <ChevronsUpDownIcon
                className={cn('mr-2 size-4 shrink-0 text-brand-ink-foreground/60', LABEL)}
                aria-hidden="true"
              />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start">
            <DropdownMenuLabel>Signed in as Admin</DropdownMenuLabel>
            <DropdownMenuItem asChild>
              <Link href="/">
                <GlobeIcon aria-hidden="true" />
                Back to website
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href={ROUTES.login}>
                <LogOutIcon aria-hidden="true" />
                Sign out
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? 'Collapse sidebar' : 'Expand sidebar'}
        className="absolute top-6 -right-3.5 hidden size-7 place-items-center rounded-full bg-card text-foreground shadow-md transition-transform outline-none hover:scale-110 focus-visible:ring-2 focus-visible:ring-primary-600 lg:grid"
      >
        <ChevronLeftIcon
          className={cn(
            'size-4 transition-transform duration-300 motion-reduce:transition-none',
            !open && 'rotate-180',
          )}
          aria-hidden="true"
        />
      </button>
    </aside>
  );
}
