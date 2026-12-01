import { SECTION_TITLE } from '@/lib/title';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  eyebrow?: string;
  /** A string, or two lines that always render on separate rows. */
  title: string | readonly [string, string];
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  titleClassName?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'mx-auto items-center text-center' : 'items-start',
        className,
      )}
    >
      {eyebrow && (
        <p className="rounded-full bg-primary-100 px-3 py-1 font-mono text-xs text-primary-900 uppercase dark:bg-primary-950 dark:text-primary-200">
          {eyebrow}
        </p>
      )}
      <h2 className={cn(SECTION_TITLE, 'text-balance', titleClassName)}>
        {typeof title === 'string'
          ? title
          : title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
      </h2>
      {description && (
        <p className="max-w-2xl text-base text-pretty text-muted-foreground md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
