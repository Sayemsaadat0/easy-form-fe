import Image from 'next/image';
import { cn } from '@/lib/utils';
import { SITE_NAME } from '@/lib/site';

type LogoMarkProps = {
  className?: string;
  /** Render the mark in white, for dark backgrounds. */
  light?: boolean;
  /** Hide from assistive tech when a text label sits beside it. */
  decorative?: boolean;
};

/** The square icon without the wordmark. Transparent PNG, black by default. */
export default function LogoMark({ className, light = false, decorative = false }: LogoMarkProps) {
  return (
    <Image
      src="/icon.png"
      alt={decorative ? '' : SITE_NAME}
      width={309}
      height={309}
      className={cn('size-8 object-contain', light ? 'invert' : 'dark:invert', className)}
    />
  );
}
