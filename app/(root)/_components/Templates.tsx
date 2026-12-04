import {
  ArrowUpRightIcon,
  BriefcaseIcon,
  CalendarCheckIcon,
  CalendarDaysIcon,
  ChevronDownIcon,
  ClipboardListIcon,
  MailIcon,
  MessageSquareTextIcon,
  StarIcon,
  TicketIcon,
  UploadIcon,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import Container from '@/components/shared_compoents/Container';
import CtaButton from '@/components/shared_compoents/CtaButton';
import { ROUTES } from '@/lib/site';
import { SECTION_TITLE } from '@/lib/title';
import { cn } from '@/lib/utils';

type FieldKind = 'input' | 'textarea' | 'select' | 'rating' | 'upload' | 'date';

type Field = { label: string; kind: FieldKind };

type Template = {
  name: string;
  description: string;
  icon: LucideIcon;
  fields: readonly Field[];
  submit: string;
};

const TEMPLATES: readonly Template[] = [
  {
    name: 'Contact form',
    description: 'Let visitors reach you with a short, friendly message form.',
    icon: MessageSquareTextIcon,
    fields: [
      { label: 'Name', kind: 'input' },
      { label: 'Email', kind: 'input' },
      { label: 'Message', kind: 'textarea' },
    ],
    submit: 'Send message',
  },
  {
    name: 'Customer survey',
    description: 'Ask what went well and what to fix, in under a minute.',
    icon: ClipboardListIcon,
    fields: [
      { label: 'Rating', kind: 'rating' },
      { label: 'What went well?', kind: 'textarea' },
      { label: 'What could improve?', kind: 'input' },
    ],
    submit: 'Submit feedback',
  },
  {
    name: 'Event registration',
    description: 'Collect names, ticket types and dietary needs in one step.',
    icon: TicketIcon,
    fields: [
      { label: 'Full name', kind: 'input' },
      { label: 'Ticket type', kind: 'select' },
      { label: 'Dietary needs', kind: 'input' },
    ],
    submit: 'Register',
  },
  {
    name: 'Job application',
    description: 'Gather resumes and portfolio links without the email chase.',
    icon: BriefcaseIcon,
    fields: [
      { label: 'Full name', kind: 'input' },
      { label: 'Resume', kind: 'upload' },
      { label: 'Portfolio link', kind: 'input' },
    ],
    submit: 'Apply now',
  },
  {
    name: 'Newsletter signup',
    description: 'A short form that keeps sign-ups fast and friction-free.',
    icon: MailIcon,
    fields: [
      { label: 'Email', kind: 'input' },
      { label: 'Interests', kind: 'select' },
    ],
    submit: 'Subscribe',
  },
  {
    name: 'Booking request',
    description: 'Let people pick a date and share the details you need.',
    icon: CalendarCheckIcon,
    fields: [
      { label: 'Date', kind: 'date' },
      { label: 'Service', kind: 'select' },
      { label: 'Notes', kind: 'textarea' },
    ],
    submit: 'Request booking',
  },
];

/** Skeleton control that hints at the field type without any real input. */
function FieldControl({ kind }: { kind: FieldKind }) {
  const base = 'flex items-center rounded-md bg-muted px-2.5';
  switch (kind) {
    case 'textarea':
      return <span className={cn(base, 'h-14 items-start py-2')} />;
    case 'select':
      return (
        <span className={cn(base, 'h-8 justify-end')}>
          <ChevronDownIcon className="size-3.5 text-muted-foreground" />
        </span>
      );
    case 'date':
      return (
        <span className={cn(base, 'h-8 justify-end')}>
          <CalendarDaysIcon className="size-3.5 text-muted-foreground" />
        </span>
      );
    case 'upload':
      return (
        <span
          className={cn(base, 'h-12 justify-center gap-1.5 text-[0.65rem] text-muted-foreground')}
        >
          <UploadIcon className="size-3.5" />
          Upload file
        </span>
      );
    case 'rating':
      return (
        <span className="flex gap-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <StarIcon
              key={index}
              className={cn('size-5', index < 4 ? 'fill-brand-ink text-brand-ink' : 'text-muted')}
            />
          ))}
        </span>
      );
    default:
      return <span className={cn(base, 'h-8')} />;
  }
}

function FormPreview({ template }: { template: Template }) {
  return (
    <div
      aria-hidden="true"
      className="grid gap-3 rounded-2xl bg-card p-4 shadow-md transition-transform duration-300 group-hover:-translate-y-1.5 motion-reduce:transition-none"
    >
      {template.fields.map((field) => (
        <div key={field.label} className="grid gap-1.5">
          <p className="text-[0.7rem] font-medium">{field.label}</p>
          <FieldControl kind={field.kind} />
        </div>
      ))}
      <span className="mt-1 rounded-md bg-brand-ink py-2 text-center text-[0.7rem] font-medium text-brand-ink-foreground">
        {template.submit}
      </span>
    </div>
  );
}

export default function Templates() {
  return (
    <section id="templates" className="scroll-mt-20 bg-secondary py-20 lg:py-28">
      <Container className="flex flex-col gap-10 lg:gap-14">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex flex-col items-start gap-6">
            <p className="flex items-center gap-2 font-mono text-xs tracking-wide text-muted-foreground uppercase">
              <span aria-hidden="true" className="size-1.5 bg-brand-ink" />
              Templates
            </p>
            <h2 className={cn(SECTION_TITLE, 'text-balance')}>
              <span className="block">Start from a template.</span>
              <span className="block text-muted-foreground">Built for real use cases.</span>
            </h2>
            <p className="max-w-[44ch] text-base text-pretty text-muted-foreground lg:text-lg">
              Pick a ready-made form, change what you need and publish it the same day.
            </p>
          </div>
          <CtaButton href={ROUTES.login} variant="ink" className="self-start lg:self-auto">
            Use a template
          </CtaButton>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {TEMPLATES.map((template) => (
            <li key={template.name}>
              <Link
                href={ROUTES.login}
                className="group flex h-full flex-col gap-6 rounded-3xl bg-card p-3 shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 motion-reduce:transition-none"
              >
                <div className="grid h-88 place-items-center rounded-2xl bg-secondary p-6">
                  <div className="w-full max-w-60">
                    <FormPreview template={template} />
                  </div>
                </div>

                <div className="flex items-start justify-between gap-4 px-3 pb-3">
                  <div className="grid gap-1.5">
                    <h3 className="flex items-center gap-2 text-lg font-medium">
                      <template.icon className="size-4 text-muted-foreground" aria-hidden="true" />
                      {template.name}
                    </h3>
                    <p className="text-sm text-pretty text-muted-foreground">
                      {template.description}
                    </p>
                  </div>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-muted transition-colors group-hover:bg-brand-lime group-hover:text-brand-lime-foreground motion-reduce:transition-none">
                    <ArrowUpRightIcon className="size-4" aria-hidden="true" />
                    <span className="sr-only">Use the {template.name} template</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
