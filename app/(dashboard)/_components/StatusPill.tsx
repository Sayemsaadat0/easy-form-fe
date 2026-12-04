import type { UserStatus } from '@/lib/dashboard/data';
import Pill, { type PillTone } from './Pill';

const STATUS_TONE: Record<UserStatus, PillTone> = {
  active: 'lime',
  trialing: 'neutral',
  churned: 'ink',
};

export default function StatusPill({ status }: { status: UserStatus }) {
  return (
    <Pill tone={STATUS_TONE[status]} className="capitalize">
      {status}
    </Pill>
  );
}
