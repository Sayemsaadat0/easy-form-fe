import { CreditCardIcon, GlobeIcon, UserPlusIcon, UsersIcon } from 'lucide-react';
import {
  formatNumber,
  getConversionRate,
  getKpis,
  getPlanMix,
  getRecentSignups,
  getSaasMetrics,
  monthly,
} from '@/lib/dashboard/data';
import ActionLink from '../_components/ActionLink';
import ActivityList from '../_components/ActivityList';
import ChartCard from '../_components/ChartCard';
import { GrowthChart, PaidChart, PlanMixChart, RevenueChart } from '../_components/Charts';
import DashCard from '../_components/DashCard';
import DetailList from '../_components/DetailList';
import Meter from '../_components/Meter';
import PageHeader from '../_components/PageHeader';
import Pill from '../_components/Pill';
import StatGrid from '../_components/StatGrid';

export default function DashboardPage() {
  const conversion = getConversionRate();
  const last = monthly[monthly.length - 1];

  return (
    <div className="grid gap-5">
      <PageHeader
        breadcrumb="Dashboard / Overview"
        title="Overview"
        badge="Last 12 months"
        actions={
          <>
            <ActionLink href="/">
              <GlobeIcon aria-hidden="true" />
              View site
            </ActionLink>
            <ActionLink href="/dashboard/users" variant="ink">
              <UsersIcon aria-hidden="true" />
              Manage users
            </ActionLink>
          </>
        }
      />

      <StatGrid stats={getKpis()} label="Key metrics" />

      <div className="grid items-start gap-5 xl:grid-cols-3">
        <div className="grid min-w-0 gap-5 xl:col-span-2">
          <ChartCard
            title="Users and subscriptions"
            description="Cumulative accounts versus paid and trialing subscriptions."
            height="h-80"
          >
            <GrowthChart data={monthly} />
          </ChartCard>
          <div className="grid gap-5 md:grid-cols-2">
            <ChartCard title="Monthly recurring revenue" description="Pro and Business plans.">
              <RevenueChart data={monthly} />
            </ChartCard>
            <ChartCard title="Paid users" description="Paying customers by plan.">
              <PaidChart data={monthly} />
            </ChartCard>
          </div>
        </div>

        <div className="grid min-w-0 gap-5">
          <DashCard title="Subscription health" icon={CreditCardIcon}>
            <Meter
              label="Free to paid conversion"
              value={conversion}
              display={`${conversion.toFixed(1)}%`}
              caption={`${formatNumber(last.paid)} of ${formatNumber(last.users)} users pay`}
            />
            <DetailList rows={getSaasMetrics()} />
          </DashCard>

          <DashCard
            title="Recent signups"
            icon={UserPlusIcon}
            action={<Pill tone="white">Latest 4</Pill>}
          >
            <ActivityList users={getRecentSignups(4)} />
          </DashCard>

          <ChartCard title="Users by plan" description="Current split across plans." height="h-64">
            <PlanMixChart mix={getPlanMix()} />
          </ChartCard>
        </div>
      </div>
    </div>
  );
}
