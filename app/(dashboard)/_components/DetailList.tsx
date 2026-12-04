type DetailListProps = { rows: readonly { label: string; value: string }[] };

/** Label on the left, value on the right. */
export default function DetailList({ rows }: DetailListProps) {
  return (
    <dl className="grid gap-3.5 text-sm">
      {rows.map(({ label, value }) => (
        <div key={label} className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
