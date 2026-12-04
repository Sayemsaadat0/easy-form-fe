'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

type ScrollRowProps = {
  children: React.ReactNode;
  /** Drift and slide to the right instead of the left. */
  reverse?: boolean;
  /** Seconds for one full drift loop. */
  duration?: number;
};

/**
 * A horizontal strip that drifts on its own and also slides sideways as the page scrolls past.
 * The CSS drift runs on the inner strip and GSAP moves the outer track, so the two add together.
 * With reduced motion it stays still and can be scrolled by hand.
 */
export default function ScrollRow({ children, reverse = false, duration = 70 }: ScrollRowProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const travel = () => wrapper.clientWidth * 0.25;
      const direction = reverse ? 1 : -1;
      gsap.fromTo(
        track,
        { x: () => -direction * travel() },
        {
          x: () => direction * travel(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, [reverse]);

  return (
    <div ref={wrapperRef} className="group fade-x overflow-hidden motion-reduce:overflow-x-auto">
      <div ref={trackRef} className="w-max will-change-transform">
        <div
          style={{ '--drift-duration': `${duration}s` } as React.CSSProperties}
          className={cn(
            'flex w-max group-hover:[animation-play-state:paused] motion-reduce:animate-none',
            reverse ? 'animate-drift-reverse' : 'animate-drift',
          )}
        >
          {[0, 1, 2].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy > 0 || undefined}
              className={cn(
                'flex shrink-0 gap-4 pr-4 lg:gap-5 lg:pr-5',
                copy > 0 && 'motion-reduce:hidden',
              )}
            >
              {children}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
