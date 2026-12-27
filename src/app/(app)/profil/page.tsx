import type { Metadata } from "next";
import { Award, KeyRound, Trophy } from "lucide-react";
import { LogoutButton } from "@/components/modules/logout-button";
import {
  Avatar,
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  ModuleLockCard,
  SectionHeader,
} from "@/components/ui";
import { getCurrentMemberProfile } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Profil",
};

export default async function ProfilPage() {
  const member = await getCurrentMemberProfile();

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Profil"
        description="Aktif kulüp kimliğin, liderlik sıralaması, gizli görevler ve ödüller."
      />

      {member ? (
        <Card memberAccent={member.member_slug}>
          <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Avatar
                name={member.display_name}
                src={member.avatar_url}
                memberSlug={member.member_slug}
                size="lg"
                status="online"
              />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <CardTitle className="text-xl">{member.display_name}</CardTitle>
                  <Badge variant={member.role === "owner" ? "warning" : "accent"}>
                    {member.role === "owner" ? "Kurucu" : "Üye"}
                  </Badge>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="member" memberSlug={member.member_slug}>
                    @{member.member_slug}
                  </Badge>
                  <span className="font-mono text-xs text-text-muted tabular-nums">
                    {member.accent_color}
                  </span>
                </div>
              </div>
            </div>

            <LogoutButton
              variant="danger"
              size="md"
              className="w-full sm:w-auto"
            />
          </CardHeader>
          <CardContent>
            <p className="text-xs text-text-muted">
              Lakap, biyografi ve avatar düzenleme özellikleri FAZ 5 kapsamında
              açılacaktır.
            </p>
          </CardContent>
        </Card>
      ) : null}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ModuleLockCard
          title="İtibar & Liderlik"
          description="Değişmez puan defteri (point_transactions), sezon sıralaması ve günlük tavan takibi."
          phase="FAZ 6"
          icon={<Trophy className="h-5 w-5 text-amber-700" aria-hidden="true" />}
        />
        <ModuleLockCard
          title="Gizli Görevler"
          description="Yalnızca atanan üyenin görebildiği kişiye özel haftalık/günlük görevler."
          phase="FAZ 15"
          icon={<KeyRound className="h-5 w-5 text-slate-700" aria-hidden="true" />}
        />
        <ModuleLockCard
          title="Haftalık Ödüller"
          description="Rozet vitrini, seri başarımları ve haftalık kulüp değerlendirmeleri."
          phase="FAZ 19"
          icon={<Award className="h-5 w-5 text-emerald-700" aria-hidden="true" />}
        />
      </div>
    </div>
  );
}
