"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame } from "lucide-react";
import { LogoutButton } from "@/components/modules/logout-button";
import { Avatar, Badge } from "@/components/ui";
import type { CurrentMemberProfile } from "@/lib/auth/session";
import { getNavItemByPath } from "@/lib/constants/navigation";

export function TopHeader({ member }: { member: CurrentMemberProfile }) {
  const pathname = usePathname();
  const current = getNavItemByPath(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border-subtle bg-white/90 px-4 backdrop-blur-md lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <Link
          href="/"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white transition-colors hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none lg:hidden"
          aria-label="DÖRTLÜ MAFYA Merkez"
        >
          <Flame className="h-5 w-5" aria-hidden="true" />
        </Link>
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-bold tracking-wide text-text-primary lg:text-base">
            {current.label}
          </p>
          <p className="truncate text-xs text-text-muted">
            {current.description}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Link
          href="/profil"
          className="flex items-center gap-2 rounded-full border border-border-subtle bg-surface py-0.5 pr-2.5 pl-1 transition-colors hover:border-border-strong focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none sm:pr-3"
        >
          <Avatar
            name={member.display_name}
            src={member.avatar_url}
            memberSlug={member.member_slug}
            size="sm"
          />
          <span className="hidden text-xs font-medium text-text-primary sm:inline">
            {member.display_name}
          </span>
        </Link>
        <Badge
          variant="default"
          className="hidden font-mono tabular-nums md:inline-flex"
        >
          FAZ 4.5
        </Badge>
        <LogoutButton
          iconOnly
          variant="ghost"
          className="text-text-secondary hover:bg-red-50 hover:text-red-700 lg:hidden"
        />
      </div>
    </header>
  );
}
