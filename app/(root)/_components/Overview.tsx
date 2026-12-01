import Container from '@/components/shared_compoents/Container';
import SectionHeading from './SectionHeading';

function BuilderVisual() {
  return (
    <div className="relative flex h-full min-h-64 flex-col justify-center gap-3 rounded-2xl bg-primary-100 p-6 dark:bg-primary-950">
      {['Full name', 'Work email'].map((label) => (
        <div key={label} className="rounded-xl bg-card p-3 shadow-sm">
          <p className="mb-2 font-mono text-[0.7rem] text-muted-foreground">{label}</p>
          <div className="h-3 rounded bg-muted" />
        </div>
      ))}
      <div className="rounded-xl border-2 border-dashed border-primary-400 p-3 text-center font-mono text-xs text-primary-700 dark:text-primary-300">
        Drop a field here
      </div>
      <p className="absolute top-4 right-4 rounded-lg bg-card px-3 py-2 font-mono text-xs shadow-md">
        + Drag field
      </p>
    </div>
  );
}

function LogicVisual() {
  return (
    <div className="relative flex h-full min-h-64 flex-col items-center justify-center gap-3 rounded-2xl bg-pistachio-100 p-6 text-pistachio-900 dark:bg-pistachio-900 dark:text-pistachio-100">
      <p className="rounded-xl bg-card px-4 py-3 font-mono text-xs text-card-foreground shadow-sm">
        Plan is “Team”
      </p>
      <span aria-hidden="true" className="h-6 w-px bg-current" />
      <p className="rounded-xl bg-brand-ink px-4 py-3 font-mono text-xs text-brand-ink-foreground">
        Show “Seats” field
      </p>
      <p className="absolute top-4 right-4 rounded-lg bg-card px-3 py-2 font-mono text-xs text-card-foreground shadow-md">
        Logic on
      </p>
    </div>
  );
}

function AnalyticsVisual() {
  const bars = [38, 52, 46, 70, 64, 88];
  return (
    <div className="relative flex h-full min-h-64 items-end gap-3 rounded-2xl bg-secondary p-6 pt-16">
      {bars.map((height, index) => (
        <span
          key={height}
          aria-hidden="true"
          style={{ height: `${height}%` }}
          className={`flex-1 rounded-t-lg ${index === bars.length - 1 ? 'bg-primary' : 'bg-primary-200 dark:bg-primary-900'}`}
        />
      ))}
      <p className="absolute top-4 right-4 rounded-lg bg-card px-3 py-2 font-mono text-xs shadow-md">
        Completion rate
      </p>
    </div>
  );
}

const BENEFITS = [
  {
    title: 'Build in minutes, not days',
    text: 'Drag fields onto the page, reorder them and preview on any screen. Publish with one link, no code and no developer.',
    visual: <BuilderVisual />,
  },
  {
    title: 'Ask only what matters',
    text: 'Show or skip questions based on earlier answers. Shorter paths and clear validation mean fewer people give up halfway.',
    visual: <LogicVisual />,
  },
  {
    title: 'See where people drop off',
    text: 'Track views, starts and completions for every form, then fix the field that loses the most responses.',
    visual: <AnalyticsVisual />,
  },
] as const;

/** Benefit cards stack on top of each other while scrolling. */
export default function Overview() {
  return (
    <section id="overview" className="scroll-mt-20 bg-secondary/50 py-20 lg:py-28">
      <Container className="flex flex-col gap-12 lg:gap-16">
        <SectionHeading
          align="center"
          eyebrow="Benefits"
          title={['Collect better data', 'with every form.']}
        />
        <div className="flex flex-col gap-10 lg:gap-14">
          {BENEFITS.map((benefit, index) => (
            <article
              key={benefit.title}
              style={{ '--i': index, zIndex: index + 1 } as React.CSSProperties}
              className="sticky top-[calc(6rem+var(--i)*1.25rem)] grid gap-6 rounded-[1.75rem] border bg-card p-5 shadow-[0_-12px_28px_rgba(0,0,0,0.06)] md:grid-cols-2 md:items-center md:gap-12 md:p-8 lg:min-h-[28rem] even:md:[&>div:last-child]:order-first"
            >
              <div className="flex flex-col gap-4 md:px-6">
                <h3 className="text-2xl leading-tight font-medium tracking-tight lg:text-3xl">
                  {benefit.title}
                </h3>
                <p className="max-w-[42ch] text-base text-muted-foreground">{benefit.text}</p>
              </div>
              <div className="h-full">{benefit.visual}</div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
