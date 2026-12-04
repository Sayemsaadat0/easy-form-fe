import { SECTION_TITLE } from '@/lib/title';
import Container from '@/components/shared_compoents/Container';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQS = [
  {
    question: 'What is Easy Form?',
    answer:
      'Easy Form is a form builder. You design a form with drag and drop, share it with a link and collect responses in one inbox.',
  },
  {
    question: 'Do I need to know how to code?',
    answer:
      'No. Everything is visual. If you want to go further, you can embed forms on your site, and Pro adds webhooks to send responses to your own endpoint.',
  },
  {
    question: 'How many forms and responses can I have on the free plan?',
    answer:
      'The Starter plan includes 3 active forms and 100 responses per month. Upgrade to Pro for unlimited forms and responses.',
  },
  {
    question: 'Can I show or hide questions based on answers?',
    answer:
      'Yes. On the Pro plan, conditional logic lets you show, skip or require fields depending on what a person already answered.',
  },
  {
    question: 'Where do my responses go?',
    answer:
      'Into the response inbox inside Easy Form. You can also get email alerts and export to CSV. On Pro, you can send each submission to Google Sheets, Slack or any webhook.',
  },
  {
    question: 'Do forms work on phones?',
    answer:
      'Every form adapts to mobile, tablet and desktop automatically, and you can preview each size while you build.',
  },
  {
    question: 'Can I cancel my subscription at any time?',
    answer:
      'Yes. You can cancel from your account whenever you like, and the first 30 days of any paid plan are covered by our money-back guarantee.',
  },
  {
    question: 'What is your refund policy?',
    answer:
      'If Pro is not right for you, ask within 30 days of purchase and we will refund you in full.',
  },
] as const;

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-secondary py-20 lg:py-28">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <h2 className={`${SECTION_TITLE} text-center lg:text-left`}>
          <span className="block">Have more</span>
          <span className="block">questions?</span>
        </h2>

        <Accordion type="single" collapsible defaultValue="item-0" className="gap-0">
          {FAQS.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`} className="border-b">
              <AccordionTrigger className="py-5 text-base font-medium hover:no-underline lg:py-6 lg:text-lg">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="h-auto max-w-[60ch] text-base text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
