'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { NAV_LINKS, ROUTES } from '@/lib/site';
import { cn } from '@/lib/utils';
import Container from '../Container';
import CtaButton from '../CtaButton';
import Logo from '../Logo';
import MobileMenu from './MobileMenu';

const SCROLL_THRESHOLD = 24;

/**
 * Fixed navbar. Sits on the light hero, gains a border and blur once the page is scrolled.
 */
export default function DefaultNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        'text-foreground backdrop-blur',
        scrolled ? 'border-b border-border bg-background/90' : 'bg-background/60',
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'rounded-full px-3 py-2.5 font-mono text-xs whitespace-nowrap uppercase transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 lg:px-4 lg:text-sm',
                'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <CtaButton href={ROUTES.login} className="hidden h-11 md:inline-flex">
            Start building
          </CtaButton>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
