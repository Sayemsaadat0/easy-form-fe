import Link from 'next/link';
import { SECTION_TITLE } from '@/lib/title';
import CtaButton from '../CtaButton';
import { Separator } from '@/components/ui/separator';
import { NAV_LINKS, SITE_NAME, ROUTES } from '@/lib/site';
import Container from '../Container';
import Logo from '../Logo';

const FOOTER_COLUMNS = [
  { title: 'Product', links: NAV_LINKS },
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '/#about' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
      { label: 'Cookie settings', href: '#' },
    ],
  },
] as const;

export default function DefaultFooter() {
  return (
    <footer className="mt-auto w-full bg-brand-ink text-brand-ink-foreground">
      <Container className="py-14 md:py-20">
        <div className="mb-14 flex flex-col items-center justify-between gap-8 text-center md:mb-20 md:flex-row md:items-end md:text-left">
          <h2 className={SECTION_TITLE}>
            <span className="block">Build your first form</span>
            <span className="block">in minutes.</span>
          </h2>
          <CtaButton href={ROUTES.login}>Start building free</CtaButton>
        </div>

        <div className="grid gap-12 md:grid-cols-[1.4fr_2fr]">
          <div className="flex max-w-sm flex-col gap-4 max-md:mx-auto max-md:items-center max-md:text-center">
            <Logo light />
            <p className="text-sm text-white/60">
              A simple form builder for teams that want more completed responses and less busywork.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 text-center sm:grid-cols-3 sm:gap-8 md:text-left">
            {FOOTER_COLUMNS.map((column) => (
              <nav
                key={column.title}
                aria-label={column.title}
                className="flex flex-col items-center gap-3 md:items-start"
              >
                <p className="font-mono text-xs text-white/40 uppercase">{column.title}</p>
                {column.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-brand-lime"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            ))}
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col items-center gap-2 text-center text-sm text-white/50 sm:flex-row sm:justify-between sm:text-left">
          <p>© {SITE_NAME}. All rights reserved.</p>
          <p>Made for people who collect data.</p>
        </div>
      </Container>
    </footer>
  );
}
