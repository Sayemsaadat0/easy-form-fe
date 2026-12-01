import Link from 'next/link';
import { ArrowLeftIcon } from 'lucide-react';
import Logo from '@/components/shared_compoents/Logo';

const HIGHLIGHTS = [
  'Drag-and-drop form builder',
  'Share with a link, collect in one inbox',
  'See where people drop off',
] as const;

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid h-svh overflow-hidden lg:grid-cols-2">
      <div className="flex min-h-0 flex-col px-4 py-5 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between gap-4">
          <Logo />
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full px-3 py-2 font-mono text-xs text-muted-foreground uppercase transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <ArrowLeftIcon className="size-4" aria-hidden="true" />
            Home
          </Link>
        </div>
        <main className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col justify-center overflow-y-auto py-4">
          {children}
        </main>
      </div>

      <aside
        aria-hidden="true"
        className="relative hidden flex-col justify-center overflow-hidden bg-brand-lime p-12 text-brand-lime-foreground lg:flex"
      >
        <div className="flex flex-col gap-6">
          <h2 className="max-w-[14ch] text-4xl leading-tight font-medium tracking-tight xl:text-5xl">
            Forms people actually finish.
          </h2>
          <ul className="flex flex-col gap-3 text-base">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="size-1.5 rounded-full bg-brand-ink" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
