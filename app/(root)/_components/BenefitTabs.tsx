'use client';

import { useId, useRef, useState } from 'react';
import { CheckIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export type BenefitItem = {
  title: string;
  text: string;
  points: readonly string[];
  /** Backdrop colour of the preview panel while this benefit is active. */
  backdrop: string;
  visual: React.ReactNode;
};

/** Vertical tab list on the left and a matching preview panel on the right. */
export default function BenefitTabs({ items }: { items: readonly BenefitItem[] }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number) => {
    const next = (index + items.length) % items.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      select(index + 1);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      select(index - 1);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[5fr_7fr] lg:gap-10">
      <div role="tablist" aria-orientation="vertical" className="flex flex-col gap-2">
        {items.map((item, index) => {
          const isActive = index === active;
          return (
            <button
              key={item.title}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${index}`}
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${index}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                'rounded-3xl p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 motion-reduce:transition-none sm:p-6',
                isActive ? 'bg-card shadow-sm' : 'text-muted-foreground hover:bg-card/60',
              )}
            >
              <span className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className={cn(
                    'grid size-8 shrink-0 place-items-center rounded-full font-mono text-xs transition-colors motion-reduce:transition-none',
                    isActive ? 'bg-brand-ink text-brand-ink-foreground' : 'bg-card',
                  )}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span
                  className={cn(
                    'text-lg font-medium tracking-tight lg:text-xl',
                    isActive && 'text-card-foreground',
                  )}
                >
                  {item.title}
                </span>
              </span>

              <span
                className={cn(
                  'grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none',
                  isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                )}
              >
                <span className="overflow-hidden">
                  <span className="grid gap-4 pt-4 pl-12 text-card-foreground">
                    <span className="block text-base text-pretty text-muted-foreground">
                      {item.text}
                    </span>
                    <span className="grid gap-2.5">
                      {item.points.map((point) => (
                        <span key={point} className="flex items-center gap-2.5 text-sm font-medium">
                          <span className="grid size-5 place-items-center rounded-full bg-brand-lime text-brand-lime-foreground">
                            <CheckIcon className="size-3" aria-hidden="true" />
                          </span>
                          {point}
                        </span>
                      ))}
                    </span>
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        className={cn(
          'grid min-h-[26rem] rounded-3xl p-6 transition-colors duration-500 motion-reduce:transition-none sm:p-10 lg:min-h-[30rem] lg:p-14',
          items[active].backdrop,
        )}
      >
        {items.map((item, index) => (
          <div
            key={item.title}
            role="tabpanel"
            id={`${baseId}-panel-${index}`}
            aria-labelledby={`${baseId}-tab-${index}`}
            hidden={index !== active}
            className="col-start-1 row-start-1 w-full max-w-md place-self-center motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500"
          >
            {item.visual}
          </div>
        ))}
      </div>
    </div>
  );
}
