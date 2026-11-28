import Container from '@/components/shared_compoents/Container';
import CtaButton from '@/components/shared_compoents/CtaButton';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import SectionHeading from './SectionHeading';

const FAQS = [
  {
    question: 'Lorem ipsum dolor sit amet consectetur?',
    answer:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    question: 'Ut enim ad minim veniam quis nostrud?',
    answer:
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  },
  {
    question: 'Duis aute irure dolor in reprehenderit?',
    answer:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  },
  {
    question: 'Excepteur sint occaecat cupidatat non proident?',
    answer:
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  },
  {
    question: 'Sed ut perspiciatis unde omnis iste natus?',
    answer:
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.',
  },
] as const;

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="flex flex-col items-start gap-8">
          <SectionHeading
            eyebrow="FAQ"
            title="Lorem ipsum dolor sit amet"
            description="Neque porro quisquam est qui dolorem ipsum quia dolor sit amet."
          />
          <CtaButton href="#" variant="ink">
            Contact us
          </CtaButton>
        </div>

        <Accordion type="single" collapsible defaultValue="item-0" className="gap-3">
          {FAQS.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`item-${index}`}
              className="rounded-2xl border-b-0 bg-secondary px-5"
            >
              <AccordionTrigger className="py-5 text-base font-medium hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
