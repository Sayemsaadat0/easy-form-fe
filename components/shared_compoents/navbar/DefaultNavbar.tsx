'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { NAV_LINKS } from '@/lib/site';
import { cn } from '@/lib/utils';
import Container from '../Container';
import CtaButton from '../CtaButton';
import Logo from '../Logo';
import MobileMenu from './MobileMenu';

const SCROLL_THRESHOLD = 24;

/**
 * Fixed navbar. Transparent with white text over the hero,
 * turns into a solid bar once the page is scrolled.
 */
export default function DefaultNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const onHero = !scrolled;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        onHero
          ? 'bg-transparent text-white'
          : 'border-b border-border bg-background/85 text-foreground backdrop-blur',
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-6">
        <Logo light={onHero} />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'rounded-full px-4 py-2.5 font-mono text-xs uppercase transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                onHero
                  ? 'text-white/70 hover:bg-white/10 hover:text-white'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <CtaButton href="/dashboard" className="hidden h-11 md:inline-flex">
            Get started
          </CtaButton>
          <MobileMenu onHero={onHero} />
        </div>
      </Container>
    </header>
  );
}
