import type { Metadata } from "next";
import { Archive, Bot, EyeOff, Image as ImageIcon } from "lucide-react";
import { ModuleLockCard, SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Kulüp",
};

export default function KulupPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Kulüp"
        description="İtiraflar, mizah arşivi, kulüp hafızası ve yapay zekâ hakem modülleri."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <ModuleLockCard
          title="İtiraf Odası"
          description="Yazar kimliğinin açılış anına kadar gizlendiği anonim itiraflar ve tahmin oyunu."
          phase="FAZ 12"
          icon={<EyeOff className="h-5 w-5 text-slate-700" aria-hidden="true" />}
        />
        <ModuleLockCard
          title="Meme Fabrikası"
          description="Tarayıcı içi WebP sıkıştırmalı görsel arşivi, etiketleme ve Kırmızı Çizgi koruması."
          phase="FAZ 13"
          icon={<ImageIcon className="h-5 w-5 text-emerald-700" aria-hidden="true" />}
        />
        <ModuleLockCard
          title="Efsane Arşivi"
          description="Kulübün unutulmaz anları, kararları ve sezonluk özet kayıtları."
          phase="FAZ 16"
          icon={<Archive className="h-5 w-5 text-amber-700" aria-hidden="true" />}
        />
        <ModuleLockCard
          title="Yapay Zekâ Hakem"
          description="Sunucu taraflı Google Gemini API ile görev önerisi, mahkeme özeti ve soru üretimi."
          phase="FAZ 18"
          icon={<Bot className="h-5 w-5 text-blue-700" aria-hidden="true" />}
        />
      </div>
    </div>
  );
}
