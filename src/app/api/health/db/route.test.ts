import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { GET } from "./route";

describe("GET /api/health/db", () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("Supabase ortam değişkenleri eksikse 503 ve gizli veri içermeyen JSON döndürür", async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.SUPABASE_SECRET_KEY;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(503);
    expect(data.ok).toBe(false);
    expect(data.configured).toBe(false);
    expect(data.schemaReady).toBe(false);
    expect(typeof data.message).toBe("string");
    expect(data).not.toHaveProperty("url");
    expect(data).not.toHaveProperty("key");
  });
});
