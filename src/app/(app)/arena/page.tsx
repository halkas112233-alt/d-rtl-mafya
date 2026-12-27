import type { Metadata } from "next";
import { Scale, Swords } from "lucide-react";
import { ModuleLockCard, SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Arena",
};

export default function ArenaPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Arena"
        description="Kulüp içi iddialar ve resmi sicil / mahkeme dosyaları bu alanda yürütülür."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <ModuleLockCard
          title="İddia Masası"
          description="İddia açma, puan ortaya koyma ve en az 2/3 üye mutabakatıyla sonuç kesinleştirme."
          phase="FAZ 11"
          icon={<Swords className="h-5 w-5 text-amber-700" aria-hidden="true" />}
        />
        <ModuleLockCard
          title="Sicil & Mahkeme Salonu"
          description="Olay kaydı, delil ekleme, savunma, üye oylaması ve Kırmızı Çizgi gizleme hakkı."
          phase="FAZ 14"
          icon={<Scale className="h-5 w-5 text-red-700" aria-hidden="true" />}
        />
      </div>
    </div>
  );
}
