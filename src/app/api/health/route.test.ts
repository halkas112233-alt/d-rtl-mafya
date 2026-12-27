import { describe, expect, it } from "vitest";
import { GET } from "./route";

describe("GET /api/health", () => {
  it("200 ve status: ok döndürür", async () => {
    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.status).toBe("ok");
    expect(data.app).toBe("dortlu-mafya");
    expect(data.phase).toBe(1);
    expect(typeof data.timestamp).toBe("string");
  });
});
