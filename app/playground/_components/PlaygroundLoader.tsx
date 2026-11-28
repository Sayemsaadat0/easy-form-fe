'use client';

import dynamic from 'next/dynamic';

// The board reads localStorage and measures the viewport, so it renders client-only.
const Board = dynamic(() => import('./Board'), {
  ssr: false,
  loading: () => <div className="h-dvh w-full bg-muted/40" aria-busy="true" />,
});

export default function PlaygroundLoader() {
  return <Board />;
}
