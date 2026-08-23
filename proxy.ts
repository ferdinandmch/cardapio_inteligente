import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { hasSupabaseAuthCookies, sanitizeAdminNextPath } from "@/features/admin-auth/validation";
import { getSupabaseEnvironment } from "@/lib/supabase/shared";

function buildLoginRedirect(request: NextRequest, reason?: "session-expired") {
  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/admin/login";
  loginUrl.searchParams.set("next", sanitizeAdminNextPath(request.nextUrl.pathname));

  if (reason) {
    loginUrl.searchParams.set("reason", reason);
  } else {
    loginUrl.searchParams.delete("reason");
  }

  return NextResponse.redirect(loginUrl);
}

export async function proxy(request: NextRequest) {
  const environment = getSupabaseEnvironment();
  const isLoginRoute = request.nextUrl.pathname === "/admin/login";

  if (!environment.isConfigured) {
    return isLoginRoute ? NextResponse.next() : buildLoginRedirect(request);
  }

  let response = NextResponse.next();

  const supabase = createServerClient(environment.url, environment.anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll().map((cookie) => ({
          name: cookie.name,
          value: cookie.value,
        }));
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  const { data, error } = await supabase.auth.getUser();
  const hasAuthCookies = hasSupabaseAuthCookies(request.cookies.getAll());

  if (isLoginRoute) {
    if (data.user && !error) {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = sanitizeAdminNextPath(
        request.nextUrl.searchParams.get("next"),
      );
      redirectUrl.search = "";

      return NextResponse.redirect(redirectUrl);
    }

    return response;
  }

  if (!data.user || error) {
    return buildLoginRedirect(
      request,
      hasAuthCookies ? "session-expired" : undefined,
    );
  }

  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
