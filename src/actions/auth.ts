"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSafeRedirectPath } from "@/lib/auth/safe-redirect";
import { memberLoginSchema, type MemberLoginInput } from "@/lib/auth/schemas";
import {
  getPublicSupabaseConfig,
  getServerSupabaseAdminConfig,
} from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type SignInResult =
  | { ok: true; redirectTo: string }
  | { ok: false; error: string };

export async function signInWithMember(
  input: MemberLoginInput,
): Promise<SignInResult> {
  const parsed = memberLoginSchema.safeParse(input);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message;
    return {
      ok: false,
      error: firstIssue ?? "Lütfen geçerli bilgiler girin.",
    };
  }

  const publicConfig = getPublicSupabaseConfig();
  const adminConfig = getServerSupabaseAdminConfig();

  if (!publicConfig.configured || !adminConfig.configured) {
    return {
      ok: false,
      error: "Veritabanı bağlantısı veya kulüp kurulumu henüz tamamlanmamış.",
    };
  }

  try {
    // İstemciden asla e-posta alınmaz; e-posta yalnızca sunucuda allowed_members tablosundan çözülür.
    const adminSupabase = createSupabaseAdminClient();
    const { data: allowedMember, error: allowedError } = await adminSupabase
      .from("allowed_members")
      .select("email")
      .eq("member_slug", parsed.data.memberSlug)
      .single();

    if (allowedError) {
      const schemaMissing =
        allowedError.code === "42P01" ||
        allowedError.code === "PGRST205" ||
        allowedError.message.toLowerCase().includes("does not exist");

      if (schemaMissing) {
        return {
          ok: false,
          error:
            "Kulüp veritabanı tabloları henüz kurulmamış. Lütfen supabase/README.md adımlarını uygulayın.",
        };
      }

      return {
        ok: false,
        error: "Şifre hatalı veya hesap henüz oluşturulmadı.",
      };
    }

    if (!allowedMember?.email) {
      return {
        ok: false,
        error: "Bu üye için tanımlı bir kulüp hesabı bulunamadı.",
      };
    }

    const supabase = await createSupabaseServerClient();
    const { data: authData, error: signInError } =
      await supabase.auth.signInWithPassword({
        email: allowedMember.email,
        password: parsed.data.password,
      });

    if (signInError || !authData.user) {
      return {
        ok: false,
        error: "Şifre hatalı veya hesap henüz oluşturulmadı.",
      };
    }

    // Savunma derinliği: Auth kaydı olsa bile public.profiles kaydı zorunludur.
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("id")
      .eq("id", authData.user.id)
      .single();

    if (profileError || !profile) {
      await supabase.auth.signOut();
      return {
        ok: false,
        error: "Bu hesabın kulüp profili bulunamadı. Giriş reddedildi.",
      };
    }

    revalidatePath("/", "layout");
    return {
      ok: true,
      redirectTo: getSafeRedirectPath(parsed.data.next, "/"),
    };
  } catch {
    return {
      ok: false,
      error: "Giriş sırasında beklenmeyen bir hata oluştu. Tekrar deneyin.",
    };
  }
}

export async function signOutAction() {
  try {
    const publicConfig = getPublicSupabaseConfig();
    if (publicConfig.configured) {
      const supabase = await createSupabaseServerClient();
      await supabase.auth.signOut();
    }
  } catch {
    // Oturum zaten geçersizse de kullanıcıyı güvenli şekilde /login'e yönlendir.
  }

  revalidatePath("/", "layout");
  redirect("/login");
}
