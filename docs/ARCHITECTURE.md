# DÖRTLÜ MAFYA — Sistem Mimarisi (ARCHITECTURE)

> **Belge Durumu:** FAZ 0 (Temel Sözleşme — Tek Hakikat Kaynağı)  
> **İlişkili Belgeler:** `PRD.md` · `DATA_MODEL.md` · `PHASES.md` · `AGENT_RULES.md`

---

## 1. Mimari İlkeler

1. **Tek Hakikat Kaynağı ve Tip Güvenliği:** Tüm veri akışı TypeScript ve **Zod** şemalarıyla doğrulanır.
2. **Sunucu Öncelikli Kritik İşlemler (Server-First Mutations):** Puan yazma, iddia mutabakatı, itiraf açılışı, gizli görev atama/doğrulama ve AI çağrıları **yalnızca** Next.js Server Action veya Route Handler içinde çalışır. İstemci (client) yalnızca güvenli okuma ve niyet (intent) gönderimi yapar.
3. **Donanım Dostu Geliştirme (Docker'sız):** Yerel geliştirmede Docker, ağır yerel veritabanı veya gereksiz arka plan servisi **kullanılmaz**. Geliştirme doğrudan **Supabase Cloud** (dev/prod projesi) üzerinde yapılır.
4. **Maliyet ve Kota Bilinci:** Supabase 1 GB Storage kotasını korumak için tüm görseller tarayıcıda WebP olarak sıkıştırılır; ücretsiz katman limitlerine saygılı indeksleme ve sorgu disiplini uygulanır.
5. **Aşamalı Genişletilebilirlik:** Mini Oyun Salonu gibi büyüyecek modüller önce ortak çekirdek/motor (engine), sonra bireysel modüller olarak kurulur.

---

## 2. Teknoloji Yığını (Tech Stack)

| Katman | Teknoloji | Kullanım Amacı |
| :--- | :--- | :--- |
| **Framework (Frontend + BFF)** | Next.js (App Router) + TypeScript | Sayfalar, SSR/RSC, Server Actions, Route Handlers |
| **Stil & UI Bileşenleri** | Tailwind CSS + shadcn/ui + Lucide Icons | Açık / kırık beyaz tema (`#F6F7F9` ana zemin, `#FFFFFF` kart yüzeyi, `#E2E8F0` kenarlık, `#0F172A` metin, `color-scheme: light`) tabanlı, tutarlı ve erişilebilir oyun kulübü arayüzü |
| **Animasyon** | Framer Motion | Yalnızca gerekli yerlerde (çark, kart açılışı, mikro geçişler) |
| **Validasyon** | Zod | İstemci formu, Server Action ve API payload doğrulaması |
| **Veritabanı / Auth / Storage / Realtime** | Supabase Cloud (PostgreSQL) | İlişkisel veri, RLS, oturum yönetimi, dosya depolama, canlı akış |
| **AI Servisi** | Google Gemini API | Yalnızca sunucu tarafında çalışan AI Komiser özellikleri |
| **Dağıtım (Hosting & CI/CD)** | Vercel + GitHub | Otomatik preview ve production deploy |
| **Mobil Deneyim** | PWA (`manifest.webmanifest`, ikonlar, service worker stratejisi) | Android Chrome "Ana ekrana ekle" tam uyumlu mobil deneyim |

---

## 3. Yüksek Seviye Sistem Mimarisi

```mermaid
flowchart TB
    User["Mobil / Masaüstü Kullanıcı (4 Üye - PWA)"]
    subgraph Vercel["Vercel - Next.js App Router"]
        UI["Client Components (Tailwind + shadcn/ui + Framer Motion)"]
        BFF["Server Actions / Route Handlers (Zod + İş Kuralları)"]
        AI["AI Komiser Servisi (GEMINI_API_KEY - Yalnızca Sunucu)"]
    end
    subgraph Supabase["Supabase Cloud"]
        Auth["Supabase Auth (4 Kişilik Beyaz Liste Kilidi)"]
        DB["PostgreSQL + RLS (Merkezi point_transactions, confession_authors)"]
        Storage["Supabase Storage (WebP ≤1200px / ~350KB)"]
        RT["Supabase Realtime (Canlı Akış & Bildirimler)"]
    end

    User --> UI
    UI -->|"Görsel (Tarayıcıda WebP Sıkıştırma)"| Storage
    UI -->|"Niyet / Form"| BFF
    UI -.->|"Realtime Abonelik (RLS Korumalı)"| RT
    BFF --> Auth
    BFF --> DB
    BFF -->|"Gizli/Kritik Yazma (Service Role gerektiğinde)"| DB
    BFF --> AI
    AI -->|"Google Gemini API"| Gemini["Gemini Cloud"]
```

---

## 4. Hedef Klasör Yapısı Sözleşmesi (FAZ 1+)

Bu klasör yapısı FAZ 1'den itibaren uygulanacaktır (FAZ 0'da oluşturulmaz):

