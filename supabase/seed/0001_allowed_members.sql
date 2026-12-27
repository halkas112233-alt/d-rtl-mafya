-- ==============================================================================
-- DÖRTLÜ MAFYA — FAZ 3 Seed: 4 Sabit Kulüp Üyesi (allowed_members)
-- Çalıştırma sırası: 3 / 3
--
-- NOT:
-- 1) Gerçek/farklı e-posta adresleri kullanacaksanız bu dosyayı SQL Editor'de
--    çalıştırmadan önce aşağıdaki e-posta satırlarını güncelleyebilirsiniz.
-- 2) Şifreler bu dosyaya veya Git deposuna ASLA yazılmaz!
--    Kullanıcı Auth hesapları ve şifreleri Supabase Dashboard veya güvenli
--    admin script ile "Auto Confirm User" işaretli olarak açılacaktır.
-- 3) Varsayılan olarak 'mert' owner, diğer 3 üye member rolündedir.
--    İhtiyaca göre rol alanını çalıştırmadan önce değiştirebilirsiniz.
-- 4) accent_color değerleri src/lib/constants/members.ts ile birebir aynıdır.
-- ==============================================================================

INSERT INTO public.allowed_members (
  email,
  member_slug,
  display_name,
  accent_color,
  role
)
VALUES
  ('mert@dortlumafya.app', 'mert', 'Mert', '#EF4444', 'owner'),
  ('emirhan@dortlumafya.app', 'emirhan', 'Emirhan', '#F59E0B', 'member'),
  ('mustafa@dortlumafya.app', 'mustafa', 'Mustafa', '#3B82F6', 'member'),
  ('hamza@dortlumafya.app', 'hamza', 'Hamza', '#10B981', 'member')
ON CONFLICT (member_slug) DO UPDATE SET
  email = EXCLUDED.email,
  display_name = EXCLUDED.display_name,
  accent_color = EXCLUDED.accent_color,
  role = EXCLUDED.role;
