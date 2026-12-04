import { useState } from 'react';

export const PAGE_SIZES = [10, 25, 50] as const;

/** Client-side paging. `current` is clamped, so shrinking `rows` never strands the page. */
export function usePagination<T>(rows: readonly T[], initialSize: number = PAGE_SIZES[0]) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSizeState] = useState(initialSize);

  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const current = Math.min(page, pageCount);
  const visible = rows.slice((current - 1) * pageSize, current * pageSize);

  return {
    page: current,
    pageSize,
    visible,
    setPage,
    setPageSize: (size: number) => {
      setPageSizeState(size);
      setPage(1);
    },
    firstPage: () => setPage(1),
  };
}
