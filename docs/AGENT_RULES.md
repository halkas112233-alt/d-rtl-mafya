# DÖRTLÜ MAFYA — Ajan Çalışma Kuralları (AGENT_RULES)

> **Belge Durumu:** FAZ 0 (Tüm sonraki geliştirme fazlarında ZORUNLU uyulacak anayasa)  
> **İlişkili Belgeler:** `PRD.md` · `ARCHITECTURE.md` · `DATA_MODEL.md` · `PHASES.md`

---

## 1. Faz Başlangıç Kuralları

1. **Önce Oku:** Her faza başlamadan önce mevcut çalışma dizinini ve ilgili `docs/` belgelerini (`PRD.md`, `ARCHITECTURE.md`, `DATA_MODEL.md`, `PHASES.md`) oku.
2. **Kapsama Sadık Kal:** Yalnızca mevcut fazın tanımladığı işi yap. Sonraki fazlara ait özellikleri erkenden kurma veya gereksiz yeniden yazım (refactor) yapma.
3. **Çalışan Kodu Koru:** Mevcut ve çalışan kodu, kullanıcı açıkça istemeden **silme** veya bozacak şekilde değiştirme.
4. **Belirsizliği Uydurma:** Eksik veya çelişkili bir ürün kararı varsa tahminde bulunup gizlice kodlama; kullanıcıya sor veya `docs/PRD.md` içindeki "Açık Kararlar" başlığına işle.

---

## 2. Veritabanı ve Migration Kuralları

1. **Eski Migration Dokunulmazdır:** Daha önce uygulanmış bir SQL migration dosyasını **asla değiştirme**. Şema değişiklikleri her zaman yeni, sıralı bir migration dosyasıyla yapılır.
2. **RLS Zorunludur:** Eklenen her yeni tabloda aynı migration içinde RLS etkinleştirilir ve politikaları tanımlanır.
3. **Merkezi Ledger:** Puan değişiklikleri daima `point_transactions` tablosu ve `idempotency_key` üzerinden sunucu tarafında yapılır.
4. **Gizlilik Koruması:** `confession_authors` tablosunu açacak hiçbir `SELECT` politikası veya istemci sorgusu yazma.

---

## 3. Güvenlik Kuralları

1. **Gizli Anahtarları Client'a Koyma:** `GEMINI_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY` ve diğer gizli anahtarlar asla `NEXT_PUBLIC_` öneki almaz, istemci bileşenlerinde import edilmez ve Git'e commit edilmez.
2. **Sunucu Doğrulaması:** Form validasyonu hem UX için istemcide hem de güvenlik için sunucuda (Zod ile) yapılır.
3. **Beyaz Liste Kilidi:** 4 kişilik kapalı kulüp sınırını zayıflatacak herkese açık kayıt veya anonim erişim endpoint'i açma.

---

## 4. Arayüz ve Kod Kalitesi Kuralları

1. **Sahte / Çalışmayan Buton Yapma:** Tıklandığında hiçbir işlem yapmayan (no-op) veya sahte veriyle başarı gösteren buton/ekran bırakma. Bir özellik sonraki faza aitse ya ekleme ya da açıkça "Yakında / FAZ X" olarak devre dışı bırak.
2. **Önce Mobil:** Her ekranı 360px–430px mobil genişlikte taşmadan çalışacak şekilde kur; ardından masaüstünü kontrol et.
3. **Ağır Bağımlılıktan Kaçın:** Küçük bir yardımcı fonksiyonla çözülebilecek işler için yeni büyük npm paketi ekleme. Docker gerektiren çözüm önerme.
4. **Türkçe Kullanıcı Metinleri:** Arayüz metinleri, hata mesajları ve kullanıcı bildirimleri doğal Türkçe olmalıdır.
5. **Tasarım Sistemi Standardı:** Açık / kırık beyaz tema (`#F6F7F9` ana zemin, `#FFFFFF` kart yüzeyi, `#E2E8F0` kenarlık, `#0F172A` metin, `color-scheme: light`) tüm modüllerde korunur; koyu tema hex kodları veya mor glow efektleri eklenmez.

---

## 5. Doğrulama ve Test Kuralları

1. Her kod fazında mümkün olan ilgili kontrolleri çalıştır (`typecheck`, `lint`, `build`, varsa testler) ve gerçek sonucu raporla.
2. Başarısız bir testi veya build hatasını gizleme; düzelt ya da "Bilinen Hatalar" bölümünde açıkça bildir.
3. Gerçekten doğrulamadığın bir şeyi "test edildi / çalışıyor" diye yazma.

---

## 6. Zorunlu Bitiş Raporu Formatı (8 Madde)

Her faz tamamlandığında ajan **tam olarak** aşağıdaki 8 başlıkla rapor vermek zorundadır:

1. **Tamamlanan işler**
2. **Değiştirilen dosyalar**
3. **Oluşturulan dosyalar**
4. **Veritabanı değişiklikleri**
5. **Test / doğrulama sonuçları**
6. **Bilinen hatalar veya açık kararlar**
7. **Eksik işler**
8. **Sonraki faz için hazır olma durumu ve önerilen Git commit mesajı**
