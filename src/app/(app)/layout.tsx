import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout";
import { getCurrentMemberProfile } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const member = await getCurrentMemberProfile();

  if (!member) {
    redirect("/login");
  }

  return <AppShell member={member}>{children}</AppShell>;
}
