import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { SITE_NAME } from '@/lib/site';

type LogoProps = {
  className?: string;
  /** Render the logo in white, for dark or image backgrounds. */
  light?: boolean;
};

export default function Logo({ className, light = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${SITE_NAME} home`}
      className={cn('inline-flex items-center', className)}
    >
      <Image
        src="/logo2.png"
        alt={SITE_NAME}
        width={864}
        height={289}
        priority
        className={cn('-ml-2 h-14 w-auto transition-[filter]', light ? 'invert' : 'dark:invert')}
      />
    </Link>
  );
}
