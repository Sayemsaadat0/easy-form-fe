import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { NAV_LINKS, SITE_NAME } from '@/lib/site';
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
        <div className="grid gap-12 md:grid-cols-[1.4fr_2fr]">
          <div className="flex max-w-sm flex-col gap-4">
            <Logo light />
            <p className="text-sm text-white/60">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {FOOTER_COLUMNS.map((column) => (
              <nav key={column.title} aria-label={column.title} className="flex flex-col gap-3">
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

        <div className="flex flex-col gap-2 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {SITE_NAME}. All rights reserved.</p>
          <p>Lorem ipsum dolor sit amet.</p>
        </div>
      </Container>
    </footer>
  );
}
