import CtaButton from '@/components/shared_compoents/CtaButton';

export default function HeroSection() {
  return (
    <section id="hero">
      <div className="sky-backdrop relative flex min-h-svh flex-col overflow-hidden px-4 pt-28 sm:px-6 lg:px-8 lg:pt-32">
        <div className="mx-auto my-auto max-w-4xl text-center">
          <p className="mx-auto mb-7 inline-flex max-w-full items-center gap-2.5 rounded-full bg-white/15 px-4 py-1.5 font-mono text-xs text-white ring-1 ring-white/25 backdrop-blur-sm">
            <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-brand-lime" />
            Beta — Lorem ipsum dolor sit amet
          </p>

          <h1 className="text-4xl leading-none tracking-tight text-balance text-white capitalize sm:text-5xl lg:text-7xl">
            <span className="block font-light">
              Lorem <span className="italic">ipsum dolor </span>sit amet consectetur
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-base text-pretty text-white/80">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CtaButton href="/#overview" variant="glass">
              Lorem ipsum
            </CtaButton>
            <CtaButton href="/dashboard">Dolor sit amet</CtaButton>
          </div>
        </div>

        {/* Dashboard preview placeholder. Replace with the real dashboard UI later. */}
        <div
          aria-hidden="true"
          className="mx-auto mt-16 h-64 w-full max-w-5xl rounded-t-[1.75rem] border border-b-0 border-white/60 bg-white/10 backdrop-blur-sm sm:h-80 lg:mt-20 lg:h-96"
        />
      </div>
    </section>
  );
}
