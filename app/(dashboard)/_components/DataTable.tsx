import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type Column<T> = {
  id: string;
  header: string;
  /** Numbers and the action column right-align; header and cell always share it. */
  align?: 'left' | 'right';
  /** Layout classes for the header and the cells (widths, `max-w-0` for truncation). */
  className?: string;
  /** Typography for body cells only (muted color, tabular numbers). */
  cellClassName?: string;
  /** Pins the column to the right edge; header and cells stick together. */
  sticky?: boolean;
  cell: (row: T) => ReactNode;
};

type DataTableProps<T> = {
  caption: string;
  columns: readonly Column<T>[];
  rows: readonly T[];
  rowKey: (row: T) => string;
  /** Shown when `rows` is empty: say why and offer the fix. */
  empty?: ReactNode;
};

/** One table for the whole dashboard. See table-standard.md. */
export default function DataTable<T>({ caption, columns, rows, rowKey, empty }: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-176 text-left text-[13px]">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-muted text-[13px] tracking-wide text-foreground/70 uppercase">
            {columns.map((c) => (
              <th
                key={c.id}
                scope="col"
                className={cn(
                  'h-11 px-4 font-semibold',
                  c.align === 'right' && 'text-right',
                  c.sticky && 'sticky right-0 bg-muted',
                  c.className,
                )}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-secondary">
          {rows.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((c) => (
                <td
                  key={c.id}
                  className={cn(
                    'px-4 py-2.5',
                    c.align === 'right' && 'text-right',
                    c.sticky && 'sticky right-0 bg-card',
                    c.className,
                    c.cellClassName,
                  )}
                >
                  {c.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && empty && (
        <div className="grid justify-items-center gap-3 py-12 text-sm text-muted-foreground">
          {empty}
        </div>
      )}
    </div>
  );
}
