import { ChevronDownIcon, MailIcon, MapPinIcon, PhoneIcon, SparklesIcon } from 'lucide-react';
import { useId, useState } from 'react';
import type { Conversation } from '@/lib/dashboard/support';
import { cn } from '@/lib/utils';
import Avatar from './Avatar';

function Section({
  title,
  defaultOpen = true,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <section className="border-t border-secondary">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="flex h-12 w-full items-center justify-between px-5 text-[13px] font-semibold outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-inset"
        >
          {title}
          <ChevronDownIcon
            className={cn('size-4 transition-transform', open && 'rotate-180')}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div id={id} hidden={!open} className="px-5 pb-4">
        {children}
      </div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1.5 text-[13px]">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{children}</dd>
    </div>
  );
}

export default function DetailsPanel({ conversation: c }: { conversation: Conversation }) {
  const contact = [
    { icon: MailIcon, value: c.email },
    { icon: PhoneIcon, value: c.phone },
    { icon: MapPinIcon, value: c.location },
    { icon: SparklesIcon, value: `${c.plan} plan` },
  ];

  return (
    <aside aria-label="Customer details" className="h-full min-h-0 overflow-y-auto">
      <div className="grid gap-4 px-5 py-4">
        <div className="flex items-center gap-3">
          <Avatar name={c.name} className="size-10" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{c.name}</p>
            <p className="truncate text-xs text-muted-foreground">{c.source}</p>
          </div>
        </div>
        <ul className="grid gap-2.5">
          {contact.map(({ icon: Icon, value }) => (
            <li key={value} className="flex items-center gap-3 text-[13px]">
              <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <span className="truncate">{value}</span>
            </li>
          ))}
        </ul>
      </div>

      <Section title="Visited pages">
        <ol className="grid gap-3">
          {c.visited.map((p, i) => (
            <li key={p.label} className="flex gap-3 text-[13px]">
              <span
                aria-hidden="true"
                className={cn(
                  'mt-1.5 size-1.5 shrink-0 rounded-full',
                  i === 0 ? 'bg-brand-lime ring-1 ring-brand-ink/30' : 'bg-muted-foreground/40',
                )}
              />
              <span>
                <span className="block font-medium">{p.label}</span>
                <span className="text-xs text-muted-foreground">{p.duration}</span>
              </span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Chat info">
        <dl>
          <Row label="Form">{c.form}</Row>
          <Row label="Chat ID">{c.chatId}</Row>
          <Row label="Chat duration">{c.duration}</Row>
          <Row label="Started on">{c.startedOn}</Row>
        </dl>
      </Section>

      <Section title="Chat tags" defaultOpen={false}>
        <ul className="flex flex-wrap gap-2">
          {[c.plan, c.form].map((t) => (
            <li key={t} className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium">
              {t}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Customer info" defaultOpen={false}>
        <dl>
          <Row label="Plan">{c.plan}</Row>
          <Row label="Email">{c.email}</Row>
          <Row label="Location">{c.location}</Row>
        </dl>
      </Section>
    </aside>
  );
}
