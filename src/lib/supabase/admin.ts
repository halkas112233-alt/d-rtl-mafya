import "server-only";
import { createClient } from "@supabase/supabase-js";
import { getServerSupabaseAdminConfig } from "@/lib/env";
import type { Database } from "./database.types";

/**
 * Yalnızca sunucu tarafında (Server Action / Route Handler) kullanılacak
 * ayrıcalıklı Supabase istemcisi. RLS politikalarını bypass eder; client'a asla sızdırılmamalıdır.
 */
export function createSupabaseAdminClient() {
  const { configured, url, key } = getServerSupabaseAdminConfig();

  if (!configured || !url || !key) {
    throw new Error(
      "Supabase admin ayarları eksik. .env.local dosyasında NEXT_PUBLIC_SUPABASE_URL ve SUPABASE_SECRET_KEY (veya SUPABASE_SERVICE_ROLE_KEY) tanımlanmalıdır.",
    );
  }

  return createClient<Database>(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
