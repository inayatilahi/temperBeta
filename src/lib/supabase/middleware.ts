import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseEnv } from "@/lib/env";

const PROTECTED_PREFIXES = ["/app", "/setup"];
const AUTH_ROUTES = ["/login", "/signup", "/forgot-password"];

export async function handleSessionProxy(request: NextRequest) {
  const { url, publishableKey, isConfigured } = getSupabaseEnv();

  // Before Supabase keys are added locally, allow inspecting routes cleanly.
  if (!isConfigured) {
    return NextResponse.next({ request });
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix)
  );
  const isAuthPage = AUTH_ROUTES.some((route) => pathname.startsWith(route));

  if (!user && isProtected) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (user && (isAuthPage || isProtected)) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("setup_done")
      .eq("id", user.id)
      .maybeSingle();

    const setupDone = Boolean(profile?.setup_done);

    if (isAuthPage) {
      const targetUrl = request.nextUrl.clone();
      targetUrl.pathname = setupDone ? "/app" : "/setup";
      targetUrl.search = "";
      return NextResponse.redirect(targetUrl);
    }

    if (pathname.startsWith("/app") && !setupDone) {
      const setupUrl = request.nextUrl.clone();
      setupUrl.pathname = "/setup";
      setupUrl.search = "";
      return NextResponse.redirect(setupUrl);
    }

    if (pathname.startsWith("/setup") && setupDone) {
      const appUrl = request.nextUrl.clone();
      appUrl.pathname = "/app";
      appUrl.search = "";
      return NextResponse.redirect(appUrl);
    }
  }

  return response;
}
