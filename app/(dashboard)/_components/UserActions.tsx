'use client';

import { CopyIcon, MailIcon, MoreHorizontalIcon, Trash2Icon } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { DashboardUser } from '@/lib/dashboard/data';

type UserActionsProps = {
  user: DashboardUser;
  onRemove: (id: string) => void;
};

export default function UserActions({ user, onRemove }: UserActionsProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`Actions for ${user.name}`}
          className="grid size-8 place-items-center rounded-[0.5rem] text-muted-foreground transition-colors outline-none hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary-600 data-[state=open]:bg-brand-ink data-[state=open]:text-brand-ink-foreground"
        >
          <MoreHorizontalIcon className="size-4" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-48">
        <DropdownMenuItem asChild>
          <a href={`mailto:${user.email}`}>
            <MailIcon aria-hidden="true" />
            Email user
          </a>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => void navigator.clipboard?.writeText(user.email)}>
          <CopyIcon aria-hidden="true" />
          Copy email
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={() => onRemove(user.id)}
          className="text-destructive data-[highlighted]:bg-destructive/10 [&_svg]:text-destructive"
        >
          <Trash2Icon aria-hidden="true" />
          Remove user
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
