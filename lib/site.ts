export const SITE_NAME = 'Easy Form';

export const ROUTES = {
  login: '/login',
  signup: '/signup',
  dashboard: '/dashboard',
} as const;

export type NavLink = {
  label: string;
  href: string;
};

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Benefits', href: '/#overview' },
  { label: 'Features', href: '/#features' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Pricing', href: '/#subscription' },
  { label: 'FAQ', href: '/#faq' },
];
