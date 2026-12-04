import { QuoteIcon, StarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import ScrollRow from './ScrollRow';
import SectionHeading from './SectionHeading';

type Quote = { quote: string; name: string; role: string };

const ROW_ONE: readonly Quote[] = [
  {
    quote: 'Our onboarding form is easy to update, and nobody needs to ask engineering for help.',
    name: 'Ava Reed',
    role: 'Operations lead · Northwind',
  },
  {
    quote:
      'The drop-off chart showed us which signup fields to simplify, so we shortened the form with confidence.',
    name: 'Olivia Zorrel',
    role: 'Co-founder · The Fox Tan',
  },
  {
    quote:
      'Conditional logic is the feature we use most. Applicants only see the questions that apply to them.',
    name: 'Grace Armstrong',
    role: 'Founder · Begin to Grow',
  },
  {
    quote: 'We replaced three tools with one link. Setup took an afternoon, not a sprint.',
    name: 'Daniel Okafor',
    role: 'Product manager · Brightpath',
  },
  {
    quote: 'Responses land in Slack the moment they arrive, so our team replies the same day.',
    name: 'Mei Tanaka',
    role: 'Support lead · Cloudline',
  },
];

const ROW_TWO: readonly Quote[] = [
  {
    quote: 'Our event sign-ups doubled once we cut the form down to four clear questions.',
    name: 'Lucas Berg',
    role: 'Founder · Parallel Goods',
  },
  {
    quote: 'The multi-step layout made our long application feel short. Completions went up.',
    name: 'Sofia Marquez',
    role: 'Head of talent · Orbit',
  },
  {
    quote: 'I can finally see where people quit, then fix that exact field. No more guessing.',
    name: 'Noah Fischer',
    role: 'Growth lead · Tidewater',
  },
  {
    quote: 'Clean, fast and simple to brand. Clients think we built the forms in-house.',
    name: 'Amara Osei',
    role: 'Studio owner · Fable',
  },
  {
    quote: 'We publish a new survey every week and the whole team can do it without training.',
    name: 'Omar Haddad',
    role: 'Research lead · Quarry',
  },
];

const AVATAR_TONES = [
  'from-primary-300 to-primary-500',
  'from-pistachio-300 to-pistachio-500',
  'from-gray-300 to-gray-500',
] as const;

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('');
}

function QuoteCard({ item, tone }: { item: Quote; tone: string }) {
  return (
    <figure className="flex min-h-56 w-[19rem] shrink-0 flex-col justify-between gap-8 rounded-3xl bg-secondary p-6 sm:w-[24rem] sm:p-7">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <QuoteIcon className="size-5 fill-primary-600 text-primary-600" aria-hidden="true" />
          <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, index) => (
              <StarIcon key={index} className="size-3.5 fill-current" aria-hidden="true" />
            ))}
          </div>
        </div>
        <blockquote className="text-base text-pretty">{item.quote}</blockquote>
      </div>
      <figcaption className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={cn(
            'grid size-10 place-items-center rounded-full bg-linear-to-br text-xs font-medium text-brand-ink',
            tone,
          )}
        >
          {initials(item.name)}
        </span>
        <span className="grid text-sm">
          <span className="font-medium">{item.name}</span>
          <span className="text-xs text-muted-foreground">{item.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function QuoteRow({
  items,
  reverse,
  duration,
}: {
  items: readonly Quote[];
  reverse?: boolean;
  duration: number;
}) {
  return (
    <ScrollRow reverse={reverse} duration={duration}>
      {items.map((item, index) => (
        <li key={item.name}>
          <QuoteCard item={item} tone={AVATAR_TONES[index % AVATAR_TONES.length]} />
        </li>
      ))}
    </ScrollRow>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-20 overflow-hidden bg-background py-20 lg:py-28"
    >
      <div className="flex flex-col gap-12 lg:gap-16">
        <SectionHeading
          align="center"
          eyebrow="What teams say"
          title={['Helping teams like yours', 'collect better responses.']}
          className="px-4"
        />
        <div className="flex flex-col gap-4 lg:gap-5">
          <QuoteRow items={ROW_ONE} duration={70} />
          <QuoteRow items={ROW_TWO} duration={80} reverse />
        </div>
      </div>
    </section>
  );
}
