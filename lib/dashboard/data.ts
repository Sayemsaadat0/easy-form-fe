import {
  BadgeCheckIcon,
  BanknoteIcon,
  CircleCheckIcon,
  HourglassIcon,
  RepeatIcon,
  UserMinusIcon,
  UsersIcon,
  type LucideIcon,
} from 'lucide-react';

/**
 * Sample analytics data for the dashboard.
 * Replace the exports with API calls once the backend exists; the shapes are what the UI consumes.
 */

export type Plan = 'Starter' | 'Pro' | 'Business';
export type UserStatus = 'active' | 'trialing' | 'churned';

export type DashboardUser = {
  id: string;
  name: string;
  email: string;
  plan: Plan;
  status: UserStatus;
  forms: number;
  responses: number;
  joinedAt: string;
};

export const PLAN_PRICE: Record<Plan, number> = { Starter: 0, Pro: 5, Business: 9 };

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const TOTAL_USERS = [120, 210, 340, 480, 650, 860, 1090, 1380, 1700, 2050, 2460, 2910];
const PRO = [14, 26, 44, 65, 90, 122, 160, 208, 262, 322, 392, 470];
const BUSINESS = [4, 8, 14, 21, 31, 42, 54, 70, 90, 109, 133, 160];
const TRIALING = [10, 16, 22, 30, 38, 46, 58, 70, 84, 96, 110, 126];
const CHURN_RATE = [4.1, 3.8, 3.9, 3.5, 3.2, 3.4, 3.0, 2.9, 2.7, 2.8, 2.5, 2.4];

export type MonthlyPoint = {
  month: string;
  users: number;
  pro: number;
  business: number;
  paid: number;
  subscriptions: number;
  mrr: number;
  churn: number;
};

export const monthly: readonly MonthlyPoint[] = MONTHS.map((month, i) => {
  const paid = PRO[i] + BUSINESS[i];
  return {
    month,
    users: TOTAL_USERS[i],
    pro: PRO[i],
    business: BUSINESS[i],
    paid,
    subscriptions: paid + TRIALING[i],
    mrr: PRO[i] * PLAN_PRICE.Pro + BUSINESS[i] * PLAN_PRICE.Business,
    churn: CHURN_RATE[i],
  };
});

export type Stat = {
  label: string;
  /** Display-ready value. */
  value: string;
  hint?: string;
  icon?: LucideIcon;
  /** Change versus the previous month, in percent. Omit to hide the badge. */
  delta?: number;
};

export const formatNumber = (n: number) => n.toLocaleString('en-US');
export const formatCurrency = (n: number) => '$' + formatNumber(n);

function pct(current: number, previous: number) {
  return previous === 0 ? 0 : ((current - previous) / previous) * 100;
}

export function getKpis(): readonly Stat[] {
  const last = monthly[monthly.length - 1];
  const prev = monthly[monthly.length - 2];
  return [
    {
      label: 'Total users',
      icon: UsersIcon,
      value: formatNumber(last.users),
      delta: pct(last.users, prev.users),
      hint: 'All registered accounts',
    },
    {
      label: 'Subscriptions',
      icon: RepeatIcon,
      value: formatNumber(last.subscriptions),
      delta: pct(last.subscriptions, prev.subscriptions),
      hint: 'Paid and trialing',
    },
    {
      label: 'Paid users',
      icon: BadgeCheckIcon,
      value: formatNumber(last.paid),
      delta: pct(last.paid, prev.paid),
      hint: 'Pro and Business',
    },
    {
      label: 'Monthly revenue',
      icon: BanknoteIcon,
      value: formatCurrency(last.mrr),
      delta: pct(last.mrr, prev.mrr),
      hint: 'Recurring (MRR)',
    },
  ];
}

export function getPlanMix() {
  const last = monthly[monthly.length - 1];
  return [
    { plan: 'Starter' as Plan, count: last.users - last.paid },
    { plan: 'Pro' as Plan, count: last.pro },
    { plan: 'Business' as Plan, count: last.business },
  ];
}

