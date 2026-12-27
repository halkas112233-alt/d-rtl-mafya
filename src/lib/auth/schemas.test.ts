import { describe, expect, it } from "vitest";
import { memberLoginSchema } from "./schemas";

describe("memberLoginSchema", () => {
  it("4 geçerli kulüp üyesini ve yeterli uzunluktaki şifreyi kabul eder", () => {
    for (const slug of ["mert", "emirhan", "mustafa", "hamza"] as const) {
      const result = memberLoginSchema.safeParse({
        memberSlug: slug,
        password: "valid-password",
      });
      expect(result.success).toBe(true);
    }
  });

  it("geçersiz üye slug değerlerini reddeder", () => {
    expect(
      memberLoginSchema.safeParse({
        memberSlug: "ali",
        password: "valid-password",
      }).success,
    ).toBe(false);
    expect(
      memberLoginSchema.safeParse({
        memberSlug: "admin",
        password: "valid-password",
      }).success,
    ).toBe(false);
  });

  it("kısa veya boş şifreleri reddeder", () => {
    expect(
      memberLoginSchema.safeParse({ memberSlug: "mert", password: "" }).success,
    ).toBe(false);
    expect(
      memberLoginSchema.safeParse({ memberSlug: "mert", password: "12345" })
        .success,
    ).toBe(false);
  });
});
