import DashCard from './DashCard';

type ChartCardProps = Omit<React.ComponentProps<typeof DashCard>, 'children'> & {
  children: React.ReactNode;
  /** Height of the chart box. */
  height?: string;
};

/** DashCard whose body is a fixed-height box for a chart. */
export default function ChartCard({ children, height = 'h-72', ...props }: ChartCardProps) {
  return (
    <DashCard {...props}>
      <div className={`relative min-w-0 ${height}`}>{children}</div>
    </DashCard>
  );
}
