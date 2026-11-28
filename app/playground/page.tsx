import type { Metadata } from 'next';
import PlaygroundLoader from './_components/PlaygroundLoader';

export const metadata: Metadata = {
  title: 'Playground | Easy Form',
  description: 'An infinite whiteboard with zoom and text.',
};

export default function PlaygroundPage() {
  return <PlaygroundLoader />;
}
