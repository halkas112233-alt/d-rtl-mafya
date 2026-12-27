import "server-only";
import { getPublicSupabaseConfig } from "@/lib/env";
import type { ClubRole } from "@/lib/supabase/database.types";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { MemberSlug } from "@/lib/constants/members";

export interface CurrentMemberProfile {
  id: string;
  member_slug: MemberSlug;
  display_name: string;
  nickname: string | null;
  avatar_url: string | null;
  accent_color: string;
  role: ClubRole;
  active_title: string | null;
}

/**
 * Aktif oturumu Supabase Auth `getUser()` ile doğrular ve
 * `public.profiles` tablosundaki minimal profil bilgisini döndürür.
 * Yetkisiz veya profilsiz hesaplarda güvenli biçimde `null` döner.
 */
export async function getCurrentMemberProfile(): Promise<CurrentMemberProfile | null> {
  const config = getPublicSupabaseConfig();
  if (!config.configured) {
    return null;
  }

  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return null;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select(
        "id, member_slug, display_name, nickname, avatar_url, accent_color, role, active_title",
      )
      .eq("id", user.id)
      .single();

    if (profileError || !profile) {
      return null;
    }

    return profile;
  } catch {
    return null;
  }
}
