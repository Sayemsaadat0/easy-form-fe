import Image from 'next/image';
import { ROUTES } from '@/lib/site';
import CtaButton from '@/components/shared_compoents/CtaButton';
import Container from '@/components/shared_compoents/Container';

/** Faint square grid that fades out toward every edge of the hero. */
const GRID_MASK = 'radial-gradient(ellipse 62% 66% at 50% 46%, #000 0%, transparent 100%)';
const GRID_BACKDROP: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
  backgroundSize: '44px 44px',
  maskImage: GRID_MASK,
  WebkitMaskImage: GRID_MASK,
};

function FloatingChip({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <p
      aria-hidden="true"
      className={`absolute rounded-xl bg-card px-3 py-2 font-mono text-xs font-medium text-card-foreground shadow-lg ring-1 ring-border ${className ?? ''}`}
    >
      {children}
    </p>
  );
}

export default function HeroSection() {
  return (
    <section id="hero" className="relative isolate overflow-hidden pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={GRID_BACKDROP}
      />
      <Container className="grid items-end gap-6 min-h-[34rem] sm:min-h-[40rem] lg:min-h-[max(46rem,calc(100svh-5rem))] lg:grid-cols-2 lg:gap-10">
        <div className="flex flex-col items-center gap-6 pt-14 pb-4 sm:pt-20 text-center lg:items-start lg:self-center lg:pt-0 lg:pb-16 lg:text-left">
          <h1 className="text-4xl leading-[1.1] font-light tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Build forms people <span className="italic">actually</span> finish
          </h1>
          <p className="mx-auto max-w-md lg:mx-0 text-base text-pretty text-muted-foreground lg:text-lg">
            Drag, drop and publish a form in minutes. Collect responses, send them to your tools and
            see exactly where people drop off.
          </p>
          <div className="flex flex-nowrap justify-center gap-2 sm:gap-3 lg:justify-start">
            <CtaButton
              href={ROUTES.login}
              variant="ink"
              className="h-10 px-4 pr-1.5 text-xs sm:h-12 sm:px-6 sm:pr-2 sm:text-sm"
            >
              Start building
            </CtaButton>
            <CtaButton
              href="/#subscription"
              variant="outline"
              className="h-10 px-4 text-xs sm:h-12 sm:px-6 sm:text-sm"
            >
              View pricing
            </CtaButton>
          </div>
        </div>

        <div className="relative flex h-96 items-end justify-center sm:h-120 lg:h-[max(40rem,calc(100svh-7rem))]">
          <Image
            src="/hero-mockup.png"
            alt="A phone showing the Easy Form app held in one hand"
            width={686}
            height={957}
            preload
            sizes="(min-width: 1024px) 40vw, 80vw"
            className="fade-edges h-full w-auto max-w-full object-contain object-bottom"
          />
          <FloatingChip className="hidden top-10 left-6 sm:block lg:top-48 lg:-left-12">
            Completion rate ↗
          </FloatingChip>
          <FloatingChip className="top-32 right-0 sm:right-6">New response</FloatingChip>
        </div>
      </Container>
    </section>
  );
}
