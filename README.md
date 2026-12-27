# DÖRTLÜ MAFYA

4 kişilik kapalı arkadaş kulübü için tasarlanmış; mobil öncelikli (PWA), koyu tema tabanlı özel **oyun kulübü ve rekabet platformu**.

> **Mevcut Durum:** `FAZ 1` — Next.js Proje İskeleti ve Geliştirme Altyapısı kuruldu.

---

## Kulüp Üyeleri (v1.0)

| Üye | Slug | İmza Rengi |
| :--- | :--- | :--- |
| **Mert** | `mert` | `#EF4444` (Yakut Kırmızısı) |
| **Emirhan** | `emirhan` | `#F59E0B` (Kehribar Altını) |
| **Mustafa** | `mustafa` | `#3B82F6` (Safir Mavisi) |
| **Hamza** | `hamza` | `#10B981` (Zümrüt Yeşili) |

---

## Proje Anayasası (`docs/`)

Geliştirmeye başlamadan önce aşağıdaki 5 temel belge referans alınır:

- [docs/PRD.md](docs/PRD.md) — Ürün gereksinimleri, 13 modül, iş kuralları ve açık kararlar
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Teknoloji yığını, güvenlik, Docker'sız mimari ve klasör sözleşmesi
- [docs/DATA_MODEL.md](docs/DATA_MODEL.md) — İlişkisel Supabase şeması, merkezi puan defteri (`point_transactions`), `confession_authors` gizliliği ve RLS prensipleri
- [docs/PHASES.md](docs/PHASES.md) — FAZ 0 – FAZ 22 geliştirme yol haritası ve kabul kriterleri
- [docs/AGENT_RULES.md](docs/AGENT_RULES.md) — Kodlama ajanlarının uyması gereken kesin kurallar ve 8 maddelik bitiş raporu formatı

---

## Hedef Teknoloji Yığını

- **Frontend + BFF:** Next.js (App Router) + TypeScript
- **UI:** Tailwind CSS + shadcn/ui + Lucide Icons + Framer Motion
- **Validasyon:** Zod
- **Veritabanı / Auth / Storage / Realtime:** Supabase Cloud (Docker'sız)
- **AI:** Google Gemini API (yalnızca sunucu tarafı)
- **Yayınlama:** Vercel + GitHub (Android Chrome PWA uyumlu)

---

## Faz Takip Tablosu

| Faz | Adı | Durum |
| :---: | :--- | :---: |
| **FAZ 0** | Ürün Keşfi, Karar Kaydı ve Proje Anayasası | ✅ Tamamlandı |
| **FAZ 1** | Proje İskeleti ve Geliştirme Altyapısı | 🟡 İncelemede |
| **FAZ 2** | Supabase Bağlantısı, Temel Şema ve RLS | ⚪ Bekliyor |
| **FAZ 3** | Kimlik Doğrulama (Auth) ve Beyaz Liste Kilidi | ⚪ Bekliyor |
| **FAZ 4** | Tasarım Sistemi ve Uygulama Kabuğu (Shell) | ⚪ Bekliyor |
| **FAZ 5** | Puan Ekonomisi Motoru ve Liderlik Tablosu | ⚪ Bekliyor |
| **FAZ 6** | Ortak Etkileşim Katmanı ve Kırmızı Çizgi | ⚪ Bekliyor |
| **FAZ 7** | Merkez (Dashboard) ve Canlı Akış | ⚪ Bekliyor |
| **FAZ 8** | Kader Çarkı | ⚪ Bekliyor |
| **FAZ 9** | İddia Masası | ⚪ Bekliyor |
| **FAZ 10** | İtiraf Odası | ⚪ Bekliyor |
| **FAZ 11** | Sicil & Mahkeme | ⚪ Bekliyor |
| **FAZ 12** | Görsel Sıkıştırma (WebP) ve Meme & Galeri | ⚪ Bekliyor |
| **FAZ 13** | Mini Oyun Motoru Çekirdeği | ⚪ Bekliyor |
| **FAZ 14** | Mini Oyun 1: Refleks & Hızlı Matematik | ⚪ Bekliyor |
| **FAZ 15** | Mini Oyun 2: Taş-Kağıt-Makas 3'lü Seri | ⚪ Bekliyor |
| **FAZ 16** | Mini Oyun 3: Emoji / Genel Kültür Yarışması | ⚪ Bekliyor |
| **FAZ 17** | Anketler & Kararlar + Kulüp Takvimi | ⚪ Bekliyor |
| **FAZ 18** | Gizli Görevler | ⚪ Bekliyor |
| **FAZ 19** | AI Komiser Entegrasyonu (Gemini API) | ⚪ Bekliyor |
| **FAZ 20** | Profil, Bildirimler ve Kırmızı Çizgi Merkezi | ⚪ Bekliyor |
| **FAZ 21** | PWA, Mobil Optimizasyon ve Güvenlik Sertleştirme | ⚪ Bekliyor |
| **FAZ 22** | Üretim Yayını (Vercel) ve v1.0 Kapanış | ⚪ Bekliyor |

---

## Kurulum

```bash
npm install
npm run dev
```

Ortam değişkeni şablonu için [`.env.example`](.env.example) dosyasına bakabilirsiniz. Doğrulama komutları:

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```
