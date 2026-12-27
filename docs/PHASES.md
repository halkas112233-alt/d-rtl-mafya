# DÖRTLÜ MAFYA — Geliştirme Fazları Yol Haritası (PHASES)

> **Belge Durumu:** FAZ 0 (FAZ 0 – FAZ 22 tam yol haritası)  
> **Kural:** Her faz sonunda `AGENT_RULES.md` içindeki 8 maddelik rapor verilir ve kullanıcı onayı olmadan bir sonraki faza geçilmez.  
> **İlişkili Belgeler:** `PRD.md` · `ARCHITECTURE.md` · `DATA_MODEL.md` · `AGENT_RULES.md`

---

## Özet Faz Tablosu

| Faz | Faz Adı | Bağımlılık | Ana Kapsam / Teslimat | Durum |
| :---: | :--- | :---: | :--- | :---: |
| **FAZ 0** | Ürün Keşfi, Karar Kaydı ve Proje Anayasası | — | `docs/` (5 belge), `README.md`, `.gitignore`, `.env.example` | ✅ Tamamlandı |
| **FAZ 1** | Proje İskeleti ve Geliştirme Altyapısı | FAZ 0 | Next.js App Router, TS, Tailwind, ESLint, Vitest, Zod, `env.ts` | ✅ Tamamlandı |
| **FAZ 2** | Tasarım Sistemi ve Uygulama Kabuğu (App Shell) | FAZ 1 | Tailwind v4 `@theme` tokenları, ortak UI bileşenleri, 5 sekmeli mobil/masaüstü kabuk | ✅ Tamamlandı |
| **FAZ 3** | Supabase Bağlantısı ve Çekirdek Veritabanı Altyapısı | FAZ 2 | `@supabase/ssr`, `0001_core_schema.sql`, `0002_core_rls_and_auth_lock.sql`, seed ve `/api/health/db` | ✅ Tamamlandı |
| **FAZ 4** | Kimlik Doğrulama ve 4 Kişilik Kapalı Kulüp Kilidi | FAZ 3 | `/login` (üye kartı + şifre), `middleware.ts`, `signInWithMember`, `signOutAction`, defense-in-depth | 🟡 İncelemede |
| **FAZ 5** | Puan Ekonomisi Motoru ve Liderlik Tablosu | FAZ 2, 4 | Sunucu taraflı ledger servisi, `idempotency_key`, günlük tavan, rozetler, sıralama | ⚪ Bekliyor |
| **FAZ 6** | Ortak Etkileşim Katmanı ve Kırmızı Çizgi | FAZ 2, 4 | Ortak tepki (`reactions`), yorum (`comments`), aktivite akışı, gizleme bileşeni | ⚪ Bekliyor |
| **FAZ 7** | Merkez (Dashboard) ve Canlı Akış | FAZ 5, 6 | Canlı özet kartları, hızlı aksiyonlar, Realtime `activity_logs` | ⚪ Bekliyor |
| **FAZ 8** | Kader Çarkı | FAZ 5, 6 | Görev havuzu, son 3 tur tekrar engeli, en az 1 diğer üye doğrulama | ⚪ Bekliyor |
| **FAZ 9** | İddia Masası | FAZ 5, 6 | İddia açma/katılım, 2/3 üye mutabakatı ile atomik sonuçlandırma | ⚪ Bekliyor |
| **FAZ 10** | İtiraf Odası | FAZ 5, 6 | Anonim gönderim, gizli `confession_authors`, tahmin oyunu, açılış, Kırmızı Çizgi | ⚪ Bekliyor |
| **FAZ 11** | Sicil & Mahkeme | FAZ 5, 6 | Dosya açma, savunma, oylama, ceza puanı, Kırmızı Çizgi gizleme | ⚪ Bekliyor |
| **FAZ 12** | Görsel Sıkıştırma (WebP) ve Meme & Galeri | FAZ 6, 11 | Tarayıcı içi WebP sıkıştırma (≤1200px / ~350KB), galeri, etiket, Kırmızı Çizgi | ⚪ Bekliyor |
| **FAZ 13** | Mini Oyun Motoru Çekirdeği | FAZ 5 | Ortak oyun oturumu (`game_sessions`), skor doğrulama, anti-cheat, günlük tavan | ⚪ Bekliyor |
| **FAZ 14** | Mini Oyun 1: Refleks & Hızlı Matematik | FAZ 13 | `reflex_math` oyunu, süre/skor kaydı, puan aktarımı | ⚪ Bekliyor |
| **FAZ 15** | Mini Oyun 2: Taş-Kağıt-Makas 3'lü Seri | FAZ 13 | `rps_bo3` oyunu, 3'lü seri akışı, puan aktarımı | ⚪ Bekliyor |
| **FAZ 16** | Mini Oyun 3: Emoji / Genel Kültür Yarışması | FAZ 13 | `trivia_emoji` oyunu, soru havuzu, puan aktarımı | ⚪ Bekliyor |
| **FAZ 17** | Anketler & Kararlar + Kulüp Takvimi | FAZ 6 | Anket oluşturma/oylama, etkinlik takvimi ve RSVP takibi | ⚪ Bekliyor |
| **FAZ 18** | Gizli Görevler | FAZ 5, 6 | Kişiye özel görev atama, RLS gizliliği, kanıt ve doğrulama | ⚪ Bekliyor |
| **FAZ 19** | AI Komiser Entegrasyonu (Gemini API) | FAZ 8, 11, 16, 18 | Sunucu taraflı Gemini API: görev önerisi, mahkeme özeti, trivia üretimi, `ai_logs` | ⚪ Bekliyor |
| **FAZ 20** | Profil, Bildirimler ve Kırmızı Çizgi Merkezi | FAZ 5, 10, 11, 12 | Kişisel istatistikler, bildirim kutusu, gizlenen içerikleri yönetme | ⚪ Bekliyor |
| **FAZ 21** | PWA, Mobil Optimizasyon ve Güvenlik Sertleştirme | FAZ 7–20 | Manifest/ikonlar, Android Chrome testleri, RLS/auth denetimi, performans | ⚪ Bekliyor |
| **FAZ 22** | Üretim Yayını (Vercel) ve v1.0 Kapanış | FAZ 21 | Prod ortam değişkenleri, domain/deploy, duman testleri, yedekleme notları | ⚪ Bekliyor |

