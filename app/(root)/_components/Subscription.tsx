import { Building2Icon, CheckIcon, LayoutGridIcon, SparklesIcon } from 'lucide-react';
import Link from 'next/link';
import { SECTION_TITLE } from '@/lib/title';
import Container from '@/components/shared_compoents/Container';
import CtaButton from '@/components/shared_compoents/CtaButton';
import { cn } from '@/lib/utils';

const PLANS = [
  {
    name: 'Starter',
    icon: LayoutGridIcon,
    badge: 'No credit card required',
    description: 'Everything you need to launch your first forms and see how people respond.',
    note: 'No obligations',
    oldPrice: null,
    price: '$0',
    unit: null,
    meta: 'Free forever',
    cta: 'Start for free',
    features: [
      '3 active forms',
      '100 responses per month',
      'Email notifications',
      'Basic analytics',
    ],
    featured: false,
  },
  {
    name: 'Pro',
    icon: SparklesIcon,
    badge: 'Recommended',
    description: 'Unlimited forms, logic and integrations for teams that rely on their responses.',
    note: 'Billed monthly',
    oldPrice: null,
    price: '$5',
    unit: 'USD / month',
    meta: 'Cancel anytime',
    cta: 'Upgrade to Pro',
    features: [
      'Unlimited forms and responses',
      'Conditional logic and multi-step forms',
      'File uploads up to 1 GB',
      'Webhooks, Sheets and Slack',
      'Completion and drop-off analytics',
      '30-day money-back guarantee',
    ],
    featured: true,
  },
  {
    name: 'Business',
    icon: Building2Icon,
    badge: 'For teams',
    description: 'Shared workspaces, roles and priority help for teams that run many forms.',
    note: 'Billed monthly',
    oldPrice: null,
    price: '$9',
    unit: 'USD / month',
    meta: 'Cancel anytime',
    cta: 'Choose Business',
    features: [
      'Everything in Pro',
      'Team workspaces and roles',
      'Custom domains for forms',
      'Priority support',
      '30-day money-back guarantee',
    ],
    featured: false,
  },
] as const;

export default function Subscription() {
  return (
    <section
      id="subscription"
      className="scroll-mt-20 bg-brand-ink py-20 text-brand-ink-foreground lg:py-28"
    >
      <Container>
        <div className="mb-14 grid items-start gap-6 text-center lg:mb-[4.5rem] lg:grid-cols-2 lg:text-left">
          <h2 className={SECTION_TITLE}>
            <span className="block">Simple plans</span>
            <span className="block">that grow with you</span>
          </h2>
          <p className="mx-auto max-w-[34ch] text-base lg:mx-0 lg:text-lg">
            30-day money-back guarantee on every paid plan. Start free and upgrade when your forms
            need more.
          </p>
        </div>

        <div className="grid items-stretch gap-10 lg:grid-cols-3 lg:gap-8">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className="flex flex-col rounded-3xl border-2 border-brand-ink/60 bg-card text-card-foreground shadow-[2px_2px_0_rgba(0,0,0,0.18)]"
            >
              <header
                className={cn(
                  'relative flex flex-wrap items-center gap-3 rounded-t-[calc(var(--radius-3xl)-2px)] border-b-2 border-brand-ink/60 px-6 py-5 md:px-8',
                  plan.featured && 'bg-primary-100 text-primary-900',
                )}
              >
                <plan.icon className="size-6" aria-hidden="true" />
                <h3 className="text-xl font-medium md:text-2xl">{plan.name}</h3>
                <span
                  className={cn(
                    'absolute -top-3.5 right-8 rounded-full border-2 px-3.5 py-0.5 text-xs whitespace-nowrap',
                    plan.featured
                      ? 'border-brand-lime bg-brand-lime text-brand-lime-foreground'
                      : 'border-brand-ink/60 bg-card text-card-foreground',
                  )}
                >
                  {plan.badge}
                </span>
              </header>

              <div className="flex flex-1 flex-col gap-7 p-6 md:p-8">
                <p className="max-w-[46ch] text-base">{plan.description}</p>

                <div className="grid gap-1">
                  <p className="min-h-5 text-sm text-muted-foreground">
                    {plan.oldPrice ? <s>{plan.oldPrice}</s> : plan.note}
                  </p>
                  <p className="text-3xl font-medium">
                    {plan.price}
                    {plan.unit && (
                      <span className="ml-2 text-base font-normal text-muted-foreground">
                        {plan.unit}
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-muted-foreground">{plan.meta}</p>
                </div>

                <div className="grid gap-3">
                  <CtaButton href="/dashboard" variant="ink" className="w-full justify-between">
                    {plan.cta}
                  </CtaButton>
                </div>

                <ul className="grid gap-3.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3.5 text-sm">
                      <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full border border-brand-ink/50">
                        <CheckIcon className="size-3" aria-hidden="true" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 w-full text-center text-base lg:mt-12">
          Need a custom quote? Want to talk it through first? Please{' '}
          <Link href="/#faq" className="underline underline-offset-4">
            contact us
          </Link>
        </p>
      </Container>
    </section>
  );
}
