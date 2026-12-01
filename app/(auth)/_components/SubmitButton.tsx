import { Loader2Icon } from 'lucide-react';

type SubmitButtonProps = {
  loading: boolean;
  children: React.ReactNode;
};

export default function SubmitButton({ loading, children }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand-ink px-6 font-mono text-sm font-medium text-brand-ink-foreground uppercase transition-colors outline-none hover:bg-brand-ink/90 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {loading && <Loader2Icon className="size-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
