'use client';

import { CheckIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useId } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { PAGE_SIZES } from './usePagination';

type PaginationProps = {
  page: number;
  pageSize: number;
  total: number;
  pageSizes?: readonly number[];
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

/** 1-based page list with ellipses: [1, '…', 4, 5, 6, '…', 12]. */
function pageItems(page: number, count: number): (number | '…')[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const set = new Set([1, count, page - 1, page, page + 1]);
  const sorted = [...set].filter((n) => n >= 1 && n <= count).sort((a, b) => a - b);
  return sorted.flatMap((n, i) => (i > 0 && n - sorted[i - 1] > 1 ? ['…' as const, n] : [n]));
}

const NAV =
  'grid size-9 place-items-center rounded-[0.5rem] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-primary-600';

export default function Pagination({
  page,
  pageSize,
  total,
  pageSizes = PAGE_SIZES,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) {
  const sizeId = useId();
  const count = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <div className="grid items-center gap-3 text-sm text-muted-foreground sm:grid-cols-[1fr_auto_1fr]">
      <p className="text-xs sm:text-sm" aria-live="polite">
        Showing {from}–{to} of {total} results
      </p>

      <nav aria-label="Pagination" className="flex items-center justify-center gap-1">
        <button
          type="button"
          className={NAV}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Previous page"
        >
          <ChevronLeftIcon className="size-4" aria-hidden="true" />
        </button>
        {pageItems(page, count).map((item, i) =>
          item === '…' ? (
            <span key={`gap-${i}`} aria-hidden="true" className="grid size-9 place-items-center">
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              aria-label={`Page ${item}`}
              aria-current={item === page ? 'page' : undefined}
              onClick={() => onPageChange(item)}
              className={cn(
                'grid size-9 place-items-center rounded-[0.5rem] text-sm font-medium tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-primary-600',
                item === page
                  ? 'bg-brand-ink text-brand-ink-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {item}
            </button>
          ),
        )}
        <button
          type="button"
          className={NAV}
          disabled={page >= count}
          onClick={() => onPageChange(page + 1)}
          aria-label="Next page"
        >
          <ChevronRightIcon className="size-4" aria-hidden="true" />
        </button>
      </nav>

      <div className="flex items-center gap-2 sm:justify-self-end">
        <label htmlFor={sizeId} className="text-xs sm:text-sm">
          Items per page
        </label>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              id={sizeId}
              type="button"
              className="inline-flex h-9 items-center gap-2 rounded-[0.5rem] bg-secondary px-3 text-[13px] font-medium text-foreground tabular-nums outline-none hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary-600"
            >
              {pageSize}
              <ChevronDownIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" side="top" className="min-w-24">
            {pageSizes.map((s) => (
              <DropdownMenuItem key={s} onSelect={() => onPageSizeChange(s)}>
                <CheckIcon className={cn(s !== pageSize && 'invisible')} aria-hidden="true" />
                {s}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
