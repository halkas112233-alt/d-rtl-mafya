import { describe, expect, it } from "vitest";
import { CLUB_MEMBERS, getMemberBySlug } from "./members";

describe("CLUB_MEMBERS", () => {
  it("tam olarak 4 sabit kulüp üyesi içerir", () => {
    expect(CLUB_MEMBERS).toHaveLength(4);
  });

  it("beklenen 4 üye ismini ve slug değerini içerir", () => {
    expect(CLUB_MEMBERS.map((m) => m.name)).toEqual([
      "Mert",
      "Emirhan",
      "Mustafa",
      "Hamza",
    ]);
    expect(CLUB_MEMBERS.map((m) => m.slug)).toEqual([
      "mert",
      "emirhan",
      "mustafa",
      "hamza",
    ]);
  });

  it("tüm slug ve hex imza renkleri benzersizdir", () => {
    const slugs = new Set(CLUB_MEMBERS.map((m) => m.slug));
    const colors = new Set(CLUB_MEMBERS.map((m) => m.hex.toUpperCase()));
    expect(slugs.size).toBe(4);
    expect(colors.size).toBe(4);
  });

  it("getMemberBySlug doğru üyeyi döndürür", () => {
    expect(getMemberBySlug("emirhan").name).toBe("Emirhan");
    expect(getMemberBySlug("mert").hex).toBe("#EF4444");
  });
});
