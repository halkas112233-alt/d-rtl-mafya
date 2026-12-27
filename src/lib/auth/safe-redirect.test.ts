import { describe, expect, it } from "vitest";
import { getSafeRedirectPath } from "./safe-redirect";

describe("getSafeRedirectPath", () => {
  it("geçerli iç yolları ve query parametrelerini korur", () => {
    expect(getSafeRedirectPath("/oyunlar")).toBe("/oyunlar");
    expect(getSafeRedirectPath("/profil?tab=1")).toBe("/profil?tab=1");
    expect(getSafeRedirectPath("/")).toBe("/");
  });

  it("dış URL ve open redirect girişimlerini / ile değiştirir", () => {
    expect(getSafeRedirectPath("https://evil.com")).toBe("/");
    expect(getSafeRedirectPath("http://evil.com/oyunlar")).toBe("/");
    expect(getSafeRedirectPath("//evil.com")).toBe("/");
    expect(getSafeRedirectPath("javascript:alert(1)")).toBe("/");
    expect(getSafeRedirectPath("/\\evil.com")).toBe("/");
  });

  it("/login yönlendirme döngüsünü önler", () => {
    expect(getSafeRedirectPath("/login")).toBe("/");
    expect(getSafeRedirectPath("/login?next=/oyunlar")).toBe("/");
  });

  it("boş veya tanımsız değerlerde fallback döndürür", () => {
    expect(getSafeRedirectPath(null)).toBe("/");
    expect(getSafeRedirectPath(undefined)).toBe("/");
    expect(getSafeRedirectPath("")).toBe("/");
    expect(getSafeRedirectPath("   ", "/arena")).toBe("/arena");
  });
});
