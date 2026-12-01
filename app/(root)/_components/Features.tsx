import { ArrowRightIcon, GitBranchIcon, InboxIcon, LayoutTemplateIcon } from 'lucide-react';
import Container from '@/components/shared_compoents/Container';
import { cn } from '@/lib/utils';
import SectionHeading from './SectionHeading';

const FEATURES = [
  {
    icon: LayoutTemplateIcon,
    iconClass: 'bg-primary-100 text-primary-900',
    title: 'Visual form builder',
    text: 'Compose forms from 20+ field types, group them into steps and match your brand with themes.',
    items: [
      '20+ field types',
      'Drag-and-drop reordering',
      'Multi-step forms',
      'Themes and branding',
    ],
  },
  {
    icon: GitBranchIcon,
    iconClass: 'bg-brand-lime text-brand-lime-foreground',
    title: 'Logic and automation',
    text: 'Show the right questions at the right time and send every submission where your team works.',
    items: ['Conditional logic', 'Email and webhook alerts', 'Sheets, Slack and Zapier'],
  },
  {
    icon: InboxIcon,
    iconClass: 'bg-brand-lime text-brand-lime-foreground',
    title: 'Responses and insights',
    text: 'Review every submission in one inbox and learn which questions slow people down.',
    items: ['Searchable response inbox', 'Views, starts and completions', 'CSV export'],
  },
] as const;

/** Heading stays pinned on the left while the cards stack on the right. */
export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 py-20 lg:py-28">
      <Container className="grid items-start gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <SectionHeading
          eyebrow="What's included"
          title={['Everything you need', 'to run your forms']}
          className="max-lg:items-center max-lg:text-center lg:sticky lg:top-28"
          titleClassName="lg:text-4xl xl:text-5xl"
        />

        <div className="flex flex-col gap-8 pb-6">
          <div className="flex items-center gap-5">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-brand-lime text-brand-lime-foreground lg:size-[4.5rem]">
              <ArrowRightIcon className="size-6" />
            </span>
            <p className="max-w-[38ch] text-base text-muted-foreground lg:text-lg">
              Design, publish and improve your forms in one place, without switching tabs.
            </p>
          </div>

          {FEATURES.map(({ icon: Icon, iconClass, title, text, items }, index) => (
            <article
              key={title}
              style={{ '--i': index, zIndex: index + 1 } as React.CSSProperties}
              className="sticky top-[calc(6rem+var(--i)*1.1rem)] flex flex-col gap-5 rounded-[1.75rem] border bg-secondary p-6 shadow-[0_-10px_24px_rgba(0,0,0,0.06)] lg:min-h-[27.5rem] lg:p-8"
            >
              <span
                className={cn('grid size-12 place-items-center rounded-xl lg:size-14', iconClass)}
              >
                <Icon className="size-6" />
              </span>
              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-medium tracking-tight lg:text-2xl">{title}</h3>
                <p className="text-base text-muted-foreground">{text}</p>
              </div>
              <ul className="grid gap-2.5">
                {items.map((item) => (
                  <li key={item} className="rounded-lg border bg-card px-4 py-2.5 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
