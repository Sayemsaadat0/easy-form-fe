import DefaultFooter from '@/components/shared_compoents/footer/DefaultFooter';
import DefaultNavbar from '@/components/shared_compoents/navbar/DefaultNavbar';

export default function RootGroupLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DefaultNavbar />
      <main className="flex-1">{children}</main>
      <DefaultFooter />
    </>
  );
}
