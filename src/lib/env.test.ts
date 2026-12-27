import { afterEach, describe, expect, it } from "vitest";
import {
  getPublicSupabaseConfig,
  getServerSupabaseAdminConfig,
} from "./env";

describe("Supabase env fallback yardımcıları", () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("eksik değişkenlerde çökmeden configured: false döndürür", () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    delete process.env.SUPABASE_SECRET_KEY;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;

    expect(getPublicSupabaseConfig()).toEqual({
      configured: false,
      url: null,
      key: null,
      keySource: null,
    });
    expect(getServerSupabaseAdminConfig()).toEqual({
      configured: false,
      url: null,
      key: null,
      keySource: null,
    });
  });

  it("modern PUBLISHABLE ve SECRET anahtarlarını legacy isimlere göre önceliklendirir", () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "test_publishable_key";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "test_anon_key";
    process.env.SUPABASE_SECRET_KEY = "test_secret_key";
    process.env.SUPABASE_SERVICE_ROLE_KEY = "test_service_role_key";

    expect(getPublicSupabaseConfig()).toEqual({
      configured: true,
      url: "https://example.supabase.co",
      key: "test_publishable_key",
      keySource: "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    });
    expect(getServerSupabaseAdminConfig()).toEqual({
      configured: true,
      url: "https://example.supabase.co",
      key: "test_secret_key",
      keySource: "SUPABASE_SECRET_KEY",
    });
  });

  it("modern anahtarlar boşsa legacy ANON ve SERVICE_ROLE anahtarlarına düşer", () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "legacy_anon_key";
    process.env.SUPABASE_SECRET_KEY = "";
    process.env.SUPABASE_SERVICE_ROLE_KEY = "legacy_service_role_key";

    expect(getPublicSupabaseConfig()).toEqual({
      configured: true,
      url: "https://example.supabase.co",
      key: "legacy_anon_key",
      keySource: "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    });
    expect(getServerSupabaseAdminConfig()).toEqual({
      configured: true,
      url: "https://example.supabase.co",
      key: "legacy_service_role_key",
      keySource: "SUPABASE_SERVICE_ROLE_KEY",
    });
  });
});
