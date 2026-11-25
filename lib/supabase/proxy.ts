import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

function redirectWithCookies(url: URL, sourceResponse: NextResponse) {
  const redirectResponse = NextResponse.redirect(url);
  for (const cookie of sourceResponse.cookies.getAll()) {
    redirectResponse.cookies.set(cookie);
  }
  return redirectResponse;
}

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },

        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          response = NextResponse.next({
            request,
          });

          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    },
  );

  // Validasi user aktif (lebih aman untuk proteksi rute daripada sekadar baca klaim)
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  const isAdminLogin = pathname === "/admin/login";
  const isAdminArea = pathname === "/admin" || pathname.startsWith("/admin/");

  // 1. Sudah login tapi coba buka /admin/login -> arahkan ke /admin
  if (user && isAdminLogin) {
    const adminUrl = new URL("/admin", request.url);
    return redirectWithCookies(adminUrl, response);
  }

  // 2. Belum login tapi coba buka /admin/... (selain /admin/login) -> arahkan ke /admin/login
  if (!user && isAdminArea && !isAdminLogin) {
    const loginUrl = new URL("/admin/login", request.url);
    return redirectWithCookies(loginUrl, response);
  }

  return response;
}