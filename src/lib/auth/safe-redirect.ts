/**
 * Open redirect saldırılarını önlemek için `next` yönlendirme yolunu doğrular.
 * Yalnızca `/` ile başlayan, `//` veya ters eğik çizgi içermeyen iç yollara izin verir.
 */
export function getSafeRedirectPath(
  rawNext: string | null | undefined,
  fallback = "/",
): string {
  if (!rawNext) return fallback;

  const trimmed = rawNext.trim();
  if (!trimmed) return fallback;

  if (!trimmed.startsWith("/")) return fallback;
  if (trimmed.startsWith("//")) return fallback;
  if (trimmed.includes("\\") || trimmed.includes("\0")) return fallback;
  if (/^\/[a-zA-Z]+:/i.test(trimmed)) return fallback;

  // /login döngüsünü önle
  const pathOnly = trimmed.split("?")[0]?.split("#")[0] ?? "";
  if (pathOnly === "/login" || pathOnly.startsWith("/login/")) {
    return fallback;
  }

  return trimmed;
}
