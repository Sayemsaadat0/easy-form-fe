import {
  CheckIcon,
  CodeXmlIcon,
  CopyIcon,
  LinkIcon,
  MailIcon,
  TrendingUpIcon,
  type LucideIcon,
} from 'lucide-react';
import Container from '@/components/shared_compoents/Container';
import { SECTION_TITLE } from '@/lib/title';
import { cn } from '@/lib/utils';

type Step = {
  title: string;
  text: string;
  /** Card surface + text colour, taken from the brand palette in design.md. */
  tone: string;
  visual: 'build' | 'share' | 'analyze';
};

const STEPS: readonly Step[] = [
  {
    title: 'Create your form',
    text: 'Start from a template or a blank page. Add fields, set what is required and preview it on phone and desktop.',
    tone: 'bg-primary-100 text-primary-900 dark:bg-primary-950 dark:text-primary-100',
    visual: 'build',
  },
  {
    title: 'Share it anywhere',
    text: 'Publish with a link, embed it on your site or send it by email. Every form works on any screen size.',
    tone: 'bg-brand-lime text-brand-lime-foreground',
    visual: 'share',
  },
  {
    title: 'Collect and improve',
    text: 'Responses land in your inbox and your tools. Use the drop-off chart to tighten the form over time.',
    tone: 'bg-brand-ink text-brand-ink-foreground',
    visual: 'analyze',
  },
];

const SHARE_OPTIONS: readonly { label: string; icon: LucideIcon }[] = [
  { label: 'Link', icon: LinkIcon },
  { label: 'Embed', icon: CodeXmlIcon },
  { label: 'Email', icon: MailIcon },
];

const FUNNEL = [
  { label: 'Started', value: '100%', width: 'w-full' },
  { label: 'Halfway', value: '92%', width: 'w-11/12' },
  { label: 'Submitted', value: '87%', width: 'w-5/6' },
] as const;

/** White UI panel that holds each step's illustration. */
function Panel({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn('grid gap-3 rounded-2xl bg-card p-4 text-card-foreground shadow-md', className)}
      {...props}
    />
  );
}

function BuildVisual() {
  return (
    <Panel>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">Contact form</p>
        <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[0.65rem] text-muted-foreground">
          Draft
        </span>
      </div>
      {[
        { label: 'Name', value: 'Jane Cooper', required: false },
        { label: 'Email', value: 'jane@acme.com', required: true },
      ].map((field) => (
        <div key={field.label} className="grid gap-1.5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium">{field.label}</p>
            {field.required && (
              <span className="font-mono text-[0.65rem] text-primary-600">Required</span>
            )}
          </div>
          <p className="rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground">
            {field.value}
          </p>
        </div>
      ))}
      <span className="mt-1 rounded-lg bg-brand-ink py-2 text-center text-xs font-medium text-brand-ink-foreground">
        Submit
      </span>
    </Panel>
  );
}

function ShareVisual() {
  return (
    <Panel>
      <p className="text-sm font-medium">Share your form</p>
      <div className="flex items-center gap-2 rounded-lg bg-muted p-1.5 pl-3">
        <LinkIcon className="size-3.5 shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1 truncate font-mono text-xs">easyform.app/f/contact</span>
        <span className="grid size-7 shrink-0 place-items-center rounded-md bg-brand-lime text-brand-lime-foreground">
          <CopyIcon className="size-3.5" />
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {SHARE_OPTIONS.map(({ label, icon: Icon }, i) => (
          <span
            key={label}
            className={cn(
              'flex flex-col items-center gap-1.5 rounded-lg py-2.5 text-xs font-medium',
              i === 0 ? 'bg-brand-ink text-brand-ink-foreground' : 'bg-muted',
            )}
          >
            <Icon className="size-4" />
            {label}
          </span>
        ))}
      </div>
      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <CheckIcon className="size-3.5 text-pistachio-700" />
        Published · works on every screen
      </p>
    </Panel>
  );
}

function AnalyzeVisual() {
  return (
    <Panel>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-muted-foreground">Completion rate</p>
          <p className="text-3xl leading-tight font-medium">87%</p>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-brand-lime px-2 py-1 text-xs font-medium text-brand-lime-foreground">
          <TrendingUpIcon className="size-3" />
          +12%
        </span>
      </div>
      <div className="grid gap-2.5">
        {FUNNEL.map((row, i) => (
          <div key={row.label} className="grid gap-1">
            <div className="flex justify-between font-mono text-[0.65rem] text-muted-foreground">
              <span>{row.label}</span>
              <span>{row.value}</span>
            </div>
            <div className="h-2 rounded-full bg-muted">
              <div
                className={cn(
                  'h-full rounded-full',
                  row.width,
                  i === FUNNEL.length - 1 ? 'bg-primary-600' : 'bg-primary-200',
                )}
              />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

const VISUALS = {
  build: BuildVisual,
  share: ShareVisual,
  analyze: AnalyzeVisual,
} as const;

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-background py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-10 lg:gap-14">
          <div className="flex flex-col items-start gap-6">
            <p className="flex items-center gap-2 font-mono text-xs tracking-wide text-muted-foreground uppercase">
              <span aria-hidden="true" className="size-1.5 bg-brand-ink" />
              How it works
            </p>
            <h2 className={cn(SECTION_TITLE, 'text-balance')}>
              <span className="block">3 steps to</span>
              <span className="block text-muted-foreground">your first live form.</span>
            </h2>
          </div>

          <ol className="grid gap-4 md:grid-cols-3 lg:gap-5">
            {STEPS.map((step, index) => {
              const Visual = VISUALS[step.visual];
              return (
                <li
                  key={step.title}
                  className={cn('flex flex-col gap-8 rounded-3xl p-5 sm:p-6 lg:p-7', step.tone)}
                >
                  <span aria-hidden="true" className="font-mono text-sm tracking-wide opacity-70">
                    {String(index + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')}
                  </span>

                  <div aria-hidden="true" className="flex md:flex-1 md:items-center">
                    <div className="w-full">
                      <Visual />
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <h3 className="text-xl font-medium tracking-tight lg:text-2xl">{step.title}</h3>
                    <p className="max-w-[38ch] text-base text-pretty opacity-75">{step.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
