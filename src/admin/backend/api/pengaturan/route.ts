import { timingSafeEqual } from "crypto";

import { NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";

import { createAdminClient, createClient } from "@/admin/backend/lib/supabase/server";

/** Constant-time string compare so a secret can't be guessed via response-timing. */
function safeEqual(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
}

export async function GET() {
  const { data, error } = await createAdminClient()
    .from("site_settings")
    .select("admin_name, admin_username, admin_avatar_url, auth_user_id")
    .eq("id", "default")
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function PUT(request: Request) {
  const body = await request.json() as { admin_name?: string; admin_username?: string; admin_avatar_url?: string; current_password?: string; new_password?: string; confirm_password?: string; setup_secret?: string };
  const supabase = createAdminClient();
  const { data: current, error: currentError } = await supabase
    .from("site_settings")
    .select("auth_user_id")
    .eq("id", "default")
    .single();
  if (currentError) return NextResponse.json({ error: currentError.message }, { status: 500 });

  let authUserId = current.auth_user_id as string | null;
  const isClaimingFirstAdmin = !authUserId;
  const sessionClient = await createClient();
  const { data: { user } } = await sessionClient.auth.getUser();

  // Setup pertama boleh dilakukan tanpa sesi, tapi harus tahu ADMIN_SETUP_SECRET
  // (di-set di env server) supaya orang lain tidak bisa balapan klaim akun admin
  // pertama sebelum pemilik sebenarnya sempat setup. Klaim akhirnya tetap
  // divalidasi ulang secara atomic di bawah (lihat isClaimingFirstAdmin),
  // soalnya tahu secret doang tidak mencegah dua request nyaris bersamaan.
  if (isClaimingFirstAdmin) {
    const setupSecret = process.env.ADMIN_SETUP_SECRET;
    if (!setupSecret || !safeEqual(body.setup_secret ?? "", setupSecret)) {
      return NextResponse.json({ error: "Kode setup salah atau belum dikonfigurasi di server." }, { status: 403 });
    }
  }

  // Setelah akun ada, hanya pemilik akun tersebut yang boleh mengubah profil
  // atau kredensialnya.
  if (authUserId && user?.id !== authUserId) {
    return NextResponse.json({ error: "Anda tidak berwenang mengubah pengaturan admin." }, { status: 401 });
  }

  const username = body.admin_username?.trim().toLowerCase();
  if (!username || !/^[a-z0-9._-]{3,30}$/.test(username)) return NextResponse.json({ error: "Username harus 3-30 karakter: huruf, angka, titik, strip, atau underscore." }, { status: 400 });
  const password = body.new_password;
  if (!authUserId && !password) {
    return NextResponse.json({ error: "Password wajib diisi saat membuat akun admin pertama." }, { status: 400 });
  }
  if (password) {
    if (password.length < 6) return NextResponse.json({ error: "Password minimal 6 karakter." }, { status: 400 });
    if (password !== body.confirm_password) return NextResponse.json({ error: "Konfirmasi password baru tidak sama." }, { status: 400 });
    if (authUserId) {
      if (!body.current_password) return NextResponse.json({ error: "Masukkan password lama untuk mengubah password." }, { status: 400 });
      const { data: existing } = await supabase.auth.admin.getUserById(authUserId);
      const publicClient = createSupabaseClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
      const { error: verifyError } = await publicClient.auth.signInWithPassword({ email: existing.user?.email ?? "", password: body.current_password });
      if (verifyError) return NextResponse.json({ error: "Password lama tidak benar." }, { status: 400 });
      const { error } = await supabase.auth.admin.updateUserById(authUserId, { email: `${username}@cutella.local`, password, user_metadata: { name: body.admin_name, username } });
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    } else {
      const { data, error } = await supabase.auth.admin.createUser({ email: `${username}@cutella.local`, password, email_confirm: true, user_metadata: { name: body.admin_name, username } });
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      authUserId = data.user.id;
    }
  } else if (authUserId) {
    const { error } = await supabase.auth.admin.updateUserById(authUserId, { email: `${username}@cutella.local`, user_metadata: { name: body.admin_name, username } });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  }

  let writeQuery = supabase
    .from("site_settings")
    .update({ admin_name: body.admin_name, admin_username: username, admin_avatar_url: body.admin_avatar_url, auth_user_id: authUserId, updated_at: new Date().toISOString() })
    .eq("id", "default");

  // Klaim slot admin pertama cuma boleh sukses kalau belum ada yang menang
  // duluan sejak pengecekan di atas (dua request first-setup nyaris bersamaan).
  if (isClaimingFirstAdmin) writeQuery = writeQuery.is("auth_user_id", null);

  const { data, error } = await writeQuery.select("admin_name, admin_username, admin_avatar_url, auth_user_id").single();

  if (error) {
    if (isClaimingFirstAdmin && error.code === "PGRST116") {
      // Kalah race: bersihkan akun Supabase Auth yang baru dibuat biar tidak nyangkut.
      await supabase.auth.admin.deleteUser(authUserId!);
      return NextResponse.json({ error: "Akun admin sudah diklaim orang lain barusan. Silakan masuk." }, { status: 409 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json(data);
}
