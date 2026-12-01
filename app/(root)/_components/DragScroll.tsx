'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

type DragScrollProps = React.ComponentProps<'div'>;

/** Horizontal scroller with a hidden scrollbar. Touch scrolls natively; a mouse can drag. */
export default function DragScroll({ className, children, ...props }: DragScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let dragging = false;
    let startX = 0;
    let startLeft = 0;

    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      dragging = true;
      startX = event.clientX;
      startLeft = el.scrollLeft;
      el.dataset.dragging = 'true';
    };
    const onMove = (event: PointerEvent) => {
      if (dragging) el.scrollLeft = startLeft - (event.clientX - startX);
    };
    const onUp = () => {
      dragging = false;
      delete el.dataset.dragging;
    };

    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-slot="drag-scroll"
      className={cn(
        'flex cursor-grab snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] data-[dragging=true]:cursor-grabbing data-[dragging=true]:snap-none data-[dragging=true]:select-none [&::-webkit-scrollbar]:hidden',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
