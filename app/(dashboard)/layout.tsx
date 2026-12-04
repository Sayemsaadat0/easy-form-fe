import type { Metadata } from 'next';
import Sidebar from './_components/Sidebar';

export const metadata: Metadata = { title: 'Dashboard', robots: { index: false } };

/** Full-screen app shell: sidebar on the left, content on the right. */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh bg-secondary [--card-radius:1.25rem]">
      <Sidebar />
      <main className="min-w-0 flex-1 p-3 sm:p-6 lg:p-8 lg:pt-[30px]">{children}</main>
    </div>
  );
}
