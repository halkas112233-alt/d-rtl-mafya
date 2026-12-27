import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { DesignSystemPreview } from "@/components/modules/design-system-preview";
import {
  Avatar,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  SectionHeader,
} from "@/components/ui";
import { getCurrentMemberProfile } from "@/lib/auth/session";
import { CLUB_MEMBERS } from "@/lib/constants/members";
import { NAV_ITEMS } from "@/lib/constants/navigation";

export default async function MerkezPage() {
  const member = await getCurrentMemberProfile();
  const sectionLinks = NAV_ITEMS.filter((item) => item.href !== "/");

  return (
    <div className="space-y-8">
      {/* Kulüp kimlik vitrini */}
      <section className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-[var(--shadow-card)] sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent" className="gap-1.5">
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                Özel Oyun Kulübü
              </Badge>
              <Badge variant="default" className="font-mono tabular-nums">
                4 Üye · Kapalı Sistem
              </Badge>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              {member
                ? `Hoş geldin, ${member.display_name}`
                : "DÖRTLÜ MAFYA"}
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
              Oturumun doğrulandı. Detaylı Ana Merkez akışı ve profil düzenleme
              özellikleri FAZ 5 kapsamında açılacaktır.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Kulüp üyesi imza rengi önizlemesi */}
      <section className="space-y-4">
        <SectionHeader
          title="Kulüp Kadrosu"
          description="Her üyenin arayüz genelinde sabitlenen imza rengi ve kimlik kartı."
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CLUB_MEMBERS.map((clubMember) => (
            <Card key={clubMember.slug} memberAccent={clubMember.slug}>
              <CardHeader className="flex-row items-center gap-3 p-4">
                <Avatar
                  name={clubMember.name}
                  memberSlug={clubMember.slug}
                  size="md"
                />
                <div className="min-w-0">
                  <CardTitle className="truncate">{clubMember.name}</CardTitle>
                  <p className="truncate text-xs text-text-secondary">
                    {clubMember.colorName}
                  </p>
                </div>
              </CardHeader>
              <CardContent className="flex items-center justify-between px-4 pb-4">
                <Badge variant="member" memberSlug={clubMember.slug}>
                  @{clubMember.slug}
                </Badge>
                <span className="font-mono text-xs text-text-muted tabular-nums">
                  {clubMember.hex}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Tasarım Sistemi Doğrulama (Çalışan Modal + Toast) */}
      <section className="space-y-4">
        <DesignSystemPreview />
      </section>

      {/* Modül Sekmeleri Özeti */}
      <section className="space-y-4">
        <SectionHeader
          title="Uygulama Bölümleri"
          description="Tüm modüller 5 ana sekme altında gruplanmıştır."
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {sectionLinks.map((section) => (
            <Link
              key={section.id}
              href={section.href}
              className="group rounded-2xl focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
            >
              <Card interactive className="h-full">
                <CardHeader className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle>{section.label}</CardTitle>
                    <ArrowRight
                      className="h-4 w-4 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-text-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <CardDescription className="text-xs">
                    {section.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
