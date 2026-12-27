# DÖRTLÜ MAFYA — Ürün Gereksinimleri Dokümanı (PRD)

> **Belge Durumu:** FAZ 0 (Temel Sözleşme — Tek Hakikat Kaynağı)  
> **Hedef Kitle:** 4 kişilik kapalı arkadaş kulübü (ürün sahipleri ve geliştirme ajanları)  
> **İlişkili Belgeler:** `ARCHITECTURE.md` · `DATA_MODEL.md` · `PHASES.md` · `AGENT_RULES.md`

---

## 1. Ürün Özeti ve Vizyon

**DÖRTLÜ MAFYA**, yalnızca 4 kişilik kapalı bir arkadaş grubunun kullanması için tasarlanmış; rekabet, mizah, anı biriktirme ve günlük etkileşimi tek bir mobil öncelikli (mobile-first) web/PWA uygulamasında birleştiren özel bir **oyun kulübü platformudur**.

Uygulama sıradan bir yönetim paneli (admin dashboard) değildir. Açık / kırık beyaz tema tabanlı (`#F6F7F9` ana zemin, `#FFFFFF` kart yüzeyi, `#E2E8F0` kenarlık, `#0F172A` metin, `color-scheme: light`), yüksek kontrastlı, her üyenin sabit imza rengiyle ayrıştığı, hızlı ve eğlenceli bir **özel kulüp merkezi** olarak tasarlanır.

---

## 2. Kapalı Kulüp Üyeleri ve İmza Renkleri

İlk sürümde (`v1.0`) üye sayısı **kesin olarak 4** ile sınırlandırılmıştır. Dışarıdan kayıt kapalıdır; beyaz liste (allowlist) kilidi uygulanır.

| Sıra | Üye Adı | Kod / Slug | Varsayılan İmza Rengi | Hex | Rol |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Mert** | `mert` | Yakut Kırmızısı | `#EF4444` | Üye |
| 2 | **Emirhan** | `emirhan` | Kehribar Altını | `#F59E0B` | Üye |
| 3 | **Mustafa** | `mustafa` | Safir Mavisi | `#3B82F6` | Üye |
| 4 | **Hamza** | `hamza` | Zümrüt Yeşili | `#10B981` | Üye |

> **Not:** Tüm üyelerin gerçek e-posta adresleri ve yönetici yetkisi **Açık Kararlar** bölümünde işaretlenmiştir.

---

## 3. Tasarım Anayasası (Ürün Perspektifi)

- **Estetik:** Açık / kırık beyaz tema (`#F6F7F9` ana zemin, `#FFFFFF` kart yüzeyi, `#E2E8F0` kenarlık, `#0F172A` metin, `color-scheme: light`), yüksek kontrast, keskin hiyerarşi, gözü yormayan modern oyun kulübü atmosferi.
- **Mobil Öncelik:** Birincil hedef ekran aralığı **360px – 430px** (Android Chrome PWA tam uyumlu). Tek elle başparmak kullanımına uygun **5 sekmeli alt navigasyon**.
- **Masaüstü:** Aynı 5 ana bölümü sunan sabit **sol kenar çubuğu (sidebar)**.
- **5 Ana Navigasyon Sekmesi:**
  1. **Merkez** — Canlı kulüp akışı, hızlı aksiyonlar, aktif iddialar/anketler, son işlemler.
  2. **Oyunlar** — Mini Oyun Salonu ve Kader Çarkı.
  3. **Arena** — İddia Masası, İtiraf Odası ve Gizli Görevler.
  4. **Kulüp** — Sicil & Mahkeme, Meme & Galeri, Anketler & Kararlar, Kulüp Takvimi, AI Komiser.
  5. **Profil** — Liderlik Tablosu, puan geçmişi, rozetler, bildirimler, Kırmızı Çizgi ayarları.
- **Hareket & Geri Bildirim:** `Framer Motion` yalnızca anlamlı geçişlerde (çark dönüşü, kart açılışı, skor güncellemesi) kullanılır; gereksiz ağır animasyonlardan kaçınılır.

---

## 4. 13 Modül ve İlk Sürüm (`v1.0`) vs. Sonraki Sürüm (`v2.0+`) Sınırları

