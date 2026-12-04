'use client';

import { CalendarIcon, XIcon } from 'lucide-react';
import { useState } from 'react';
import type { DateRange } from 'react-day-picker';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

const fmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });

function label(range: DateRange | undefined): string {
  if (!range?.from) return 'Date range';
  if (!range.to) return fmt.format(range.from);
  return `${fmt.format(range.from)} – ${fmt.format(range.to)}`;
}

type DateRangeFilterProps = {
  value: DateRange | undefined;
  onChange: (range: DateRange | undefined) => void;
  className?: string;
};

export default function DateRangeFilter({ value, onChange, className }: DateRangeFilterProps) {
  const [open, setOpen] = useState(false);
  const active = Boolean(value?.from);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(
            'inline-flex items-center gap-2 text-sm font-medium outline-none',
            className,
          )}
        >
          <CalendarIcon className="size-4 text-muted-foreground" aria-hidden="true" />
          {label(value)}
          {active && (
            <span
              role="button"
              tabIndex={0}
              aria-label="Clear date range"
              onClick={(e) => {
                e.stopPropagation();
                onChange(undefined);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  e.stopPropagation();
                  onChange(undefined);
                }
              }}
              className="grid size-5 place-items-center rounded-full bg-muted hover:bg-muted/70"
            >
              <XIcon className="size-3" aria-hidden="true" />
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-auto rounded-[0.75rem] p-2">
        <Calendar
          className="[--cell-radius:0.375rem]"
          mode="range"
          numberOfMonths={1}
          selected={value}
          onSelect={onChange}
          defaultMonth={value?.from ?? new Date(2026, 5, 1)}
        />
      </PopoverContent>
    </Popover>
  );
}
