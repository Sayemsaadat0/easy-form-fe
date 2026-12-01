import Container from '@/components/shared_compoents/Container';
import { cn } from '@/lib/utils';
import DragScroll from './DragScroll';
import SectionHeading from './SectionHeading';

const TEMPLATES = [
  {
    name: 'Contact form',
    fields: ['Name', 'Email', 'Message'],
    tone: 'bg-primary-100 dark:bg-primary-950',
  },
  {
    name: 'Customer survey',
    fields: ['Rating', 'What went well?', 'What could improve?'],
    tone: 'bg-pistachio-100 dark:bg-pistachio-900',
  },
  {
    name: 'Event registration',
    fields: ['Full name', 'Ticket type', 'Dietary needs'],
    tone: 'bg-secondary',
  },
  {
    name: 'Job application',
    fields: ['Full name', 'Resume upload', 'Portfolio link'],
    tone: 'bg-primary-100 dark:bg-primary-950',
  },
] as const;

export default function Templates() {
  return (
    <section id="templates" className="scroll-mt-20 bg-secondary/50 py-20 lg:py-28">
      <Container className="flex flex-col gap-12 lg:gap-16">
        <SectionHeading
          align="center"
          eyebrow="Templates"
          title={['Start from a template', 'built for real use cases']}
          description="Pick a ready-made form, change what you need and publish it the same day."
        />
        <DragScroll className="-mx-4 gap-5 px-4 pb-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:gap-6 lg:px-8">
          {TEMPLATES.map((template) => (
            <article
              key={template.name}
              className="flex h-[24rem] w-72 shrink-0 snap-start flex-col gap-4 rounded-2xl border bg-card p-4 lg:h-[27.5rem] lg:w-80"
            >
              <div
                className={cn(
                  'flex flex-1 flex-col justify-center gap-3 rounded-xl p-4',
                  template.tone,
                )}
              >
                {template.fields.map((field) => (
                  <div key={field} className="rounded-lg bg-card p-3 shadow-sm">
                    <p className="mb-2 font-mono text-[0.7rem] text-muted-foreground">{field}</p>
                    <div className="h-2.5 rounded bg-muted" />
                  </div>
                ))}
              </div>
              <h3 className="px-1 text-lg font-medium">{template.name}</h3>
            </article>
          ))}
        </DragScroll>
      </Container>
    </section>
  );
}
