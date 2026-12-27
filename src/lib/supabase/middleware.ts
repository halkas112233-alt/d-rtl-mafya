import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSafeRedirectPath } from "@/lib/auth/safe-redirect";
import { getPublicSupabaseConfig } from "@/lib/env";

const PUBLIC_EXEMPT_PREFIXES = ["/api/health"];

function isExemptPath(pathname: string): boolean {
  return PUBLIC_EXEMPT_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export async function updateSession(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (isExemptPath(pathname)) {
    return NextResponse.next({ request });
  }

  const isLoginPage = pathname === "/login" || pathname.startsWith("/login/");
  const config = getPublicSupabaseConfig();

  // Ortam değişkenleri eksikse fail-closed davran: /login dışındaki her yeri /login'e yönlendir.
  if (!config.configured || !config.url || !config.key) {
    if (isLoginPage) {
      return NextResponse.next({ request });
    }
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.search = "";
    return NextResponse.redirect(loginUrl);
  }

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(config.url, config.key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(name, value, options);
        });
      },
    },
  });

  // Güvenlik: yetkilendirme kararı daima getUser() ile alınır (getSession() değil).
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && !isLoginPage) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    const intended = `${pathname}${search}`;
    const safeNext = getSafeRedirectPath(intended, "");
    loginUrl.search = safeNext && safeNext !== "/" ? `?next=${encodeURIComponent(safeNext)}` : "";
    return NextResponse.redirect(loginUrl);
  }

  if (user && isLoginPage) {
    const nextParam = request.nextUrl.searchParams.get("next");
    const targetPath = getSafeRedirectPath(nextParam, "/");
    const targetUrl = new URL(targetPath, request.url);
    return NextResponse.redirect(targetUrl);
  }

  return supabaseResponse;
}
