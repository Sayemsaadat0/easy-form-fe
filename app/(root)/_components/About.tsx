import { LayersIcon, ShieldCheckIcon, UsersIcon, ZapIcon } from 'lucide-react';
import Container from '@/components/shared_compoents/Container';
import { cn } from '@/lib/utils';
import SectionHeading from './SectionHeading';

const FEATURES = [
  {
    icon: LayersIcon,
    tag: 'Module',
    title: 'Lorem ipsum dolor',
    text: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.',
    className: 'bg-linear-to-br from-primary-500 to-primary-800 text-white',
    muted: 'text-white/75',
  },
  {
    icon: ShieldCheckIcon,
    tag: 'Module',
    title: 'Consectetur elit',
    text: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.',
    className: 'bg-secondary text-foreground',
    muted: 'text-muted-foreground',
  },
  {
    icon: ZapIcon,
    tag: 'Module',
    title: 'Tempor incididunt',
    text: 'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit.',
    className: 'bg-brand-lime text-brand-lime-foreground',
    muted: 'text-brand-lime-foreground/75',
  },
  {
    icon: UsersIcon,
    tag: 'Module',
    title: 'Magna aliqua',
    text: 'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil.',
    className: 'bg-brand-ink text-brand-ink-foreground',
    muted: 'text-white/70',
  },
] as const;

const STATS = [
  { value: '40+', label: 'Lorem ipsum' },
  { value: '24 h', label: 'Dolor sit amet' },
  { value: '99.9%', label: 'Consectetur' },
] as const;

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 lg:py-28">
      <Container className="flex flex-col gap-12 lg:gap-16">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="About us"
            title="Lorem ipsum dolor sit amet, consectetur adipiscing"
            description="Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
          />
          <dl className="grid grid-cols-3 gap-6 lg:gap-10">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <dt className="order-2 text-sm text-muted-foreground">{stat.label}</dt>
                <dd className="text-3xl font-medium tracking-tight md:text-4xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, tag, title, text, className, muted }) => (
            <article
              key={title}
              className={cn(
                'flex min-h-72 flex-col justify-between gap-10 rounded-[1.75rem] p-6',
                className,
              )}
            >
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-full bg-white/20">
                  <Icon className="size-5" />
                </span>
                <span className={cn('font-mono text-xs uppercase', muted)}>{tag}</span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-medium tracking-tight">{title}</h3>
                <p className={cn('text-sm', muted)}>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
