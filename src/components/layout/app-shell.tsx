import { DesktopSidebar } from "@/components/layout/desktop-sidebar";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { TopHeader } from "@/components/layout/top-header";
import type { CurrentMemberProfile } from "@/lib/auth/session";

export function AppShell({
  member,
  children,
}: {
  member: CurrentMemberProfile;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-canvas text-text-primary">
      <DesktopSidebar member={member} />
      <div className="flex min-h-screen flex-col lg:pl-64">
        <TopHeader member={member} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-24 lg:px-8 lg:pt-8 lg:pb-10">
          {children}
        </main>
      </div>
      <MobileBottomNav />
    </div>
  );
}