---

## Kritik Faz Kabul Kriterleri (Öne Çıkanlar)

- **FAZ 0:** 8 dosya tam ve tutarlı; uygulama kodu/paket kurulumu yok.
- **FAZ 1:** `npm run build` ve `npm run lint` temiz geçer; `env.ts` eksik değişkenlerde anlaşılır hata verir.
- **FAZ 2:** Tüm çekirdek tablolarda RLS açık; `point_transactions` üzerinde `UPDATE`/`DELETE` engelli.
- **FAZ 3:** 4 beyaz liste üyesi giriş yapar; 5. e-posta engellenir.
- **FAZ 4:** 360px mobilde taşma olmadan 5 sekmeli alt navigasyon; masaüstünde sidebar sorunsuz çalışır.
- **FAZ 5:** Aynı `idempotency_key` ile ikinci çağrı puan eklemez; günlük tavan aşılırsa sunucu reddeder/kırpar.
- **FAZ 8:** Doğrulama olmadan çark puanı yazılmaz; son 3 tur tekrar engeli çalışır.
- **FAZ 9:** Tek kişi iddiayı sonuçlandıramaz; 2/3 mutabakat sağlandığında puanlar tek işlemde dağıtılır.
- **FAZ 10:** İtiraf yazarı açılış anına kadar istemci Network yanıtlarında görünmez; kullanıcı kendi itirafından tahmin puanı alamaz.
- **FAZ 12:** Yüklenen görsel otomatik WebP formatında, ≤1200px ve ~350KB altında kaydedilir.
- **FAZ 13–16:** 3 öncelikli oyun da aynı motor sözleşmesini kullanır ve günlük tavanla puan üretir.
- **FAZ 19:** `GEMINI_API_KEY` istemci bundle'ında bulunmaz; tüm AI çağrıları `ai_logs` tablosuna işlenir.
- **FAZ 21–22:** Canlı URL'de 4 üyenin tamamı PWA kurulumu ve temel akış duman testini geçer.