export function getSaasMetrics(): readonly Stat[] {
  const last = monthly[monthly.length - 1];
  return [
    { label: 'ARPU (paid)', value: `$${(last.mrr / last.paid).toFixed(2)}` },
    { label: 'Monthly churn', value: `${last.churn.toFixed(1)}%` },
    { label: 'Annual run rate', value: formatCurrency(last.mrr * 12) },
  ];
}

export const users: readonly DashboardUser[] = [
  {
    id: 'u_01',
    name: 'Jane Cooper',
    email: 'jane@acme.com',
    plan: 'Business',
    status: 'active',
    forms: 24,
    responses: 3120,
    joinedAt: '2026-01-14',
  },
  {
    id: 'u_02',
    name: 'Marcus Lee',
    email: 'marcus@northwind.io',
    plan: 'Pro',
    status: 'active',
    forms: 11,
    responses: 1480,
    joinedAt: '2026-02-03',
  },
  {
    id: 'u_03',
    name: 'Aisha Khan',
    email: 'aisha@studio.co',
    plan: 'Pro',
    status: 'active',
    forms: 9,
    responses: 960,
    joinedAt: '2026-02-21',
  },
  {
    id: 'u_04',
    name: 'Diego Alvarez',
    email: 'diego@brightlabs.dev',
    plan: 'Starter',
    status: 'active',
    forms: 2,
    responses: 64,
    joinedAt: '2026-03-09',
  },
  {
    id: 'u_05',
    name: 'Priya Nair',
    email: 'priya@flowworks.com',
    plan: 'Business',
    status: 'active',
    forms: 31,
    responses: 5210,
    joinedAt: '2026-03-30',
  },
  {
    id: 'u_06',
    name: 'Tom Becker',
    email: 'tom@becker.me',
    plan: 'Starter',
    status: 'churned',
    forms: 1,
    responses: 12,
    joinedAt: '2026-04-12',
  },
  {
    id: 'u_07',
    name: 'Lena Fischer',
    email: 'lena@kitepay.com',
    plan: 'Pro',
    status: 'trialing',
    forms: 4,
    responses: 210,
    joinedAt: '2026-06-02',
  },
  {
    id: 'u_08',
    name: 'Omar Haddad',
    email: 'omar@sandbox.io',
    plan: 'Pro',
    status: 'active',
    forms: 7,
    responses: 745,
    joinedAt: '2026-06-18',
  },
  {
    id: 'u_09',
    name: 'Sofia Rossi',
    email: 'sofia@rossi.design',
    plan: 'Starter',
    status: 'active',
    forms: 3,
    responses: 98,
    joinedAt: '2026-08-05',
  },
  {
    id: 'u_10',
    name: 'Kenji Tanaka',
    email: 'kenji@lumen.jp',
    plan: 'Business',
    status: 'trialing',
    forms: 6,
    responses: 340,
    joinedAt: '2026-10-11',
  },
  {
    id: 'u_11',
    name: 'Grace Okafor',
    email: 'grace@hubspring.ng',
    plan: 'Pro',
    status: 'churned',
    forms: 5,
    responses: 402,
    joinedAt: '2026-10-27',
  },
  {
    id: 'u_12',
    name: 'Noah Williams',
    email: 'noah@tinyteam.app',
    plan: 'Starter',
    status: 'trialing',
    forms: 1,
    responses: 8,
    joinedAt: '2026-11-19',
  },
];

export function getUserStatusStats(list: readonly DashboardUser[] = users): readonly Stat[] {
  const count = (status: UserStatus) => String(list.filter((u) => u.status === status).length);
  return [
    { label: 'Listed users', icon: UsersIcon, value: String(list.length), hint: 'In this view' },
    {
      label: 'Active',
      icon: CircleCheckIcon,
      value: count('active'),
      hint: 'Currently subscribed',
    },
    { label: 'Trialing', icon: HourglassIcon, value: count('trialing'), hint: 'In free trial' },
    { label: 'Churned', icon: UserMinusIcon, value: count('churned'), hint: 'Cancelled' },
  ];
}

export function getConversionRate() {
  const last = monthly[monthly.length - 1];
  return (last.paid / last.users) * 100;
}

export function getRecentSignups(count = 4): readonly DashboardUser[] {
  return [...users].sort((a, b) => b.joinedAt.localeCompare(a.joinedAt)).slice(0, count);
}
