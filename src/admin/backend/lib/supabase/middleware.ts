import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );

          response = NextResponse.next({
            request,
          });

          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  const isAdminRoute = request.nextUrl.pathname.startsWith("/admin");
  const isAdminApiRoute = request.nextUrl.pathname.startsWith("/api/");
  const isLoginRoute = request.nextUrl.pathname === "/admin/login";
  const isSetupRoute = request.nextUrl.pathname === "/admin/setup";
  // Cuma cocok path+method, BUKAN penanda "belum ada admin" - request PUT ke sini
  // tetap divalidasi ulang (secret + ownership) di dalam pengaturan/route.ts.
  const isInitialSetupRequest = request.nextUrl.pathname === "/api/pengaturan" && request.method === "PUT";

  const publicReadEndpoints = new Set(["/api/profile", "/api/products", "/api/visi", "/api/misi", "/api/testimoni"]);
  const isPublicContentRead = request.method === "GET" && publicReadEndpoints.has(request.nextUrl.pathname);

  if (isAdminApiRoute && !isPublicContentRead && !isInitialSetupRequest && !user) {
    return NextResponse.json({ error: "Sesi admin tidak ditemukan. Silakan masuk kembali." }, { status: 401 });
  }

  if (isAdminRoute && !isLoginRoute && !isSetupRoute && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }

  if (isLoginRoute && user) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  return response;
}