| # | Modül Adı | İlk Sürüm (`v1.0`) Kapsamı | Sonraki Sürüm (`v2.0+`) Fikirleri |
| :-: | :--- | :--- | :--- |
| 1 | **Merkez (Dashboard)** | Canlı kulüp özeti, son aktiviteler (`activity_logs`), hızlı aksiyon kartları, aktif sayaçlar. | Kişiselleştirilebilir widget düzeni, haftalık özet hikayeleri. |
| 2 | **Kader Çarkı** | Görev havuzu, adil rastgele çevirme, son 3 tur tekrar engeli opsiyonu, en az 1 diğer üye doğrulamasıyla puanlama. | Sesli efekt paketleri, özel ceza şablon pazarı. |
| 3 | **İddia Masası** | İddia açma, oran/puan koyma, 4 üyenin katılımı, en az **2/3 üye mutabakatı** ile sonuç kesinleştirme ve otomatik puan dağıtımı. | Çoklu seçenekli (3+) canlı turnuva bahisleri. |
| 4 | **İtiraf Odası** | Anonim itiraf gönderme, yazar kimliğinin `confession_authors` tablosunda gizlenmesi, tahmin oyunu, açılış mekaniği, Kırmızı Çizgi gizleme hakkı. | Sesli itiraf (ses değiştiriciyle). |
| 5 | **Mini Oyun Salonu** | Ortak oyun motoru + **3 öncelikli oyun**: (1) **Refleks & Hızlı Matematik** (`reflex_math`), (2) **Taş-Kağıt-Makas 3'lü Seri** (`rps_bo3`), (3) **Emoji / Genel Kültür Yarışması** (`trivia_emoji`). | Yeni oyun modülleri (kelime oyunu, hafıza eşleştirme, canlı çok oyunculu düello). |
| 6 | **Sicil & Mahkeme** | Olay kaydı (dosya açma), delil/görsel ekleme, savunma metni, üye oylaması, ceza/karar kaydı ve Kırmızı Çizgi gizleme hakkı. | Otomatik "haftanın sanığı" istatistik kartları, itiraz/temyiz turu. |
| 7 | **Meme & Galeri** | Tarayıcı içi WebP sıkıştırmalı görsel yükleme (maks. 1200px / ~350 KB), başlık, etiketleme, tepki/yorum ve Kırmızı Çizgi gizleme hakkı. | Kısa video klipler, yıllık kolaj/albüm üretimi. |
| 8 | **Liderlik Tablosu & Puan Ekonomisi** | Sezonluk ve tüm zamanlar sıralaması, değişmez `point_transactions` defteri (ledger), günlük puan tavanı, temel rozetler. | Puanla satın alınabilir sanal ödül/tema mağazası. |
| 9 | **Gizli Görevler** | Haftalık/günlük kişiye özel gizli görevler, sadece atanan üyenin görebilmesi, kanıt/doğrulama sonrası puan kazanımı. | Zincirleme (multi-stage) sezonluk görev hikayeleri. |
| 10 | **Anketler & Kararlar** | Kulüp içi tekli/çoklu seçenekli oylamalar, kapanış tarihi, sonuç kilitleme. | Ağırlıklı oylama veya anonim karar modu. |
| 11 | **Kulüp Takvimi & Etkinlikler** | Buluşma, turnuva ve özel gün etkinlikleri, katılım durumu (Geliyorum / Belki / Yokum), hatırlatıcılar. | Google Calendar `.ics` dışa aktarımı. |
| 12 | **AI Komiser / Asistan** | Yalnızca sunucu taraflı **Google Gemini API** ile görev önerisi, mahkeme özeti, trivia sorusu üretimi ve esprili yorumlar. | Sohbet tabanlı kulüp asistanı, yıllık AI raporu. |
| 13 | **Profil, Bildirimler & Ayarlar** | Kişisel istatistikler, imza rengi/avatar yönetimi, bildirim merkezi, PWA yükleme rehberi, Kırmızı Çizgi (gizlenen içerikler) yönetimi. | Web Push bildirimleri, özel ses temaları. |

---

## 5. Temel İş Kuralları ve Puan Ekonomisi

### 5.1 Değişmez Puan Defteri (Ledger) Kuralı
- Hiçbir kullanıcının puanı doğrudan `profiles` tablosunda elle güncellenmez.
- Tüm puan hareketleri `point_transactions` tablosuna **yalnızca sunucu tarafında** ekleme (append-only) olarak yazılır.
- Toplam puan, sezon puanı ve günlük kazanım bu defterden hesaplanır (veya performans için tutarlı bir özet görünümle okunur).

### 5.2 Suistimal Önleme (Anti-Abuse) Kuralları
1. **Tekrar İşlem Engeli (`idempotency_key`):** Her puan kazandıran olay (görev doğrulama, oyun oturumu, iddia mutabakatı, itiraf tahmini) benzersiz bir `idempotency_key` ile işlenir. Çift tıklama veya tekrar istek asla çift puan üretemez.
2. **Günlük Puan Tavanı:** Tek bir üyenin bir takvim günü içinde (TSİ `Europe/Istanbul`) kazanabileceği maksimum serbest puan (özellikle Mini Oyun Salonu kaynaklı) sunucu tarafında sınırlandırılır. Kesin tavan değeri `Açık Kararlar` altında belirtilmiştir (önerilen başlangıç: oyunlar için günlük `150 puan`, toplam bonus hariç `300 puan`).
3. **Kendi Kendini Doğrulama Yasağı:** Hiçbir üye kendi görevini doğrulayamaz, kendi itirafına tahmin yapıp puan kazanamaz veya kendi açtığı iddiayı tek başına sonuçlandıramaz.

