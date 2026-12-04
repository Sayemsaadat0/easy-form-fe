import { CheckIcon, ChevronDownIcon, SearchIcon } from 'lucide-react';
import { useId } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Conversation, ConversationStatus } from '@/lib/dashboard/support';
import { cn } from '@/lib/utils';
import Avatar from './Avatar';

export type StatusFilter = ConversationStatus | 'all';

const FILTERS: readonly { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'All chats' },
  { id: 'open', label: 'Open' },
  { id: 'pending', label: 'Pending' },
  { id: 'resolved', label: 'Resolved' },
];
const GROUPS: readonly { id: ConversationStatus; label: string }[] = [
  { id: 'open', label: 'Open' },
  { id: 'pending', label: 'Pending' },
  { id: 'resolved', label: 'Resolved' },
];

type ConversationListProps = {
  conversations: readonly Conversation[];
  activeId: string;
  filter: StatusFilter;
  query: string;
  onFilter: (f: StatusFilter) => void;
  onQuery: (q: string) => void;
  onSelect: (id: string) => void;
};

export default function ConversationList({
  conversations,
  activeId,
  filter,
  query,
  onFilter,
  onQuery,
  onSelect,
}: ConversationListProps) {
  const searchId = useId();
  const current = FILTERS.find((f) => f.id === filter)!;

  return (
    <div className="flex min-h-0 flex-col">
      <div className="flex h-14 shrink-0 items-center justify-between px-4">
        <h2 className="text-sm font-semibold">Inbox</h2>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="inline-flex h-8 items-center gap-1.5 rounded-[0.5rem] px-2 text-[13px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
            >
              {current.label}
              <ChevronDownIcon className="size-3.5" aria-hidden="true" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-40">
            {FILTERS.map((f) => (
              <DropdownMenuItem key={f.id} onSelect={() => onFilter(f.id)}>
                <CheckIcon className={cn(filter !== f.id && 'invisible')} aria-hidden="true" />
                {f.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="relative px-3 pb-2">
        <label htmlFor={searchId} className="sr-only">
          Search conversations
        </label>
        <SearchIcon
          className="pointer-events-none absolute top-1/2 left-6 size-4 -translate-y-[60%] text-muted-foreground"
          aria-hidden="true"
        />
        <input
          id={searchId}
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search conversations..."
          className="h-9 w-full rounded-[0.625rem] bg-secondary pr-3 pl-9 text-[13px] outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary-600"
        />
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">
        {conversations.length === 0 && (
          <p className="px-3 py-10 text-center text-[13px] text-muted-foreground">
            No conversations found.
          </p>
        )}
        {GROUPS.map((g) => {
          const items = conversations.filter((c) => c.status === g.id);
          if (items.length === 0) return null;
          return (
            <section key={g.id} aria-label={g.label}>
              <h3 className="px-3 pt-3 pb-1 text-xs font-medium text-muted-foreground">
                {g.label} <span className="tabular-nums">{items.length}</span>
              </h3>
              <ul className="flex flex-col gap-0.5">
                {items.map((c) => {
                  const last = c.messages[c.messages.length - 1];
                  const active = c.id === activeId;
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => onSelect(c.id)}
                        aria-current={active ? 'true' : undefined}
                        className={cn(
                          'flex w-full items-start gap-3 rounded-[0.625rem] px-3 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-primary-600',
                          active && 'bg-secondary',
                        )}
                      >
                        <Avatar name={c.name} />
                        <span className="min-w-0 flex-1">
                          <span className="flex min-w-0 items-center justify-between gap-2">
                            <span
                              className={cn(
                                'truncate text-[13px]',
                                c.unread ? 'font-semibold' : 'font-medium',
                              )}
                            >
                              {c.name}
                            </span>
                            <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                              {c.ago}
                            </span>
                          </span>
                          <span className="mt-0.5 flex min-w-0 items-center gap-2">
                            <span
                              className={cn(
                                'truncate text-xs',
                                c.unread ? 'text-foreground' : 'text-muted-foreground',
                              )}
                            >
                              {last.text}
                            </span>
                            {c.unread && (
                              <>
                                <span
                                  aria-hidden="true"
                                  className="ml-auto size-2 shrink-0 rounded-full bg-brand-lime ring-1 ring-brand-ink/20"
                                />
                                <span className="sr-only">Unread</span>
                              </>
                            )}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
