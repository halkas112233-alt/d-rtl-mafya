import type { Metadata } from "next";
import { Flame, ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/modules/login-form";
import { Badge, Card } from "@/components/ui";
import { getSafeRedirectPath } from "@/lib/auth/safe-redirect";
import {
  getPublicSupabaseConfig,
  getServerSupabaseAdminConfig,
} from "@/lib/env";

export const metadata: Metadata = {
  title: "Giriş Yap",
};

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  const nextPath = getSafeRedirectPath(params.next, "/");
  const setupIncomplete =
    !getPublicSupabaseConfig().configured ||
    !getServerSupabaseAdminConfig().configured;

  return (
    <main className="flex min-h-dvh w-full items-center justify-center overflow-x-hidden bg-canvas px-4 py-6">
      <div className="w-full max-w-md space-y-5">
        <header className="flex flex-col items-center space-y-2.5 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
            <Flame className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h1 className="font-display text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
              DÖRTLÜ MAFYA
            </h1>
            <p className="text-sm text-text-secondary">
              4 kişilik kapalı oyun kulübüne giriş yap
            </p>
          </div>
          <Badge variant="success" className="gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Yalnızca yetkili üyeler
          </Badge>
        </header>

        <Card className="p-5 sm:p-6">
          <LoginForm nextPath={nextPath} setupIncomplete={setupIncomplete} />
        </Card>
      </div>
    </main>
  );
}
