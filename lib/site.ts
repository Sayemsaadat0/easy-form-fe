export const SITE_NAME = 'Easy Form';

export type NavLink = {
  label: string;
  href: string;
};

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Overview', href: '/#overview' },
  { label: 'About', href: '/#about' },
  { label: 'Subscription', href: '/#subscription' },
  { label: 'FAQ', href: '/#faq' },
];
