import Container from '@/components/shared_compoents/Container';
import SectionHeading from './SectionHeading';

const STEPS = [
  {
    title: 'Create your form',
    text: 'Start from a template or a blank page. Add fields, set what is required and preview it on phone and desktop.',
  },
  {
    title: 'Share it anywhere',
    text: 'Publish with a link, embed it on your site or send it by email. Every form works on any screen size.',
  },
  {
    title: 'Collect and improve',
    text: 'Responses land in your inbox and your tools. Use the drop-off chart to tighten the form over time.',
  },
] as const;

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 py-20 lg:py-28">
      <Container className="flex flex-col gap-12 lg:gap-16">
        <SectionHeading
          align="center"
          eyebrow="How it works"
          title={['3 steps to', 'your first live form']}
        />
        <ol className="grid gap-8 md:grid-cols-3 lg:gap-12">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-3 border-t pt-7">
              <span className="mb-2 grid size-9 place-items-center rounded-md bg-primary-100 font-mono text-sm text-primary-900 dark:bg-primary-950 dark:text-primary-200">
                {index + 1}
              </span>
              <h3 className="text-xl font-medium tracking-tight lg:text-2xl">{step.title}</h3>
              <p className="text-base text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
