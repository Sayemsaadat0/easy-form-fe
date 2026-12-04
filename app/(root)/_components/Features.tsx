import {
  AtSignIcon,
  BellIcon,
  CalendarDaysIcon,
  CheckIcon,
  GitBranchIcon,
  HashIcon,
  InboxIcon,
  LayoutTemplateIcon,
  ListChecksIcon,
  PlugZapIcon,
  TypeIcon,
  UploadIcon,
  type LucideIcon,
} from 'lucide-react';
import Container from '@/components/shared_compoents/Container';
import { SECTION_TITLE } from '@/lib/title';
import { cn } from '@/lib/utils';

/** White UI panel that holds each feature's illustration. */
function Panel({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'grid gap-2.5 rounded-2xl bg-card p-4 text-card-foreground shadow-md',
        className,
      )}
      {...props}
    />
  );
}

const FIELD_TYPES: readonly { label: string; icon: LucideIcon }[] = [
  { label: 'Short text', icon: TypeIcon },
  { label: 'Email', icon: AtSignIcon },
  { label: 'Number', icon: HashIcon },
  { label: 'Date', icon: CalendarDaysIcon },
  { label: 'File upload', icon: UploadIcon },
  { label: 'Checkboxes', icon: ListChecksIcon },
];

function BuilderVisual() {
  return (
    <Panel>
      <p className="text-xs font-medium text-muted-foreground">Add a field</p>
      <div className="grid grid-cols-2 gap-2">
        {FIELD_TYPES.map(({ label, icon: Icon }, i) => (
          <span
            key={label}
            className={cn(
              'flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium',
              i === 1 ? 'bg-brand-ink text-brand-ink-foreground' : 'bg-muted',
            )}
          >
            <Icon className="size-3.5 shrink-0" />
            {label}
          </span>
        ))}
      </div>
    </Panel>
  );
}

function LogicVisual() {
  return (
    <Panel>
      <p className="flex items-center gap-2 text-xs">
        <span className="rounded-md bg-primary-100 px-1.5 py-0.5 font-mono text-[0.65rem] text-primary-900">
          IF
        </span>
        Plan is <span className="font-medium">Business</span>
      </p>
      <p className="flex items-center gap-2 text-xs">
        <span className="rounded-md bg-brand-lime px-1.5 py-0.5 font-mono text-[0.65rem] text-brand-lime-foreground">
          THEN
        </span>
        Show <span className="font-medium">Company name</span>
      </p>
      <p className="flex items-center gap-2 text-xs text-muted-foreground">
        <BellIcon className="size-3.5" />
        Alert #sales on submit
      </p>
    </Panel>
  );
}

const RESPONSES = [
  { name: 'Jane Cooper', meta: 'jane@acme.com', time: '2m', fresh: true },
  { name: 'Marcus Lee', meta: 'marcus@northwind.io', time: '1h', fresh: false },
  { name: 'Aisha Khan', meta: 'aisha@studio.co', time: '3h', fresh: false },
] as const;

function ResponsesVisual() {
  return (
    <Panel className="gap-1 p-2">
      {RESPONSES.map((row) => (
        <div key={row.name} className="flex items-center gap-3 rounded-lg px-2 py-2">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-muted text-xs font-medium">
            {row.name[0]}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium">{row.name}</p>
            <p className="truncate font-mono text-[0.65rem] text-muted-foreground">{row.meta}</p>
          </div>
          {row.fresh ? (
            <span className="rounded-full bg-brand-lime px-2 py-0.5 text-[0.65rem] font-medium text-brand-lime-foreground">
              New
            </span>
          ) : (
            <span className="font-mono text-[0.65rem] text-muted-foreground">{row.time}</span>
          )}
        </div>
      ))}
    </Panel>
  );
}

const INTEGRATIONS = ['Google Sheets', 'Slack', 'Zapier', 'Webhooks', 'Email'] as const;

