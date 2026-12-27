import type { Metadata } from "next";
import { Dices, Gamepad2, HelpCircle } from "lucide-react";
import { ModuleLockCard, SectionHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Oyunlar",
};

export default function OyunlarPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Oyunlar"
        description="Kader Çarkı, bilgi yarışmaları ve mini oyun salonu burada toplanır."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ModuleLockCard
          title="Kader Çarkı"
          description="Görev havuzu, son 3 tur tekrar engeli ve en az 1 diğer üye doğrulamasıyla puanlanan kulüp çarkı."
          phase="FAZ 7"
          icon={<Dices className="h-5 w-5 text-slate-700" aria-hidden="true" />}
        />
        <ModuleLockCard
          title="Kim Daha İyi Tanıyor?"
          description="4 üyenin birbirini ne kadar tanıdığını ölçen tur bazlı kulüp içi tahmin oyunu."
          phase="FAZ 8"
          icon={<HelpCircle className="h-5 w-5 text-blue-700" aria-hidden="true" />}
        />
        <ModuleLockCard
          title="Mini Oyun Salonu"
          description="Refleks & Hızlı Matematik, Taş-Kağıt-Makas 3'lü Seri ve Emoji / Genel Kültür Yarışması."
          phase="FAZ 9-10"
          icon={<Gamepad2 className="h-5 w-5 text-emerald-700" aria-hidden="true" />}
        />
      </div>
    </div>
  );
}
