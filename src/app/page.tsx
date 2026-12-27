import { CLUB_MEMBERS } from "@/lib/constants/members";
import { cn } from "@/lib/utils/cn";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col justify-center px-4 py-12">
      <section className="rounded-2xl border border-white/10 bg-[#121722] p-6 shadow-2xl sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Sistem Hazır
          </span>
          <span className="text-xs font-medium tracking-wider text-slate-400 uppercase">
            FAZ 1
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          DÖRTLÜ MAFYA
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Faz 1 altyapı iskeleti başarıyla kuruldu. Tasarım sistemi, veritabanı
          ve kimlik doğrulama katmanları sonraki fazlarda eklenecektir.
        </p>

        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="mb-3 text-xs font-medium tracking-wider text-slate-400 uppercase">
            Kulüp Üyeleri (4)
          </p>
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {CLUB_MEMBERS.map((member) => (
              <li
                key={member.slug}
                className={cn(
                  "flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium",
                  member.badgeClass,
                )}
              >
                <span
                  className={cn("h-2.5 w-2.5 shrink-0 rounded-full", member.dotClass)}
                  aria-hidden="true"
                />
                <span className="truncate">{member.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