### 5.3 Modül Bazlı Kritik İş Kuralları
- **Kader Çarkı:** Görev tamamlandı puanı için **en az 1 diğer üyenin doğrulaması** zorunludur. Son **3 turda** aynı görev veya aynı kişinin tekrar seçilmesini engelleyen opsiyon (aktif/pasif) sunulur.
- **İddia Masası:** Bir iddianın sonucu tek bir kişi tarafından kapatılamaz. Katılımcılar hariç veya toplam diğer üyeler arasında **en az 2/3 üye mutabakatı** sağlandığında sonuç kesinleşir ve puanlar tek bir atomik sunucu işleminde dağıtılır.
- **İtiraf Odası:** Yazar kimliği (`confession_authors`) açılış anına kadar **istemciye (client) asla gönderilmez**. Açılış zamanı/şartı sağlanana kadar API çıktıları ve RLS politikaları bu veriyi kesin olarak gizler. Kullanıcı kendi itirafına tahmin yapıp puan kazanamaz.
- **Kırmızı Çizgi (Gizleme Hakkı):** **Sicil & Mahkeme**, **İtiraf Odası** ve **Meme & Galeri** modüllerinde hakkında içerik oluşturulan (etiketlenen/konu edilen) üye, tek tıkla içeriği gizleme (`hidden_by_subject`) hakkına sahiptir. Gizlenen içerik genel akıştan anında düşer; kayıt denetim/izlenebilirlik için tamamen silinmez (soft-hide).
- **Mini Oyun Salonu:** Önce genişletilebilir ortak oyun motoru kurulur; ilk sürümde yalnızca 3 öncelikli oyun (`reflex_math`, `rps_bo3`, `trivia_emoji`) geliştirilir. Skorlar ve süreler sunucu tarafında doğrulanır.

---

## 6. Mobil ve Görsel Performans Gereksinimleri

- Birincil deneyim **360px – 430px** genişlikli telefon ekranları ve Android Chrome PWA'dır.
- Görsel yüklemesi gereken modüllerde (Meme & Galeri, Sicil & Mahkeme delilleri, avatar) görsel sunucuya gönderilmeden önce **tarayıcı içinde WebP formatına sıkıştırılır** (maks. genişlik `1200px`, hedef boyut `~350 KB`).

---

## 7. Başarı Kriterleri (v1.0)

- 4 üyenin tamamı mobil cihazlarından PWA olarak giriş yapabilir ve 5. bir kişi sisteme giremez.
- Puan defteri (`point_transactions`) üzerinde tek bir çift yazma veya istemci kaynaklı hile gerçekleşemez.
- İtiraf yazarı açılış anına kadar ağ trafiğinde (Network tab) dahi görünmez.
- Supabase Storage kullanımı sıkıştırma sayesinde uzun süre 1 GB ücretsiz kotanın altında kalır.

---

## 8. Açık Kararlar (Kullanıcı Onayı Bekleyen Maddeler)

Aşağıdaki noktalar uydurulmadan açık bırakılmıştır; ilgili fazlar başlamadan önce netleştirilecektir:

1. **4. Üyenin Adı ve Slug Değeri (✅ Çözüldü — FAZ 1):** Kesinleşen 4. üye **Emirhan** (slug: `emirhan`). Kesin üye listesi: `Mert`, `Emirhan`, `Mustafa`, `Hamza`.
2. **Üye E-posta Adresleri & Admin Rolü:** 4 üyenin giriş e-postaları ve acil bakım/yönetim için hangi üyenin `admin` yetkisi taşıyacağı (FAZ 3 öncesi).
3. **Kesin Günlük Puan Tavanı ve Ödül Tablosu:** Mini oyunlar ve görevler için kesin puan katsayıları (öneri: oyun günlük tavanı `150`, görev `30–60`, itiraf doğru tahmin `25`) (FAZ 5 öncesi).
4. **İtiraf Açılış Mekanizması:** İtiraf yazarının ne zaman açılacağı (ör. 24 saat sonra otomatik mi, tüm üyeler tahmin yapınca mı, yoksa manuel oylamayla mı?) (FAZ 10 öncesi).
5. **Sezon Süresi:** Liderlik tablosu sezonlarının süresi (aylık / 3 aylık / yıllık) (FAZ 5 öncesi).
6. **Gemini API Kullanım Kotası:** Günlük maksimum AI çağrı sınırı ve model seçimi (maliyet/kota kontrolü için) (FAZ 19 öncesi).
