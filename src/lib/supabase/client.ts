import { createBrowserClient } from "@supabase/ssr";
import { getPublicSupabaseConfig } from "@/lib/env";
import type { Database } from "./database.types";

/**
 * Tarayıcı (Client Component) için RLS korumalı Supabase istemcisi.
 * Yalnızca public URL ve publishable/anon anahtar kullanır.
 */
export function createSupabaseBrowserClient() {
  const { configured, url, key } = getPublicSupabaseConfig();

  if (!configured || !url || !key) {
    throw new Error(
      "Supabase istemci ayarları eksik. .env.local dosyasında NEXT_PUBLIC_SUPABASE_URL ve NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (veya NEXT_PUBLIC_SUPABASE_ANON_KEY) tanımlanmalıdır.",
    );
  }

  return createBrowserClient<Database>(url, key);
}
