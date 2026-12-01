import { SECTION_TITLE } from '@/lib/title';
import Container from '@/components/shared_compoents/Container';
import CtaButton from '@/components/shared_compoents/CtaButton';

/** Left half pistachio, right half page background. On mobile the halves stack. */
export default function IntroBand() {
  return (
    <section
      id="intro"
      className="bg-background md:bg-[linear-gradient(90deg,var(--brand-lime)_50%,var(--background)_50%)]"
    >
      <Container className="grid md:grid-cols-2">
        <div className="flex flex-col justify-center max-lg:items-center max-lg:text-center bg-brand-lime py-14 text-brand-lime-foreground max-md:shadow-[0_0_0_100vmax_var(--brand-lime)] max-md:[clip-path:inset(0_-100vmax)] md:min-h-[27rem] md:bg-transparent md:py-28 md:pr-14">
          <h2 className={SECTION_TITLE}>
            <span className="block">Turn every visitor</span>
            <span className="block">into a response.</span>
          </h2>
        </div>
        <div className="flex flex-col items-start justify-center gap-8 max-lg:items-center max-lg:text-center py-14 md:min-h-[27rem] md:py-28 md:pl-14">
          <p className="max-w-md max-lg:mx-auto text-base text-muted-foreground lg:text-lg">
            Short, clear forms get answered. Easy Form helps you design them, publish them with a
            link and learn what to fix, so more people reach the submit button.
          </p>
          <CtaButton href="/dashboard" variant="ink">
            Create your first form
          </CtaButton>
        </div>
      </Container>
    </section>
  );
}
