import { Suspense } from 'react';
import { conversations } from '@/lib/dashboard/support';
import SupportInbox from '../../_components/SupportInbox';

export default function SupportPage() {
  return (
    <Suspense>
      <SupportInbox initial={conversations} />
    </Suspense>
  );
}