function IntegrationsVisual() {
  return (
    <Panel>
      <p className="text-xs font-medium text-muted-foreground">Send submissions to</p>
      <div className="flex flex-wrap gap-2">
        {INTEGRATIONS.map((name, i) => (
          <span
            key={name}
            className={cn(
              'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium',
              i < 3 ? 'bg-brand-ink text-brand-ink-foreground' : 'bg-muted',
            )}
          >
            {i < 3 && <CheckIcon className="size-3" />}
            {name}
          </span>
        ))}
      </div>
    </Panel>
  );
}

type Feature = {
  icon: LucideIcon;
  /** Icon tile colours. */
  iconClass: string;
  title: string;
  text: string;
  items: readonly string[];
  visual: React.ReactNode;
  /** Card surface and grid span. */
  className: string;
  wide?: boolean;
};

const FEATURES: readonly Feature[] = [
  {
    icon: LayoutTemplateIcon,
    iconClass: 'bg-primary-100 text-primary-900',
    title: 'Visual form builder',
    text: 'Compose forms from 20+ field types, group them into steps and match your brand with themes.',
    items: ['Drag-and-drop reordering', 'Multi-step forms', 'Themes and branding'],
    visual: <BuilderVisual />,
    className: 'bg-secondary text-foreground lg:col-span-2',
    wide: true,
  },
  {
    icon: GitBranchIcon,
    iconClass: 'bg-brand-lime text-brand-lime-foreground',
    title: 'Conditional logic',
    text: 'Show the right questions at the right time and alert your team instantly.',
    items: ['Show or hide fields', 'Email and webhook alerts'],
    visual: <LogicVisual />,
    className: 'bg-secondary text-foreground',
  },
  {
    icon: InboxIcon,
    iconClass: 'bg-primary-100 text-primary-900',
    title: 'Responses and insights',
    text: 'Review every submission in one inbox and learn which questions slow people down.',
    items: ['Searchable inbox', 'Views, starts and completions', 'CSV export'],
    visual: <ResponsesVisual />,
    className: 'bg-secondary text-foreground',
  },
  {
    icon: PlugZapIcon,
    iconClass: 'bg-brand-ink text-brand-ink-foreground',
    title: 'Works with your tools',
    text: 'Send every submission where your team already works, with no copy and paste.',
    items: ['Sheets, Slack and Zapier', 'Webhooks for anything else'],
    visual: <IntegrationsVisual />,
    className: 'bg-brand-lime text-brand-lime-foreground lg:col-span-2',
    wide: true,
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-20 bg-brand-ink py-20 text-brand-ink-foreground lg:py-28"
    >
      <Container className="flex flex-col gap-10 lg:gap-14">
        <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col items-start gap-6">
            <p className="flex items-center gap-2 font-mono text-xs tracking-wide text-brand-ink-foreground/60 uppercase">
              <span aria-hidden="true" className="size-1.5 bg-brand-lime" />
              What&apos;s included
            </p>
            <h2 className={cn(SECTION_TITLE, 'text-balance')}>
              <span className="block">Everything you need</span>
              <span className="block text-brand-ink-foreground/60">to run your forms.</span>
            </h2>
          </div>
          <p className="max-w-[40ch] text-base text-pretty text-brand-ink-foreground/70 lg:text-lg">
            Design, publish and improve your forms in one place, without switching tabs.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
          {FEATURES.map(
            ({ icon: Icon, iconClass, title, text, items, visual, className, wide }) => (
              <article
                key={title}
                className={cn(
                  'flex flex-col gap-8 rounded-3xl p-6 sm:p-7 lg:p-8',
                  wide && 'lg:flex-row lg:items-center lg:gap-10',
                  className,
                )}
              >
                <div className={cn('flex flex-col gap-5', wide && 'lg:flex-1')}>
                  <span className={cn('grid size-11 place-items-center rounded-xl', iconClass)}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="grid gap-2">
                    <h3 className="text-xl font-medium tracking-tight lg:text-2xl">{title}</h3>
                    <p className="max-w-[40ch] text-base text-pretty opacity-75">{text}</p>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-card/70 px-3 py-1.5 text-xs font-medium text-card-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div aria-hidden="true" className={cn('mt-auto', wide && 'lg:mt-0 lg:flex-1')}>
                  {visual}
                </div>
              </article>
            ),
          )}
        </div>
      </Container>
    </section>
  );
}
