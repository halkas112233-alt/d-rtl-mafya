import { z } from "zod";

const emptyToUndefined = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? undefined : value;

const optionalUrl = z.preprocess(emptyToUndefined, z.string().url().optional());
const optionalNonEmpty = z.preprocess(
  emptyToUndefined,
  z.string().min(1).optional(),
);

/**
 * İstemciye açık ortam değişkenleri.
 * Modern (`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`) ve legacy (`NEXT_PUBLIC_SUPABASE_ANON_KEY`)
 * Supabase anahtar isimlerinin ikisi de desteklenir.
 */
const publicEnvSchema = z.object({
  NEXT_PUBLIC_APP_URL: optionalUrl,
  NEXT_PUBLIC_SUPABASE_URL: optionalUrl,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: optionalNonEmpty,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: optionalNonEmpty,
});

/**
 * Yalnızca sunucu tarafında (Server Component / Server Action / Route Handler)
 * kullanılması gereken gizli ortam değişkenleri.
 */
const serverEnvSchema = publicEnvSchema.extend({
  SUPABASE_SECRET_KEY: optionalNonEmpty,
  SUPABASE_SERVICE_ROLE_KEY: optionalNonEmpty,
  GEMINI_API_KEY: optionalNonEmpty,
  GEMINI_MODEL: optionalNonEmpty,
  GAME_DAILY_POINT_CAP: z.preprocess(
    emptyToUndefined,
    z.coerce.number().int().positive().optional(),
  ),
});

export type PublicEnv = z.infer<typeof publicEnvSchema>;
export type ServerEnv = z.infer<typeof serverEnvSchema>;

export interface PublicSupabaseConfig {
  configured: boolean;
  url: string | null;
  key: string | null;
  keySource:
    | "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"
    | "NEXT_PUBLIC_SUPABASE_ANON_KEY"
    | null;
}

export interface ServerSupabaseAdminConfig {
  configured: boolean;
  url: string | null;
  key: string | null;
  keySource: "SUPABASE_SECRET_KEY" | "SUPABASE_SERVICE_ROLE_KEY" | null;
}

export function getPublicEnv(): PublicEnv {
  return publicEnvSchema.parse({
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  });
}

export function getServerEnv(): ServerEnv {
  if (typeof window !== "undefined") {
    throw new Error(
      "Güvenlik hatası: getServerEnv() istemci (browser) tarafında çağrılamaz.",
    );
  }

  return serverEnvSchema.parse({
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    SUPABASE_SECRET_KEY: process.env.SUPABASE_SECRET_KEY,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    GEMINI_MODEL: process.env.GEMINI_MODEL,
    GAME_DAILY_POINT_CAP: process.env.GAME_DAILY_POINT_CAP,
  });
}

export function getPublicSupabaseConfig(): PublicSupabaseConfig {
  const env = getPublicEnv();
  const url = env.NEXT_PUBLIC_SUPABASE_URL ?? null;

  if (env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return {
      configured: Boolean(url),
      url,
      key: env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
      keySource: "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    };
  }

  if (env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return {
      configured: Boolean(url),
      url,
      key: env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      keySource: "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    };
  }

  return {
    configured: false,
    url,
    key: null,
    keySource: null,
  };
}

export function getServerSupabaseAdminConfig(): ServerSupabaseAdminConfig {
  const env = getServerEnv();
  const url = env.NEXT_PUBLIC_SUPABASE_URL ?? null;

  if (env.SUPABASE_SECRET_KEY) {
    return {
      configured: Boolean(url),
      url,
      key: env.SUPABASE_SECRET_KEY,
      keySource: "SUPABASE_SECRET_KEY",
    };
  }

  if (env.SUPABASE_SERVICE_ROLE_KEY) {
    return {
      configured: Boolean(url),
      url,
      key: env.SUPABASE_SERVICE_ROLE_KEY,
      keySource: "SUPABASE_SERVICE_ROLE_KEY",
    };
  }

  return {
    configured: false,
    url,
    key: null,
    keySource: null,
  };
}
