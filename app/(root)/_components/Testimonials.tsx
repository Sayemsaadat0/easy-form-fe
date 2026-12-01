import { StarIcon } from 'lucide-react';
import Container from '@/components/shared_compoents/Container';
import { cn } from '@/lib/utils';
import DragScroll from './DragScroll';
import SectionHeading from './SectionHeading';

const QUOTES = [
  {
    quote: 'Our onboarding form is easy to update, and nobody needs to ask engineering for help.',
    name: 'Ava Reed',
    role: 'Operations lead, Northwind',
    highlight: false,
  },
  {
    quote:
      'The drop-off chart showed us which signup fields to simplify, so we could shorten the form with confidence.',
    name: 'Olivia Zorrel',
    role: 'Co-founder, The Fox Tan',
    highlight: true,
  },
  {
    quote:
      'Conditional logic is the feature we use most. Applicants only see the questions that apply to them, so submissions are easier to read.',
    name: 'Grace Armstrong',
    role: 'Founder, Begin to Grow',
    highlight: false,
  },
] as const;

export default function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20 py-20 lg:py-28">
      <Container className="flex flex-col gap-12 lg:gap-16">
        <SectionHeading
          align="center"
          eyebrow="What teams say"
          title={['Helping teams like yours', 'collect better responses.']}
        />
        <DragScroll className="-mx-4 gap-5 px-4 pb-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:gap-6 lg:px-8">
          {QUOTES.map((item) => (
            <figure
              key={item.name}
              className={cn(
                'flex min-h-72 w-[85%] shrink-0 snap-center flex-col justify-between gap-8 rounded-2xl border p-6 sm:w-[34rem] sm:min-h-80 sm:p-10',
                item.highlight
                  ? 'border-transparent bg-primary-100 text-primary-900'
                  : 'opacity-60',
              )}
            >
              <div className="flex flex-col gap-4">
                <div className="flex gap-1" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <StarIcon key={index} className="size-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="text-base text-pretty sm:text-lg">{item.quote}</blockquote>
              </div>
              <figcaption className="flex items-center gap-3 text-sm">
                <span
                  aria-hidden="true"
                  className="size-11 rounded-full bg-linear-to-br from-primary-300 to-pistachio-300"
                />
                <span>
                  <span className="block font-medium">{item.name}</span>
                  <span className="block text-xs opacity-70">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </DragScroll>
      </Container>
    </section>
  );
}
