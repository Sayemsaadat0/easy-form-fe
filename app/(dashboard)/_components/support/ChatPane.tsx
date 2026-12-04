import { ArrowLeftIcon, CheckIcon, SendHorizonalIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ChatMessage, Conversation } from '@/lib/dashboard/support';
import { cn } from '@/lib/utils';
import Avatar from './Avatar';

type ChatPaneProps = {
  conversation: Conversation;
  onSend: (text: string) => void;
  onToggleResolved: () => void;
  onBack: () => void;
};

function Message({ message, name }: { message: ChatMessage; name: string }) {
  const mine = message.author !== 'customer';
  const who = mine ? 'You' : name;

  return (
    <li className={cn('flex gap-3', mine && 'flex-row-reverse')}>
      {mine ? (
        <span
          aria-hidden="true"
          className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-ink text-brand-ink-foreground"
        >
          <span className="text-xs font-medium">Y</span>
        </span>
      ) : (
        <Avatar name={name} className="size-8" />
      )}
      <div
        className={cn(
          'flex max-w-[85%] min-w-0 flex-col sm:max-w-[75%] gap-1',
          mine && 'items-end',
        )}
      >
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{who}</span> {message.time}
        </p>
        <p
          className={cn(
            'rounded-[0.75rem] px-3.5 py-2.5 text-[13px] leading-relaxed',
            message.author === 'customer' && 'bg-secondary',
            message.author === 'agent' && 'bg-brand-lime text-brand-lime-foreground',
          )}
        >
          {message.text}
        </p>
      </div>
    </li>
  );
}

export default function ChatPane({
  conversation: c,
  onSend,
  onToggleResolved,
  onBack,
}: ChatPaneProps) {
  const [draft, setDraft] = useState('');
  const endRef = useRef<HTMLLIElement>(null);
  const resolved = c.status === 'resolved';

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [c.id, c.messages.length]);

  const submit = () => {
    const text = draft.trim();
    if (!text) return;
    onSend(text);
    setDraft('');
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-secondary px-4">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to conversations"
            className="grid size-8 place-items-center rounded-[0.5rem] outline-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-primary-600 lg:hidden"
          >
            <ArrowLeftIcon className="size-4" aria-hidden="true" />
          </button>
          <h2 className="truncate text-sm font-semibold">{c.name}</h2>
          <span className="hidden text-xs text-muted-foreground capitalize sm:inline">
            {c.status}
          </span>
        </div>
        <button
          type="button"
          onClick={onToggleResolved}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[0.5rem] bg-secondary px-3 text-[13px] font-medium whitespace-nowrap outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary-600"
        >
          <CheckIcon className="size-3.5" aria-hidden="true" />
          {resolved ? 'Reopen' : 'Mark resolved'}
        </button>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
        <ol className="grid gap-5" aria-label={`Conversation with ${c.name}`}>
          {c.messages.map((m) => (
            <Message key={m.id} message={m} name={c.name} />
          ))}
          <li ref={endRef} aria-hidden="true" />
        </ol>
      </div>

      <div className="shrink-0 p-4 pt-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className="flex items-end gap-2 rounded-[0.75rem] bg-secondary p-2 pl-4 focus-within:ring-2 focus-within:ring-primary-600"
        >
          <label htmlFor="support-reply" className="sr-only">
            Reply to {c.name}
          </label>
          <textarea
            id="support-reply"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            rows={1}
            placeholder={`Reply to ${c.name}...`}
            className="max-h-32 min-h-9 flex-1 resize-none self-center bg-transparent py-2 text-[13px] outline-none [field-sizing:content] placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            aria-label="Send reply"
            className="grid size-9 shrink-0 place-items-center rounded-[0.5rem] bg-brand-ink text-brand-ink-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2"
          >
            <SendHorizonalIcon className="size-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}
