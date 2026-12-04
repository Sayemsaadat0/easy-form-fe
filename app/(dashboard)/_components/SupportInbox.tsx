'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import Card from '@/components/shared_compoents/Card';
import type { Conversation } from '@/lib/dashboard/support';
import { cn } from '@/lib/utils';
import ChatPane from './support/ChatPane';
import ConversationList, { type StatusFilter } from './support/ConversationList';
import DetailsPanel from './support/DetailsPanel';

const timeFormat = new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit' });

/** Three-pane support inbox: conversations, the open chat, and customer details. */
export default function SupportInbox({ initial }: { initial: readonly Conversation[] }) {
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');
  const router = useRouter();
  const pathname = usePathname();
  const chatParam = useSearchParams().get('chat');

  // The open chat lives in the URL (?chat=<id>) so it can be linked, reloaded and navigated back.
  const requested = items.some((c) => c.id === chatParam) ? chatParam : null;
  const activeId = requested ?? initial[0]?.id ?? '';
  const chatOpen = requested !== null;

  const [seen, setSeen] = useState<ReadonlySet<string>>(new Set());
  const list = useMemo(
    () => items.map((c) => ({ ...c, unread: c.unread && c.id !== requested && !seen.has(c.id) })),
    [items, requested, seen],
  );
  // A chat counts as read once opened, and stays read after you navigate away from it.
  const leave = () => requested && setSeen((prev) => new Set(prev).add(requested));
  const open = (id: string) => {
    leave();
    router.push(`${pathname}?chat=${id}`, { scroll: false });
  };

  // Wide screens always show a chat: put the default one in the URL too.
  useEffect(() => {
    if (!requested && activeId && window.matchMedia('(min-width: 1024px)').matches) {
      router.replace(`${pathname}?chat=${activeId}`, { scroll: false });
    }
  }, [requested, activeId, pathname, router]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return list.filter(
      (c) =>
        (filter === 'all' || c.status === filter) &&
        (!q ||
          c.name.toLowerCase().includes(q) ||
          c.messages.some((m) => m.text.toLowerCase().includes(q))),
    );
  }, [list, filter, query]);

  const active = list.find((c) => c.id === activeId);

  const update = (id: string, patch: (c: Conversation) => Conversation) =>
    setItems((prev) => prev.map((c) => (c.id === id ? patch(c) : c)));

  const send = (text: string) =>
    update(activeId, (c) => ({
      ...c,
      ago: 'now',
      unread: false,
      messages: [
        ...c.messages,
        {
          id: `m${c.messages.length + 1}`,
          author: 'agent',
          text,
          time: timeFormat.format(new Date()),
        },
      ],
    }));

  return (
    <Card
      as="section"
      aria-label="Support inbox"
      className="grid h-[calc(100svh-1.5rem)] min-h-[32rem] grid-cols-1 overflow-hidden rounded-[0.75rem] p-0 sm:h-[calc(100svh-3rem)] lg:h-[calc(100svh-62px)] lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)_300px]"
    >
      <div
        className={cn(
          'min-h-0 min-w-0 flex-col overflow-hidden lg:flex',
          chatOpen ? 'hidden' : 'flex',
        )}
      >
        <ConversationList
          conversations={visible}
          activeId={activeId}
          filter={filter}
          query={query}
          onFilter={setFilter}
          onQuery={setQuery}
          onSelect={open}
        />
      </div>

      <div
        className={cn(
          'min-h-0 border-secondary lg:flex lg:flex-col lg:border-l',
          chatOpen ? 'flex flex-col' : 'hidden',
        )}
      >
        {active ? (
          <ChatPane
            key={active.id}
            conversation={active}
            onSend={send}
            onToggleResolved={() =>
              update(active.id, (c) => ({
                ...c,
                status: c.status === 'resolved' ? 'open' : 'resolved',
              }))
            }
            onBack={() => {
              leave();
              router.push(pathname, { scroll: false });
            }}
          />
        ) : (
          <p className="m-auto text-[13px] text-muted-foreground">Select a conversation.</p>
        )}
      </div>

      {active && (
        <div className="hidden min-h-0 border-l border-secondary xl:flex xl:flex-col">
          <DetailsPanel conversation={active} />
        </div>
      )}
    </Card>
  );
}
