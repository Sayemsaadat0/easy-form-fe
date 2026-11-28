'use client';

import Link from 'next/link';
import { MenuIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { NAV_LINKS, SITE_NAME } from '@/lib/site';
import { cn } from '@/lib/utils';
import CtaButton from '../CtaButton';

type MobileMenuProps = {
  /** True while the navbar sits on top of the dark hero. */
  onHero: boolean;
};

export default function MobileMenu({ onHero }: MobileMenuProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon-lg"
          className={cn('md:hidden', onHero && 'text-white hover:bg-white/10 hover:text-white')}
          aria-label="Open menu"
        >
          <MenuIcon />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="gap-6 p-5">
        <SheetHeader className="p-0">
          <SheetTitle className="font-heading text-lg">{SITE_NAME}</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile" className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <SheetClose asChild key={link.href}>
              <Link
                href={link.href}
                className="rounded-xl px-3 py-3 font-mono text-sm uppercase transition-colors hover:bg-muted"
              >
                {link.label}
              </Link>
            </SheetClose>
          ))}
        </nav>
        <SheetClose asChild>
          <CtaButton href="/dashboard">Get started</CtaButton>
        </SheetClose>
      </SheetContent>
    </Sheet>
  );
}
