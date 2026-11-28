import { CheckIcon } from 'lucide-react';
import Container from '@/components/shared_compoents/Container';
import CtaButton from '@/components/shared_compoents/CtaButton';
import { cn } from '@/lib/utils';
import SectionHeading from './SectionHeading';

const PLANS = [
  {
    name: 'Starter',
    price: '$0',
    description: 'Lorem ipsum dolor sit amet consectetur.',
    features: ['Lorem ipsum dolor sit', 'Consectetur adipiscing', 'Sed do eiusmod tempor'],
    featured: false,
  },
  {
    name: 'Pro',
    price: '$29',
    description: 'Ut enim ad minim veniam quis nostrud.',
    features: [
      'Everything in Starter',
      'Exercitation ullamco',
      'Laboris nisi ut aliquip',
      'Ex ea commodo consequat',
    ],
    featured: true,
  },
  {
    name: 'Business',
    price: '$99',
    description: 'Duis aute irure dolor in reprehenderit.',
    features: [
      'Everything in Pro',
      'Voluptate velit esse',
      'Cillum dolore eu fugiat',
      'Nulla pariatur excepteur',
    ],
    featured: false,
  },
] as const;

export default function Subscription() {
  return (
    <section id="subscription" className="scroll-mt-20 bg-secondary/50 py-20 lg:py-28">
      <Container className="flex flex-col gap-12 lg:gap-16">
        <SectionHeading
          align="center"
          eyebrow="Subscription"
          title="Lorem ipsum dolor sit amet"
          description="Sunt in culpa qui officia deserunt mollit anim id est laborum."
        />

        <div className="grid items-stretch gap-4 md:grid-cols-3">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                'flex flex-col gap-8 rounded-[1.75rem] p-7',
                plan.featured
                  ? 'bg-brand-ink text-brand-ink-foreground md:-my-4 md:py-11'
                  : 'bg-background text-foreground',
              )}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-sm uppercase">{plan.name}</h3>
                  {plan.featured && (
                    <span className="rounded-full bg-brand-lime px-3 py-1 font-mono text-[0.65rem] text-brand-lime-foreground uppercase">
                      Popular
                    </span>
                  )}
                </div>
                <p className="flex items-baseline gap-1">
                  <span className="text-5xl font-medium tracking-tight">{plan.price}</span>
                  <span
                    className={cn(
                      'text-sm',
                      plan.featured ? 'text-white/60' : 'text-muted-foreground',
                    )}
                  >
                    / month
                  </span>
                </p>
                <p
                  className={cn(
                    'text-sm',
                    plan.featured ? 'text-white/70' : 'text-muted-foreground',
                  )}
                >
                  {plan.description}
                </p>
              </div>

              <ul className="flex flex-1 flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <CheckIcon
                      className={cn(
                        'mt-0.5 size-4 shrink-0',
                        plan.featured ? 'text-brand-lime' : 'text-primary',
                      )}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <CtaButton
                href="/dashboard"
                variant={plan.featured ? 'lime' : 'outline'}
                className="w-full"
              >
                Get {plan.name}
              </CtaButton>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
