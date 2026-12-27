import { describe, expect, it } from "vitest";
import { getNavItemByPath, NAV_ITEMS } from "./navigation";

describe("NAV_ITEMS", () => {
  it("tam olarak 5 ana navigasyon sekmesi içerir", () => {
    expect(NAV_ITEMS).toHaveLength(5);
  });

  it("tüm href değerleri benzersizdir ve / ile başlar", () => {
    const hrefs = NAV_ITEMS.map((item) => item.href);
    expect(new Set(hrefs).size).toBe(5);
    for (const href of hrefs) {
      expect(href.startsWith("/")).toBe(true);
    }
  });

  it("tüm etiketler ve açıklamalar boş olmayan Türkçe metinlerdir", () => {
    expect(NAV_ITEMS.map((i) => i.label)).toEqual([
      "Merkez",
      "Oyunlar",
      "Arena",
      "Kulüp",
      "Profil",
    ]);
    for (const item of NAV_ITEMS) {
      expect(item.label.trim().length).toBeGreaterThan(0);
      expect(item.description.trim().length).toBeGreaterThan(0);
    }
  });

  it("getNavItemByPath doğru sekmeyi eşleştirir", () => {
    expect(getNavItemByPath("/").id).toBe("merkez");
    expect(getNavItemByPath("/oyunlar").id).toBe("oyunlar");
    expect(getNavItemByPath("/arena/test").id).toBe("arena");
    expect(getNavItemByPath("/kulup").id).toBe("kulup");
    expect(getNavItemByPath("/profil").id).toBe("profil");
  });
});
