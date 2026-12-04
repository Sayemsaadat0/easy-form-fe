import { LayoutDashboardIcon } from 'lucide-react';
import { getUserStatusStats, users } from '@/lib/dashboard/data';
import ActionLink from '../../_components/ActionLink';
import PageHeader from '../../_components/PageHeader';
import StatGrid from '../../_components/StatGrid';
import UsersTable from '../../_components/UsersTable';

export default function UsersPage() {
  return (
    <div className="grid gap-5">
      <PageHeader
        breadcrumb="Dashboard / Users"
        title="Users"
        badge={`${users.length} accounts`}
        actions={
          <ActionLink href="/dashboard">
            <LayoutDashboardIcon aria-hidden="true" />
            Overview
          </ActionLink>
        }
      />
      <StatGrid stats={getUserStatusStats()} label="User status" compact />
      <UsersTable users={users} />
    </div>
  );
}
