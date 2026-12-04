import Pill from './Pill';

type PageHeaderProps = {
  breadcrumb: string;
  title: string;
  badge?: string;
  actions?: React.ReactNode;
};

export default function PageHeader({ breadcrumb, title, badge, actions }: PageHeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="grid gap-2">
        <p className="text-sm text-muted-foreground">{breadcrumb}</p>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-normal tracking-tight lg:text-4xl">{title}</h1>
          {badge && <Pill tone="white">{badge}</Pill>}
        </div>
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </header>
  );
}
