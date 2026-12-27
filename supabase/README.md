# Supabase Kurulum Kılavuzu (FAZ 3 – FAZ 4)

Bu proje Docker veya yerel PostgreSQL kullanmaz. Aşağıdaki SQL dosyalarını **Supabase Dashboard → SQL Editor** ekranında sırasıyla çalıştırın.

Tüm dosyalar **idempotent**tir (tekrar çalıştırıldıklarında hata vermezler).

---

## 1. SQL Çalıştırma Sırası (FAZ 3)

1. **`supabase/migrations/0001_core_schema.sql`**  
   Çekirdek tabloları (`allowed_members`, `profiles`, `club_announcements`, `activity_logs`), `updated_at` trigger'ını ve indeksleri oluşturur.

2. **`supabase/migrations/0002_core_rls_and_auth_lock.sql`**  
   `is_club_member()` ve `is_club_owner()` fonksiyonlarını, 5. kullanıcıyı reddeden `auth.users` beyaz liste kilidi trigger'ını, profil değişmez alan koruma trigger'ını ve tüm RLS politikalarını etkinleştirir.

3. **`supabase/seed/0001_allowed_members.sql`**  
   4 sabit kulüp üyesini (`mert`, `emirhan`, `mustafa`, `hamza`) beyaz listeye ekler. Farklı e-posta kullanacaksanız çalıştırmadan önce e-posta satırlarını güncelleyebilirsiniz.

---

## 2. Doğrulama Sorgusu

Üç dosya çalıştırıldıktan sonra SQL Editor'de şu sorguyu çalıştırıp **`4`** sonucunu gördüğünüzden emin olun:

```sql
SELECT member_slug, display_name, accent_color, role, is_claimed
FROM public.allowed_members
ORDER BY created_at ASC;
```

Ardından uygulama çalışırken **`GET /api/health/db`** adresini ziyaret edin; `{ "ok": true, "configured": true, "schemaReady": true, "allowedMembersCount": 4 }` yanıtını görmelisiniz.

---

## 3. 4 Hazır Üye Hesabını Oluşturma (FAZ 4)

1. Supabase Dashboard → **Authentication → Users** ekranını açın.
2. Sağ üstten **Add user → Create new user** seçeneğine tıklayın.
3. Aşağıdaki 4 e-posta adresi için ayrı ayrı güçlü bir şifre belirleyin ve mutlaka **"Auto Confirm User?"** kutucuğunu işaretleyerek oluşturun:
   - `mert@dortlumafya.app` (`owner`)
   - `emirhan@dortlumafya.app` (`member`)
   - `mustafa@dortlumafya.app` (`member`)
   - `hamza@dortlumafya.app` (`member`)
4. Her kullanıcı oluşturulduğunda `0002_core_rls_and_auth_lock.sql` içindeki trigger otomatik olarak `public.profiles` kaydını oluşturur ve `allowed_members.is_claimed = true` yapar.
5. **5. Kullanıcı Engeli Testi:** Listede olmayan herhangi bir e-posta (ör. `yabanci@test.com`) eklemeye çalışırsanız veritabanı trigger'ı işlemi `Bu kulübe yalnızca önceden tanımlı 4 üye kayıt olabilir.` hatasıyla reddeder.
6. **Public Kayıt Kapatma (Önerilen):** Dashboard → **Authentication → Providers → Email** altında açık kayıt (signups) ayarını kapalı tutun.

---

## 4. Notlar

- **Kalıcı Oturum:** `@supabase/ssr` + `src/middleware.ts` her istekte oturum çerezlerini otomatik yenilediği için giriş yapan cihazda çıkış yapılana kadar tekrar şifre istenmez.
- **Üye Silme ve Yeniden Oluşturma:** Eğer bir üyeyi Auth ekranından silerseniz `profiles` kaydı `ON DELETE CASCADE` ile silinir ancak `allowed_members.is_claimed` alanı `true` kalır. Aynı üyeyi yeniden oluşturmadan önce SQL Editor'de `UPDATE public.allowed_members SET is_claimed = false WHERE member_slug = '<slug>';` çalıştırmanız gerekir.
- Şifreler hiçbir SQL dosyasına, koda veya Git deposuna yazılmaz.
