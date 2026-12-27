"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame } from "lucide-react";
import { NavIcon } from "@/components/layout/nav-icon";
import { LogoutButton } from "@/components/modules/logout-button";
import { Avatar, Badge } from "@/components/ui";
import type { CurrentMemberProfile } from "@/lib/auth/session";
import { NAV_ITEMS } from "@/lib/constants/navigation";
import { cn } from "@/lib/utils/cn";

export function DesktopSidebar({ member }: { member: CurrentMemberProfile }) {
  const pathname = usePathname();
  const roleLabel = member.role === "owner" ? "Kurucu" : "Üye";

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border-subtle bg-white lg:flex">
      <div className="flex h-16 items-center gap-3 border-b border-border-subtle px-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-xs">
          <Flame className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-bold tracking-wider text-text-primary">
            DÖRTLÜ MAFYA
          </p>
          <p className="text-[11px] font-medium text-text-muted">
            Özel Oyun Kulübü
          </p>
        </div>
      </div>

      <nav aria-label="Ana navigasyon" className="flex-1 space-y-1 p-3">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none",
                isActive
                  ? "bg-slate-900 text-white shadow-xs"
                  : "text-text-secondary hover:bg-surface-elevated hover:text-text-primary",
              )}
            >
              <NavIcon
                name={item.icon}
                className={cn(
                  "h-5 w-5 shrink-0",
                  isActive ? "text-white" : "text-text-muted",
                )}
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Aktif Üye Bilgisi ve Çıkış */}
      <div className="space-y-3 border-t border-border-subtle p-4">
        <div className="flex items-center gap-3">
          <Avatar
            name={member.display_name}
            src={member.avatar_url}
            memberSlug={member.member_slug}
            size="md"
            status="online"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-sm font-semibold text-text-primary">
              {member.display_name}
            </p>
            <div className="mt-0.5 flex items-center gap-1.5">
              <Badge
                variant={member.role === "owner" ? "warning" : "member"}
                memberSlug={member.member_slug}
                className="px-2 py-0 text-[10px]"
              >
                {roleLabel}
              </Badge>
            </div>
          </div>
        </div>
        <LogoutButton
          variant="outline"
          className="w-full justify-center text-text-secondary hover:border-red-200 hover:bg-red-50 hover:text-red-700"
        />
      </div>
    </aside>
  );
}
