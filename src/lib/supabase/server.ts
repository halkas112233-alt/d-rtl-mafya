import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getPublicSupabaseConfig } from "@/lib/env";
import type { Database } from "./database.types";

/**
 * Next.js 15 App Router için asenkron SSR Supabase istemcisi.
 * Server Component, Server Action ve Route Handler içinde kullanılır.
 */
export async function createSupabaseServerClient() {
  const { configured, url, key } = getPublicSupabaseConfig();

  if (!configured || !url || !key) {
    throw new Error(
      "Supabase sunucu SSR ayarları eksik. .env.local dosyasında NEXT_PUBLIC_SUPABASE_URL ve NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (veya NEXT_PUBLIC_SUPABASE_ANON_KEY) tanımlanmalıdır.",
    );
  }

  const cookieStore = await cookies();

  return createServerClient<Database>(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Server Component içinden çağrıldığında cookie yazmak salt-okunurdur.
          // Oturum yenileme FAZ 4 middleware katmanında yönetilecektir.
        }
      },
    },
  });
}
