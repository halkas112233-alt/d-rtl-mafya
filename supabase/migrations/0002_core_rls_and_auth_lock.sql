-- ==============================================================================
-- DÖRTLÜ MAFYA — FAZ 3 Migration 0002: RLS Politikaları ve 4 Kişilik Auth Kilidi
-- Idempotent: Tekrar çalıştırıldığında hata vermez.
-- Çalıştırma sırası: 2 / 3
-- ==============================================================================

-- 1. Recursive RLS riskini önleyen yardımcı güvenlik fonksiyonları
CREATE OR REPLACE FUNCTION public.is_club_member()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
  );
$$;

CREATE OR REPLACE FUNCTION public.is_club_owner()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role = 'owner'
  );
$$;

REVOKE ALL ON FUNCTION public.is_club_member() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_club_member() TO authenticated, service_role;

REVOKE ALL ON FUNCTION public.is_club_owner() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_club_owner() TO authenticated, service_role;

-- 2. 4 Kişilik Kapalı Kulüp Kilidi: BEFORE INSERT kontrolü (5. kullanıcı reddi)
CREATE OR REPLACE FUNCTION public.enforce_allowed_member_on_signup()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_allowed public.allowed_members%ROWTYPE;
BEGIN
  SELECT *
  INTO v_allowed
  FROM public.allowed_members
  WHERE email = lower(NEW.email);

  IF NOT FOUND OR v_allowed.is_claimed = true THEN
    RAISE EXCEPTION 'Bu kulübe yalnızca önceden tanımlı 4 üye kayıt olabilir.';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_auth_users_enforce_allowlist ON auth.users;
CREATE TRIGGER trg_auth_users_enforce_allowlist
  BEFORE INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_allowed_member_on_signup();

-- 3. Geçerli üye için otomatik profil oluşturma: AFTER INSERT
CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_allowed public.allowed_members%ROWTYPE;
BEGIN
  SELECT *
  INTO v_allowed
  FROM public.allowed_members
  WHERE email = lower(NEW.email);

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Bu kulübe yalnızca önceden tanımlı 4 üye kayıt olabilir.';
  END IF;

  INSERT INTO public.profiles (
    id,
    member_slug,
    display_name,
    accent_color,
    role
  )
  VALUES (
    NEW.id,
    v_allowed.member_slug,
    v_allowed.display_name,
    v_allowed.accent_color,
    v_allowed.role
  )
  ON CONFLICT (id) DO NOTHING;

  UPDATE public.allowed_members
  SET is_claimed = true
  WHERE email = v_allowed.email;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_auth_users_handle_new_member ON auth.users;
CREATE TRIGGER trg_auth_users_handle_new_member
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_auth_user();

-- 4. Profil üzerinde değiştirilemez alanları koruyan trigger (rol yükseltme engeli)
CREATE OR REPLACE FUNCTION public.protect_profile_immutable_fields()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF current_setting('role', true) <> 'service_role' THEN
    IF NEW.id IS DISTINCT FROM OLD.id THEN
      RAISE EXCEPTION 'Profil id alanı değiştirilemez.';
    END IF;
    IF NEW.member_slug IS DISTINCT FROM OLD.member_slug THEN
      RAISE EXCEPTION 'Profil member_slug alanı değiştirilemez.';
    END IF;
    IF NEW.role IS DISTINCT FROM OLD.role THEN
      RAISE EXCEPTION 'Profil role alanı değiştirilemez.';
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_profiles_protect_immutable ON public.profiles;
CREATE TRIGGER trg_profiles_protect_immutable
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.protect_profile_immutable_fields();

-- 5. Tüm çekirdek tablolarda RLS etkinleştirme
ALTER TABLE public.allowed_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.club_announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- 6. anon rolünün tüm tablolara erişimini kesin olarak kapat
REVOKE ALL ON public.allowed_members FROM anon;
REVOKE ALL ON public.profiles FROM anon;
REVOKE ALL ON public.club_announcements FROM anon;
REVOKE ALL ON public.activity_logs FROM anon;

-- 7. allowed_members RLS politikaları
-- (Sadece owner okuyabilir; ekleme/güncelleme/silme yalnızca service_role)
DROP POLICY IF EXISTS "allowed_members_select_owner" ON public.allowed_members;
CREATE POLICY "allowed_members_select_owner"
  ON public.allowed_members
  FOR SELECT
  TO authenticated
  USING (public.is_club_owner());

-- 8. profiles RLS politikaları
DROP POLICY IF EXISTS "profiles_select_club_members" ON public.profiles;
CREATE POLICY "profiles_select_club_members"
  ON public.profiles
  FOR SELECT
  TO authenticated
  USING (public.is_club_member());

DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own"
  ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id AND public.is_club_member())
  WITH CHECK (auth.uid() = id AND public.is_club_member());

-- 9. club_announcements RLS politikaları
DROP POLICY IF EXISTS "club_announcements_select_members" ON public.club_announcements;
CREATE POLICY "club_announcements_select_members"
  ON public.club_announcements
  FOR SELECT
  TO authenticated
  USING (public.is_club_member());

DROP POLICY IF EXISTS "club_announcements_insert_members" ON public.club_announcements;
CREATE POLICY "club_announcements_insert_members"
  ON public.club_announcements
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_club_member() AND author_id = auth.uid());

DROP POLICY IF EXISTS "club_announcements_update_author_or_owner" ON public.club_announcements;
CREATE POLICY "club_announcements_update_author_or_owner"
  ON public.club_announcements
  FOR UPDATE
  TO authenticated
  USING (
    public.is_club_member()
    AND (author_id = auth.uid() OR public.is_club_owner())
  )
  WITH CHECK (
    public.is_club_member()
    AND (author_id = auth.uid() OR public.is_club_owner())
  );

DROP POLICY IF EXISTS "club_announcements_delete_author_or_owner" ON public.club_announcements;
CREATE POLICY "club_announcements_delete_author_or_owner"
  ON public.club_announcements
  FOR DELETE
  TO authenticated
  USING (
    public.is_club_member()
    AND (author_id = auth.uid() OR public.is_club_owner())
  );

-- 10. activity_logs RLS politikaları
-- (Sadece kulüp üyeleri okuyabilir; yazma yalnızca sunucu / service_role)
DROP POLICY IF EXISTS "activity_logs_select_members" ON public.activity_logs;
CREATE POLICY "activity_logs_select_members"
  ON public.activity_logs
  FOR SELECT
  TO authenticated
  USING (public.is_club_member());

