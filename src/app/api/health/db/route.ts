import { NextResponse } from "next/server";
import { getServerSupabaseAdminConfig } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export async function GET() {
  const adminConfig = getServerSupabaseAdminConfig();

  if (!adminConfig.configured) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        schemaReady: false,
        message:
          "Supabase ortam değişkenleri henüz yapılandırılmamış. .env.local dosyasını kontrol edin.",
      },
      { status: 503 },
    );
  }

  try {
    const supabase = createSupabaseAdminClient();
    const { count, error } = await supabase
      .from("allowed_members")
      .select("member_slug", { count: "exact", head: true });

    if (error) {
      const schemaMissing =
        error.code === "42P01" ||
        error.code === "PGRST205" ||
        error.message.toLowerCase().includes("does not exist") ||
        error.message.toLowerCase().includes("could not find the table");

      if (schemaMissing) {
        return NextResponse.json(
          {
            ok: false,
            configured: true,
            schemaReady: false,
            message:
              "Supabase bağlı ancak çekirdek tablolar henüz oluşturulmamış. supabase/README.md adımlarını uygulayın.",
          },
          { status: 503 },
        );
      }

      return NextResponse.json(
        {
          ok: false,
          configured: true,
          schemaReady: false,
          message: "Supabase veritabanı bağlantısı doğrulanamadı.",
        },
        { status: 503 },
      );
    }

    return NextResponse.json(
      {
        ok: true,
        configured: true,
        schemaReady: true,
        allowedMembersCount: count ?? 0,
        message: "Supabase bağlantısı ve çekirdek şema hazır.",
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        schemaReady: false,
        message: "Supabase sağlık kontrolü sırasında beklenmeyen bir hata oluştu.",
      },
      { status: 503 },
    );
  }
}