```text
/
├── docs/                        # Proje anayasası (PRD, ARCHITECTURE, DATA_MODEL, PHASES, AGENT_RULES)
├── public/                      # PWA manifest, uygulama ikonları, statik varlıklar
├── supabase/
│   └── migrations/              # Sıralı, değiştirilemez SQL migration dosyaları
├── src/
│   ├── app/
│   │   ├── (auth)/              # Giriş ekranları
│   │   ├── (app)/               # Korumalı 5 sekmeli ana uygulama (merkez, oyunlar, arena, kulup, profil)
│   │   ├── api/                 # Route Handlers (AI, webhook, sağlık kontrolü vb.)
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                  # shadcn/ui temel bileşenleri
│   │   ├── layout/              # Mobil alt bar (5 sekme), masaüstü sidebar, header
│   │   └── shared/              # Ortak tepki/yorum, kırmızı çizgi butonu, görsel yükleyici
│   ├── features/                # Modül bazlı özellik klasörleri
│   │   ├── dashboard/
│   │   ├── wheel/
│   │   ├── bets/
│   │   ├── confessions/
│   │   ├── games/               # Ortak oyun motoru + reflex-math, rps-bo3, trivia-emoji
│   │   ├── court/
│   │   ├── memes/
│   │   ├── points/
│   │   ├── secret-missions/
│   │   ├── polls/
│   │   ├── calendar/
│   │   ├── ai-commissar/
│   │   └── profile/
│   ├── lib/
│   │   ├── supabase/            # client.ts, server.ts, admin.ts (server-only!)
│   │   ├── env.ts               # Zod ile ortam değişkeni doğrulaması
│   │   ├── constants.ts         # 4 üye bilgisi, renkler, günlük limitler
│   │   └── image-compress.ts    # Tarayıcı içi WebP sıkıştırma yardımcısı
│   └── types/                   # Ortak TypeScript tipleri ve üretilmiş DB tipleri
├── .env.example
├── .gitignore
└── README.md
```

---

## 5. Güvenlik Prensipleri ve İzolasyon

1. **RLS (Row Level Security) Zorunluluğu:** `public` şemasındaki **her tabloda** RLS açık olmalıdır. RLS'siz tablo bırakmak yasaktır.
2. **4 Kişilik Beyaz Liste Kilidi:** Auth tarafında açık kayıt kapalıdır. Ayrıca `allowed_emails` / `profiles` kontrolüyle 4 yetkili üye dışındaki hiçbir oturum veri okuyamaz veya yazamaz.
3. **Sunucu Taraflı Gizli Anahtar İzolasyonu:**
   - `NEXT_PUBLIC_SUPABASE_URL` ve `NEXT_PUBLIC_SUPABASE_ANON_KEY` istemcide kullanılabilir (RLS korumalı).
   - `SUPABASE_SERVICE_ROLE_KEY` **asla** istemciye gönderilmez; yalnızca `server-only` işaretli `src/lib/supabase/admin.ts` içinde ve sadece zorunlu kritik işlemlerde kullanılır.
   - `GEMINI_API_KEY` **asla** `NEXT_PUBLIC_` öneki almaz ve yalnızca sunucu tarafında çağrılır.
4. **İtiraf Gizliliği (`confession_authors`):** Yazar kimliği ana `confessions` tablosundan ayrı bir `confession_authors` tablosunda tutulur. Bu tablo standart kullanıcı `SELECT` politikalarına **kapalıdır**. Yalnızca itiraf açılış şartı sağlandığında sunucu tarafı kontrollü olarak yazarı açığa çıkarır.
5. **Kırmızı Çizgi (Soft-Hide) Denetimi:** Hakkında içerik açılan üyenin gizleme eylemi yalnızca sunucuda doğrulanır (`subject_id === auth.uid()` veya admin).
6. **Girdi Doğrulama & Rate Limit:** Tüm dış girdiler Zod ile doğrulanır; AI ve oyun bitiş uç noktalarında basit sunucu tarafı hız/kota sınırı uygulanır.

---

## 6. Performans, Storage ve İndeks Stratejisi

### 6.1 Supabase 1 GB Storage Koruma Stratejisi
- Yüklenen tüm görseller istemcide `<canvas>` veya hafif bir kütüphane ile **WebP** formatına dönüştürülür.
- Maksimum uzun kenar: **`1200px`**, hedef kalite: **`0.78–0.82`**, hedef maksimum dosya boyutu: **`~350 KB`**.
- Sunucu / Storage politikası gereksiz büyük ham dosyaları reddeder (ör. 1 MB üstü yükleme engeli).

### 6.2 Veritabanı İndeks Stratejisi
- `point_transactions`: `(user_id, created_at DESC)`, `(season_id, user_id)`, benzersiz `idempotency_key` indeksi.
- `reactions` ve `comments`: `(target_type, target_id)`.
- `activity_logs`: `(created_at DESC)`.
- `confessions`, `court_cases`, `memes`: `(is_hidden, created_at DESC)` — aktif akış sorgularını hızlandırmak için.
- `game_sessions`: `(user_id, game_key, started_at DESC)`.

### 6.3 Mobil ve Paket Disiplini
- **360px – 430px** viewportlarda yatay taşma (overflow-x) olmamalıdır.
- Ağır ve gereksiz npm paketleri eklenmez; küçük yardımcı fonksiyonlar tercih edilir.
- `Framer Motion` yalnızca etkileşimli bileşenlerde (`'use client'`) ve düşük maliyetli `transform`/`opacity` özellikleriyle kullanılır.

---

## 7. Hata Yönetimi ve Gözlemlenebilirlik

- Sunucu aksiyonları kullanıcıya Türkçe ve anlaşılır hata mesajları döndürür; ham stack trace veya veritabanı iç hataları istemciye sızdırılmaz.
- Kritik mutasyonlar `activity_logs` tablosunda özet olay olarak izlenir.
- Ortam değişkenleri `src/lib/env.ts` içinde uygulama ayağa kalkarken Zod ile doğrulanır.
