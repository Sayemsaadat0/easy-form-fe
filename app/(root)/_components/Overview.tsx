import { MousePointer2Icon, PlusIcon, ZapIcon } from 'lucide-react';
import Container from '@/components/shared_compoents/Container';
import { SECTION_TITLE } from '@/lib/title';
import { cn } from '@/lib/utils';
import BenefitTabs, { type BenefitItem } from './BenefitTabs';

/** White UI panel that holds each benefit's illustration. */
function Panel({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'relative grid gap-3 rounded-2xl bg-card p-5 text-card-foreground shadow-md',
        className,
      )}
      {...props}
    />
  );
}

function BuilderVisual() {
  return (
    <Panel>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">Sign-up form</p>
        <span className="flex items-center gap-1 rounded-full bg-brand-ink px-2.5 py-1 text-[0.65rem] font-medium text-brand-ink-foreground">
          <MousePointer2Icon className="size-3" />
          Drag field
        </span>
      </div>
      {[
        ['Full name', 'Jane Cooper'],
        ['Work email', 'jane@acme.com'],
      ].map(([label, value]) => (
        <div key={label} className="grid gap-1.5">
          <p className="text-xs font-medium">{label}</p>
          <p className="rounded-lg bg-muted px-3 py-2.5 text-xs text-muted-foreground">{value}</p>
        </div>
      ))}
      <p className="flex items-center justify-center gap-1.5 rounded-lg bg-primary-100 py-3 text-xs font-medium text-primary-900">
        <PlusIcon className="size-3.5" />
        Drop a field here
      </p>
    </Panel>
  );
}

function LogicVisual() {
  return (
    <Panel className="justify-items-center gap-0 py-6">
      <span className="mb-4 flex w-full items-center justify-between">
        <span className="text-sm font-medium">Logic</span>
        <span className="flex items-center gap-1 rounded-full bg-brand-lime px-2.5 py-1 text-[0.65rem] font-medium text-brand-lime-foreground">
          <ZapIcon className="size-3" />
          On
        </span>
      </span>
      <p className="w-full rounded-xl bg-muted px-4 py-3 text-xs">
        <span className="mr-2 font-mono text-[0.65rem] text-muted-foreground">IF</span>
        Plan is <span className="font-medium">Team</span>
      </p>
      <span aria-hidden="true" className="h-5 w-px bg-muted-foreground/40" />
      <p className="w-full rounded-xl bg-brand-ink px-4 py-3 text-xs text-brand-ink-foreground">
        <span className="mr-2 font-mono text-[0.65rem] opacity-60">THEN</span>
        Show <span className="font-medium">Seats</span> field
      </p>
      <span aria-hidden="true" className="h-5 w-px bg-muted-foreground/40" />
      <p className="w-full rounded-xl bg-muted px-4 py-3 text-xs text-muted-foreground">
        Otherwise skip to <span className="font-medium text-card-foreground">Submit</span>
      </p>
    </Panel>
  );
}

const BARS = [38, 52, 46, 70, 64, 88] as const;

function AnalyticsVisual() {
  return (
    <Panel>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Completion rate</p>
          <p className="text-3xl leading-tight font-medium">87%</p>
        </div>
        <p className="font-mono text-[0.65rem] text-muted-foreground">Last 6 weeks</p>
      </div>
      <div className="flex h-28 items-end gap-2.5">
        {BARS.map((height, index) => (
          <span
            key={index}
            style={{ height: `${height}%` }}
            className={cn(
              'flex-1 rounded-md',
              index === BARS.length - 1 ? 'bg-primary-600' : 'bg-primary-200',
            )}
          />
        ))}
      </div>
    </Panel>
  );
}

const BENEFITS: readonly BenefitItem[] = [
  {
    title: 'Build in minutes, not days',
    text: 'Drag fields onto the page, reorder them and preview on any screen. Publish with one link, no code and no developer.',
    points: ['Drag-and-drop builder', 'Live phone and desktop preview', 'One-link publishing'],
    backdrop: 'bg-primary-100 dark:bg-primary-950',
    visual: <BuilderVisual />,
  },
  {
    title: 'Ask only what matters',
    text: 'Show or skip questions based on earlier answers. Shorter paths and clear validation mean fewer people give up halfway.',
    points: ['Conditional logic', 'Clear validation', 'Shorter paths'],
    backdrop: 'bg-pistachio-100 dark:bg-pistachio-900',
    visual: <LogicVisual />,
  },
  {
    title: 'See where people drop off',
    text: 'Track views, starts and completions for every form, then fix the field that loses the most responses.',
    points: ['Views, starts and completions', 'Field-level drop-off', 'Weekly trends'],
    backdrop: 'bg-brand-ink',
    visual: <AnalyticsVisual />,
  },
];

export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20 bg-secondary py-20 lg:py-28">
      <Container className="flex flex-col gap-10 lg:gap-14">
        <div className="flex flex-col items-start gap-6">
          <p className="flex items-center gap-2 font-mono text-xs tracking-wide text-muted-foreground uppercase">
            <span aria-hidden="true" className="size-1.5 bg-brand-ink" />
            Benefits
          </p>
          <h2 className={cn(SECTION_TITLE, 'text-balance')}>
            <span className="block">Collect better data</span>
            <span className="block text-muted-foreground">with every form.</span>
          </h2>
        </div>

        <BenefitTabs items={BENEFITS} />
      </Container>
    </section>
  );
}
