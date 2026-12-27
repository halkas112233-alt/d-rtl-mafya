-- ==============================================================================
-- DÖRTLÜ MAFYA — FAZ 3 Migration 0001: Çekirdek Veritabanı Şeması
-- Idempotent: Tekrar çalıştırıldığında hata vermez.
-- Çalıştırma sırası: 1 / 3
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Ortak updated_at trigger fonksiyonu
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- 2. 4 Kişilik Beyaz Liste Tablosu (allowed_members)
CREATE TABLE IF NOT EXISTS public.allowed_members (
  email text PRIMARY KEY CHECK (email = lower(email)),
  member_slug text NOT NULL UNIQUE CHECK (member_slug IN ('mert', 'emirhan', 'mustafa', 'hamza')),
  display_name text NOT NULL,
  accent_color text NOT NULL,
  role text NOT NULL DEFAULT 'member' CHECK (role IN ('owner', 'member')),
  is_claimed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Kulüp Üye Profilleri (profiles)
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  member_slug text NOT NULL UNIQUE CHECK (member_slug IN ('mert', 'emirhan', 'mustafa', 'hamza')),
  display_name text NOT NULL,
  nickname text,
  avatar_url text,
  accent_color text NOT NULL,
  role text NOT NULL DEFAULT 'member' CHECK (role IN ('owner', 'member')),
  bio text,
  active_title text,
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_profiles_set_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_set_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 4. Kulüp Duyuruları (club_announcements)
CREATE TABLE IF NOT EXISTS public.club_announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  body text NOT NULL,
  event_at timestamptz,
  is_pinned boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_club_announcements_set_updated_at ON public.club_announcements;
CREATE TRIGGER trg_club_announcements_set_updated_at
  BEFORE UPDATE ON public.club_announcements
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 5. Merkezi Aktivite Günlüğü (activity_logs)
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  module text NOT NULL,
  action_type text NOT NULL,
  summary_text text NOT NULL,
  target_id text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 6. Performans İndeksleri
CREATE INDEX IF NOT EXISTS idx_activity_logs_created_at
  ON public.activity_logs (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_activity_logs_actor_id
  ON public.activity_logs (actor_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_club_announcements_pinned_created
  ON public.club_announcements (is_pinned DESC, created_at DESC);

