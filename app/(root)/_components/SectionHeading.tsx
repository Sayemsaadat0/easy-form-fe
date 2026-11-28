import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex max-w-2xl flex-col gap-4',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      <p className="font-mono text-xs text-muted-foreground uppercase">{eyebrow}</p>
      <h2 className="text-3xl leading-tight font-medium tracking-tight text-balance md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="text-base text-pretty text-muted-foreground md:text-lg">{description}</p>
      )}
    </div>
  );
}
